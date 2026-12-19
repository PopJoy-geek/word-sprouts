// Keep the legacy key readable. Revisions order saves, never the age of a lesson
// or the coin total (spending and an explicit reset must both be respected).
const KEY = 'word-sprouts-a1-city-v2';
const MIRROR = KEY + ':backup';
const STORE = 'saves';
const isRecord = value => value && typeof value === 'object' && !Array.isArray(value);
const isCount = value => Number.isSafeInteger(value) && value >= 0;

function parseSave(raw) {
  try {
    const value = JSON.parse(raw);
    if (!isRecord(value) || !isCount(value.coins)) return null;
    if (value.saveRevision !== undefined && !isCount(value.saveRevision)) return null;
    if (value.completedStages && !Array.isArray(value.completedStages)) return null;
    if (value.inventory && !Array.isArray(value.inventory)) return null;
    return value;
  } catch {
    return null;
  }
}

function newest(...saves) {
  return saves.reduce((best, save) => {
    if (!save) return best;
    if (!best || (save.saveRevision ?? 0) > (best.saveRevision ?? 0)) return save;
    return best;
  }, null);
}

function localSave() {
  try {
    return newest(parseSave(localStorage.getItem(KEY)), parseSave(localStorage.getItem(MIRROR)));
  } catch {
    return null;
  }
}

function writeLocal(save) {
  const raw = JSON.stringify(save);
  let saved = false;
  for (const key of [KEY, MIRROR]) {
    try {
      localStorage.setItem(key, raw);
      saved = true;
    } catch {
      // A quota or privacy restriction may still allow the database copy.
    }
  }
  return saved;
}

// Keep an independent copy outside the PWA asset cache. A single read/write
// transaction prevents a slow background tab from replacing a newer backup.
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('word-sprouts-progress', 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => db.close();
      resolve(db);
    };
  });
}

function databaseSave(db, candidate) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, candidate ? 'readwrite' : 'readonly');
    const store = transaction.objectStore(STORE);
    const read = store.get(KEY);
    let winner;
    read.onsuccess = () => {
      const stored = parseSave(read.result);
      winner = newest(stored, candidate);
      if (candidate && winner === candidate) store.put(JSON.stringify(candidate), KEY);
    };
    transaction.oncomplete = () => resolve(winner);
    transaction.onabort = () => reject(transaction.error);
  });
}

export function createProgressStore(empty, normalize) {
  let current = empty;
  let revision = -1;
  let db;
  let warning = '';
  let requestedPersistence = false;
  const listeners = new Set();
  const notify = () => listeners.forEach(listener => listener());

  function accept(save) {
    if (!save || (save.saveRevision ?? 0) <= revision) return;
    revision = save.saveRevision ?? 0;
    current = normalize(save);
    notify();
  }

  async function persist(save) {
    const local = writeLocal(save);
    let backedUp = false;
    if (db) {
      try {
        const winner = await databaseSave(db, save);
        accept(winner);
        backedUp = true;
      } catch {
        // The synchronous copy is still usable if IndexedDB goes away.
      }
    }
    if (revision !== (save.saveRevision ?? 0)) return;
    const nextWarning = local || backedUp ? '' : 'Storage unavailable. Save a backup in Grown-ups before closing.';
    if (warning !== nextWarning) {
      warning = nextWarning;
      notify();
    }
  }

  function syncLocal() {
    accept(localSave());
  }

  async function resume() {
    syncLocal();
    if (db) accept(await databaseSave(db).catch(() => null));
  }

  async function start() {
    syncLocal();
    window.addEventListener('storage', syncLocal);
    window.addEventListener('pageshow', resume);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') resume();
    });
    // A stalled database must not block the game. If it opens late, reconcile
    // against the latest local revision instead of writing an empty initial save.
    const recover = openDatabase().then(async connection => {
      db = connection;
      await resume();
      if (revision >= 0) await persist({ ...current, saveRevision: revision });
    }).catch(() => {
      if (revision >= 0) writeLocal({ ...current, saveRevision: revision });
    });
    await Promise.race([recover, new Promise(resolve => setTimeout(resolve, 1500))]);
  }

  function update(change) {
    syncLocal();
    const next = typeof change === 'function' ? change(current) : change;
    if (next === current || !isCount(next.coins)) return;
    current = next;
    revision = Math.max(0, revision) + 1;
    void persist({ ...current, saveRevision: revision });
    notify();
    if (!requestedPersistence && navigator.storage?.persist && navigator.userActivation?.isActive) {
      requestedPersistence = true;
      navigator.storage.persist().catch(() => {});
    }
  }

  return {
    start, update,
    snapshot: () => current,
    warning: () => warning,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

// Backups are parent-controlled files. They contain game data only.
function exportFile(progress) {
  const data = JSON.stringify({ format: 'word-sprouts-1', progress });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
  link.download = 'word-sprouts-' + new Date().toISOString().slice(0, 10) + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

export function readFileBackup(text) {
  const file = JSON.parse(text);
  const data = file?.progress;
  const validItem = item => isRecord(item) && typeof item.name === 'string' &&
    typeof item.visual === 'string' && typeof item.instanceId === 'string' && isCount(item.unitId);
  const validItems = items => Array.isArray(items) && items.every(validItem);
  const validTile = tile => isRecord(tile) && typeof tile.name === 'string' &&
    typeof tile.visual === 'string' && isCount(tile.cost) && isCount(tile.unitId) &&
    (!tile.reward || validItem(tile.reward));
  if (file?.format !== 'word-sprouts-1' || !isRecord(data) ||
      ![data.coins, data.stars, data.speakingAttempts].every(isCount) ||
      !Array.isArray(data.completedStages) || !data.completedStages.every(id => typeof id === 'string') ||
      !validItems(data.inventory) || !isRecord(data.cityLayout) ||
      !Object.values(data.cityLayout).every(validItems) ||
      !isRecord(data.cityGrid) || !Object.values(data.cityGrid).every(validTile) ||
      !isRecord(data.mastery) || !Object.values(data.mastery).every(entry =>
        isRecord(entry) && Object.values(entry).every(isCount))) {
    throw new Error('Invalid progress backup');
  }
  return data;
}

export function backupControls(React, store, normalize) {
  const h = React.createElement;
  return function BackupControls() {
    const input = React.useRef(null);
    const [message, setMessage] = React.useState('');
    const [pending, setPending] = React.useState(null);
    async function choose(event) {
      const file = event.target.files[0];
      event.target.value = '';
      if (!file) return;
      setPending(null);
      try {
        if (file.size > 5000000) throw new Error();
        setPending(normalize(readFileBackup(await file.text())));
        setMessage('');
      } catch {
        setMessage('Choose a valid Word Sprouts backup. Your progress is unchanged.');
      }
    }
    const action = (label, onClick) => h('button', {
      type: 'button', onClick,
      style: { borderRadius: 12, background: '#e5f4e9', padding: '10px 14px',
        color: '#245444', fontWeight: 700, cursor: 'pointer', minHeight: 44 }
    }, label);
    return h('section', { className: 'dashboard-section' },
      h('h3', null, 'Save your progress'),
      h('p', null, 'Keep a copy of your coins, city and lessons in Files.'),
      h('input', { type: 'file', accept: '.json,application/json', hidden: true, ref: input, onChange: choose }),
      pending && h('p', null, 'Replace this device’s progress with the backup containing ' +
        pending.coins + ' coins and ' + pending.stars + ' stars?'),
      h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 } },
        pending ? action('Confirm restore', () => {
          store.update(pending);
          setPending(null);
          setMessage('Progress restored.');
        }) : action('Save backup', () => exportFile(store.snapshot())),
        pending ? action('Cancel', () => setPending(null)) : action('Restore backup', () => input.current.click())),
      h('p', { role: 'status' }, store.warning() || message));
  };
}
