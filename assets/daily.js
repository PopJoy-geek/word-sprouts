// A local calendar day, shared by this game's tabs. Kept separate from the
// child's progress so importing an older city cannot also rewind today's clock.
const KEY = 'word-sprouts:daily-screen-v1';
const LIMIT = 60 * 60 * 1000;

function midnight(now, offset = 0) {
  const day = new Date(now);
  day.setHours(0, 0, 0, 0);
  day.setDate(day.getDate() + offset);
  return day.getTime();
}

// Union visible intervals. Two windows showing the same minute cost one minute.
// Adjacent checkpoints collapse to one pair. No lesson IDs or past days are kept.
function merge(ranges) {
  const result = [];
  for (const [start,end] of ranges.sort((a,b) => a[0]-b[0])) {
    const last = result.at(-1);
    if (last && start <= last[1]) last[1] = Math.max(last[1],end);
    else if (end > start) result.push([start,end]);
  }
  return result;
}

export function createDailyClock(win, doc, now = Date.now) {
  let ranges = [], day, last = null, timer, away = false;
  let state = {seconds: LIMIT/1000, locked: false, error: false};
  const listeners = new Set();
  function publish(ms, error = false) {
    const seconds = Math.ceil(ms/1000);
    if (seconds === state.seconds && state.error === error) return;
    state = {seconds, locked: seconds === 0 || error, error};
    listeners.forEach(listener => listener());
  }
  function sync(t, visible, incoming) {
    const today = midnight(t);
    if (day !== today) {
      ranges = [];
      day = today;
    }
    if (last !== null && t > last) ranges.push([Math.max(day,last), t]);
    last = null;
    try {
      const raw = win.localStorage.getItem(KEY);
      for (const record of [raw, incoming]) {
        if (!record) continue;
        const value = JSON.parse(record);
        if (value.day !== day) continue;
        if (!Array.isArray(value.ranges) || !value.ranges.every(pair =>
          Array.isArray(pair) && pair.length === 2 && pair.every(Number.isFinite) &&
          pair[0] >= day && pair[1] >= pair[0])) throw Error('Invalid screen time');
        ranges.push(...value.ranges);
      }
      ranges = merge(ranges);
      const used = ranges.reduce((sum,[a,b]) => sum+b-a, 0);
      const left = Math.max(0,LIMIT-used);
      const updated = JSON.stringify({day,ranges});
      if (raw !== updated) win.localStorage.setItem(KEY,updated);
      if (visible && left > 0) last = t;
      publish(left);
      return left;
    } catch {
      // A storage failure must not silently grant another hour on each reload.
      publish(0,true);
      return 0;
    }
  }
  function tick(incoming) {
    win.clearTimeout(timer);
    const t = now();
    const visible = !away && doc.visibilityState === 'visible';
    const remaining = sync(t,visible,incoming);
    if (!visible) return;
    const delay = state.error ? 5000 : remaining ? Math.min(1000,remaining) : 60000;
    timer = win.setTimeout(tick, Math.max(1,Math.min(delay,midnight(t,1)-t)));
  }
  function reconcile() { tick(); }
  function guard(event) {
    if (state.locked) return;
    if (state.seconds <= 1 || (last !== null && now()-last >= 1000)) tick();
    if (state.locked) {
      event.stopImmediatePropagation();
      event.preventDefault();
    }
  }
  doc.addEventListener('visibilitychange',reconcile);
  win.addEventListener('pagehide',()=>{ away=true; tick(); });
  win.addEventListener('pageshow',()=>{ away=false; tick(); });
  win.addEventListener('focus',reconcile);
  win.addEventListener('storage',event=>{
    if (event.key === KEY || event.key === null) {
      // Reconcile overlapping writes without causing another write every millisecond.
      const checkpoint = last;
      last = null;
      const previous = state.locked;
      sync(now(),false,event.newValue);
      if (checkpoint !== null && !state.locked) last = Math.max(day,checkpoint);
      if (state.locked !== previous) tick();
    }
  });
  for (const event of ['pointerdown','click','keydown']) win.addEventListener(event,guard,true);
  tick();
  return {
    snapshot:()=>state,
    locked:()=>state.locked,
    subscribe(fn) { listeners.add(fn); return ()=>listeners.delete(fn); }
  };
}

export function dailyViews(React, clock) {
  const h = React.createElement;
  const useTime = () => React.useSyncExternalStore(clock.subscribe,clock.snapshot);
  const fmt = s => Math.floor(s/60) + ':' + String(s%60).padStart(2,'0');
  function DailyReport() {
    const {seconds} = useTime();
    return h('section',{className:'daily-report','aria-label':'Daily screen time'},
      h('strong',null,'Screen time today'),
      h('span',null,fmt(LIMIT/1000-seconds)+' of 60:00 used · '+fmt(seconds)+' left'),
      h('progress',{max:LIMIT/1000,value:LIMIT/1000-seconds,'aria-label':'Screen time used'}),
      h('small',null,'Lessons, videos and city play count while this app is visible. Time resets at local midnight.'));
  }
  function Rest({error}) {
    return h('main',{className:'daily-rest',role:'status'},
      h('section',null,
        h('div',{className:'daily-sprout','aria-hidden':true},
          h('div',{className:'daily-face'},h('i'),h('i'),h('b'))),
        h('strong',null,error?'GROWN-UP HELP':'60 / 60 MINUTES'),
        h('h1',null,error?'Let’s pause.':'Time to rest!'),
        h('p',null,error?'Please allow this site to save screen time, then reopen the app.':
          'Give your eyes a break. Your city will be here tomorrow.')));
  }
  function DailyGate({children}) {
    const {locked,error,seconds} = useTime();
    const wasLocked = React.useRef(locked);
    React.useLayoutEffect(()=>{
      if (locked && !wasLocked.current) {
        stopMedia();
        if (!error && !clock.muted && 'speechSynthesis' in window && !document.hidden) {
          const message = new SpeechSynthesisUtterance('Time to rest! Give your eyes a break. See you tomorrow!');
          message.lang = 'en-US';
          message.rate = 0.76;
          window.speechSynthesis.speak(message);
        }
      }
      wasLocked.current = locked;
    },[locked,error]);
    if (locked) return h(Rest,{error});
    return h(React.Fragment,null,children,
      seconds<=300 && seconds>290 && h('div',{className:'daily-warning',role:'status'},'🌱  Five minutes until rest time'));
  }
  function stopMedia() {
    window.speechSynthesis?.cancel();
    if (document.fullscreenElement) document.exitFullscreen?.().catch(()=>{});
  }
  return {DailyReport, DailyGate};
}
