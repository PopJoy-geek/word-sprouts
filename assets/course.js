// Each district has a main story and three optional sets. Keep word IDs stable
// across releases. Rows use "picture word | spoken example" (or a shared frame).
const lessons = {
  4: {
    main: 'My family',
    cards: [
      '👩 mother|This is my mother.', '👨 father|My father reads to me.',
      '👧 sister|This is my sister.', '👦 brother|I have a brother.',
      '👶 baby|The baby is waving.', '👪 family|This is my family.',
      '👵 grandma|Grandma tells a story.', '👴 grandpa|Grandpa sings with me.'
    ],
    say: ['👧 This is my sister.', '👨 Who is this?', '👦 I have a brother.'],
    sets: [
      ['People', 'This is my #.', '👩‍🦱 aunt|👨‍🦱 uncle|🧒 cousin|👭 friend|👩‍🏫 teacher|🧑‍⚕️ doctor|🧑‍🍳 cook|🧑‍🌾 farmer'],
      ['Feelings', 'I feel #.', '😊 happy|😢 sad|😡 angry|😴 tired|😨 scared|🥳 excited|😌 calm|😳 shy'],
      ['Together', 'We can #.', '🫂 hug|👋 wave|👏 clap|😆 laugh|😊 smile|🎤 sing|📖 read|💃 dance']
    ],
    gifts: '🌳 Shade Tree|🪴 Flower Pot|🧺 Picnic Basket',
    movie: ['kCka94jeGTk', 'Finger Family', 'Meet the family, one finger at a time.', 'Wiggle one finger and say, “This is my sister.”']
  },
  5: {
    main: 'Animal friends',
    cards: [
      '🐈 cat|The cat says meow.', '🐕 dog|I like dogs.', '🐦 bird|The bird can fly.',
      '🐟 fish|A fish can swim.', '🐄 cow|It is a cow.', '🐖 pig|The pig likes mud.',
      '🦆 duck|The duck goes quack.', '🐸 frog|The frog can jump.'
    ],
    say: ['🐄 It is a cow.', '🐕 I like dogs.', '🐸 What animal is it?'],
    sets: [
      ['On the farm', 'I see @ #.', '🐴 horse|🐑 sheep|🐐 goat|🐓 rooster|🐥 chick|🐇 rabbit|🪿 goose|🐝 bee'],
      ['Wild friends', 'It is @ #.', '🦁 lion|🐯 tiger|🐘 elephant|🐒 monkey|🦓 zebra|🦒 giraffe|🐻 bear|🦊 fox'],
      ['By the sea', 'Look at the #!', '🐳 whale|🐬 dolphin|🦀 crab|🐢 turtle|🦈 shark|🐙 octopus|🐧 penguin|🦭 seal']
    ],
    gifts: '🌲 Pine Tree|🪵 Log Seat|⛲ Duck Fountain',
    movie: ['_6HzoUcx3eo', 'Old MacDonald Had a Farm', 'Listen for the farm animals.', 'Flap your wings and say, “It is a duck.”']
  },
  6: {
    main: 'A picnic',
    cards: [
      '🍎 apple|I like apples.', '🍌 banana|Do you like bananas?', '🥛 milk|I want some milk.',
      '💧 water|May I have some water?', '🍞 bread|I like bread.', '🥚 egg|I want an egg.',
      '🧀 cheese|Do you like cheese?', '🥕 carrot|The carrot is crunchy.'
    ],
    say: ['🍎 I like apples.', '🥛 I want milk.', '🍌 Do you like bananas?'],
    sets: [
      ['Fruit', 'I want @ #.', '🍐 pear|🍊 orange|🍓 strawberry|🍑 peach|🍒 cherry|🍍 pineapple|🥭 mango|🍋 lemon'],
      ['Lunch', 'I like #.', '🍚 rice|🍝 pasta|🥣 soup|🥗 salad|🥦 broccoli|🌽 corn|🍕 pizza|🍗 chicken'],
      ['Snack time', 'May I have @ #?', '🥪 sandwich|🍪 cookie|🧁 cupcake|🥞 pancake|🥯 bagel|🥔 potato|🍅 tomato|🥒 cucumber']
    ],
    gifts: '🛒 Market Cart|🌽 Corn Patch|🚚 Delivery Truck',
    movie: ['frN3nvhIHUk', 'Do You Like Broccoli Ice Cream?', 'Listen for foods you like.', 'Nod for yes or shake your head for no. Do you like apples?']
  },
  7: {
    main: 'Getting dressed',
    cards: [
      '👀 eyes|These are my eyes.', '👃 nose|I can touch my nose.', '👄 mouth|This is my mouth.',
      '👐 hands|I have two hands.', '🧢 hat|Put on your hat.', '👟 shoes|These are my shoes.',
      '👂 ear|I can touch my ear.', '🧦 socks|My socks are warm.'
    ],
    say: ['👐 I have two hands.', '👀 These are my eyes.', '🧢 Put on your hat.'],
    sets: [
      ['My body', 'This is my #.', '🦶 foot|🦵 leg|💪 arm|☝️ finger|👍 thumb|👅 tongue|🦷 tooth|🙂 face'],
      ['Clothes', 'Put on your #.', '👕 shirt|👖 pants|👗 dress|🧥 coat|🧣 scarf|🧤 gloves|👢 boots|🩳 shorts'],
      ['My things', 'Where is my #?', '🎒 backpack|👜 purse|👑 crown|👒 sun hat|⌚ watch|💍 ring|☂️ umbrella|🎀 bow']
    ],
    gifts: '🌷 Tulips|🎪 Costume Tent|🎠 Carousel',
    movie: ['-jBfb33_KHU', 'Put On Your Shoes', 'Get ready to go outside.', 'Point to your feet and say, “These are my shoes.”']
  },
  8: {
    main: 'The toy box',
    cards: [
      '⚽ ball|I have a ball.', '🚗 car|Is this your car?', '🎎 doll|This is my doll.',
      '📕 book|This is my book.', '🧸 teddy|I love my teddy.', '🧱 blocks|I build with blocks.',
      '🪁 kite|My kite flies high.', '🧩 puzzle|I have a puzzle.'
    ],
    say: ['🧸 This is my teddy.', '⚽ I have a ball.', '🚗 Is this your car?'],
    sets: [
      ['Play outside', 'Is this your #?', '🛴 scooter|🛹 skateboard|🛼 skate|🥏 flying disc|🪀 yo-yo|🎈 balloon|🪣 bucket|🫧 bubble'],
      ['Make music', 'I have @ #.', '🥁 drum|🎹 piano|🎸 guitar|🎻 violin|🎺 trumpet|🪈 flute|🔔 bell|🎤 microphone'],
      ['Make art', 'This is my #.', '🖍️ crayon|✏️ pencil|🖌️ paintbrush|🎨 paint|📏 ruler|📄 paper|🖼️ picture|⭐ star']
    ],
    gifts: '🎈 Balloon Cart|🛝 Slide|🎡 Ferris Wheel',
    movie: ['SFE0mMWbA-Y', 'Clean Up Song', 'Put the toys back in their places.', 'Pick up a toy. Say, “This is my toy.”']
  },
  9: {
    main: 'My day',
    cards: [
      '🏃 run|I can run.', '🤸 jump|I can jump high.', '🍽️ eat|I am eating lunch.',
      '🥤 drink|I drink water.', '😴 sleep|I sleep at night.', '🧼 wash|I am washing my hands.',
      '🪥 brush|I brush my teeth.', '🚶 walk|We walk to school.'
    ],
    say: ['🏃 I can run.', '🍽️ I am eating.', '🧼 What are you doing?'],
    sets: [
      ['Move', 'I can #.', '🏊 swim|🧗 climb|🚴 ride|⚽ kick|🤾 throw|⛹️ bounce|⛷️ ski|🧘 stretch'],
      ['At school', 'We can #.', '✍️ write|🖍️ draw|🎨 paint|✂️ cut|👂 listen|💬 talk|🔢 count|🔍 look'],
      ['My routine', 'It is time for #.', '🍳 breakfast|🎒 school|🥪 lunch|🛝 playtime|🍏 a snack|🍝 dinner|🛁 a bath|🌙 bed']
    ],
    gifts: '🚲 City Bike|🥅 Goal Net|🏀 Basketball Court',
    movie: ['4XLQpRI_wOQ', 'This Is the Way', 'Act out a morning routine.', 'Pretend to brush your teeth. Say, “I am brushing.”']
  },
  10: {
    main: 'At home',
    cards: [
      '🏠 house|This is my house.', '🍳 kitchen|We cook in the kitchen.', '🛏️ bedroom|My bed is in the bedroom.',
      '🛁 bathroom|I wash in the bathroom.', '🚪 door|Please open the door.', '🪟 window|Look out the window.',
      '🛋️ sofa|Where is the sofa?', '🧸 teddy|My teddy is in the bedroom.'
    ],
    say: ['🧸 Where is the teddy?', '🛏️ It is in the bedroom.', '🏠 This is my house.'],
    sets: [
      ['In the kitchen', 'Where is the #?', '🥄 spoon|🍴 fork|🍽️ plate|🥣 bowl|☕ cup|🍳 pan|🫖 teapot|🧂 salt'],
      ['In my room', 'The # is in my room.', '🪑 chair|🛏️ bed|💡 light|🕰️ clock|🪞 mirror|🧺 basket|📦 box|🔑 key'],
      ['Our garden', 'Look at the #.', '🌲 tree|🌷 flower|🍃 leaf|🪴 plant|🪨 rock|🐌 snail|🦋 butterfly|🐞 ladybug']
    ],
    gifts: '🪴 Patio Plant|🏡 Cottage|🏘️ Townhouses',
    movie: ['1lqZmMu5wkk', 'Rooms of the House', 'Spot the rooms where we eat and sleep.', 'Point to a bed and ask, “Where is the bedroom?”']
  },
  11: {
    main: 'Weather report',
    cards: [
      '☀️ sunny|It is sunny.', '🌧️ rainy|It is rainy.', '🌬️ windy|It is windy.',
      '☁️ cloudy|It is cloudy.', '🥶 cold|Is it cold?', '🥵 hot|It is hot.',
      '🌨️ snowy|It is snowy.', '☂️ umbrella|I need my umbrella.'
    ],
    say: ['☀️ It is sunny.', '🥶 Is it cold?', '☂️ I need my umbrella.'],
    sets: [
      ['Seasons', 'It is #.', '🌷 spring|🏖️ summer|🍂 fall|⛄ winter|🌅 morning|🌞 noon|🌇 evening|🌙 night'],
      ['Look up', 'I can see the #.', '🌈 rainbow|🌤️ sun|🌕 moon|✨ stars|🌧️ rain|❄️ snow|⚡ lightning|🌫️ fog'],
      ['Outside', 'Look at the #.', '⛰️ mountain|🏝️ island|🌊 wave|🏖️ beach|🌳 forest|⛄ snowman|🧊 ice|💦 splash']
    ],
    gifts: '🌻 Sunflowers|🌈 Rainbow Arch|🎏 Wind Flags',
    movie: ['rD6FRDd9Hew', 'How’s the Weather?', 'Check the sky and name the weather.', 'Look out the window. Is it sunny or cloudy?']
  },
  12: {
    main: 'Around town',
    cards: [
      '🛝 park|I go to the park.', '🏫 school|I go to school.', '🏪 shop|We go to the shop.',
      '🚗 car|I go by car.', '🚌 bus|I go by bus.', '🚲 bike|I go by bike.',
      '🚂 train|The train stops here.', '🚉 station|Where is the station?'
    ],
    say: ['🏫 I go to school.', '🚌 I go by bus.', '🚲 Where are you going?'],
    sets: [
      ['In town', 'We go to the #.', '🏥 hospital|🏦 bank|🏤 post office|📚 library|🎦 movie theater|🏨 hotel|🏟️ stadium|🎪 circus'],
      ['On the move', 'I see @ #.', '🚕 taxi|🚚 truck|🚒 fire engine|🚑 ambulance|🚓 police car|🛵 scooter|🏍️ motorcycle|🚜 tractor'],
      ['A big trip', 'Look at the #!', '✈️ plane|🚁 helicopter|🚀 rocket|⛵ boat|🚢 ship|🛶 canoe|🌉 bridge|🚦 traffic light']
    ],
    gifts: '🚏 Bus Stop|🚕 Taxi|🚋 Streetcar',
    movie: ['BdrZWu2dZ4c', 'Driving in My Car', 'Travel through town in different ways.', 'Pretend to steer and say, “I go by car.”']
  }
};

const positions = [[18,18],[50,18],[82,18],[32,49],[68,49],[18,80],[50,80],[82,80]];
function picture(text) {
  const boundary = text.indexOf(' ');
  return [text.slice(0, boundary), text.slice(boundary + 1)];
}

function makeSet(unit, lesson, title, rows, frame, index) {
  const words = rows.map(row => {
    const [pair, example] = row.split('|');
    const [visual, word] = picture(pair);
    const sentence = example || frame.replace('@', /^[aeiou]/.test(word) ? 'an' : 'a').replace('#', word);
    return {id: word.replaceAll(' ', '-'), word, visual, sentence, audio: word + '.'};
  });
  const models = index === 0 ? lesson.say : [0, 3, 5].map(i => words[i].visual + ' ' + words[i].sentence);
  const speak = models.map((row, i) => {
    const [visual, model] = picture(row);
    const required = model.toLowerCase().replace(/[.?!]/g, '').split(' ').filter(w => !['a','an','the'].includes(w));
    return {id:'pattern-' + index + '-' + i, visual, model, display:model, required};
  });
  // Every item is tested once. Move the answer and the targets between positions.
  const listen = [2,5,1,6,3,0,7,4].map((i, step) => {
    const answer = words[i];
    const choices = [words[(i+3)%8], words[(i+5)%8]];
    choices.splice((unit.id + step*2 + index)%3, 0, answer);
    return {
      id:'hear-' + answer.id, prompt:answer.sentence + ' Tap ' + answer.word + '.',
      answer:answer.id, choices:choices.map(({id,visual,word}) => ({id, visual, label:word}))
    };
  });
  const hunt = words.map(({id, visual, word}, i) => {
    const [x,y] = positions[(i*5+unit.id+index)%8];
    return {id, visual, x,y, label:word, prompt:'Find ' + word + '.'};
  });
  return {title, words, listen, speak, hunt};
}

export function expandCourse(units) {
  return units.map(unit => {
    const lesson = lessons[unit.id];
    if (!lesson) return unit;
    const [youtubeId, title, description, movePrompt] = lesson.movie;
    const video = {youtubeId, title, description, movePrompt, sourceUrl:'https://www.youtube.com/watch?v=' + youtubeId};
    const rewards = lesson.gifts.split('|').map((gift, i) => {
      const [visual, name] = picture(gift);
      return {id:'gift-' + unit.id + '-' + i, name, visual};
    });
    rewards.push({id:'landmark-' + unit.id, name:unit.landmark, visual:unit.landmarkVisual});
    const packs = [makeSet(unit, lesson, lesson.main, lesson.cards, '', 0),
      ...lesson.sets.map(([label, frame, cards], i) => makeSet(unit, lesson, label, cards.split('|'), frame, i+1))];
    return {...unit, ...packs[0], title:unit.title, playable:true, video, rewards, packs};
  });
}

// Retain the same object across progress updates so the review cannot change mid-question.
export function selectPack(unit, index) {
  if (!unit?.packs || !index) return unit;
  const {words, listen, speak, hunt} = unit.packs[index];
  return {...unit, words, listen, speak, hunt};
}

export function packPicker(React, unit, selected, change, speak) {
  const h = React.createElement;
  if (!unit.packs) return null;
  return h('div', {className:'practice-packs', role:'group', 'aria-label':'Choose a word set'},
    ...unit.packs.map((pack,i) => h('button', {
      key:i, type:'button', 'aria-pressed':selected===i,
      onClick:()=>{change(i); speak(pack.title + '. Choose a level.');}
    }, h('span', {'aria-hidden':true}, pack.words[0].visual), pack.title)));
}

export function reviewItems(units, unit, mastery) {
  const now = Date.now();
  function rank(id, questions) {
    return questions.map(q => {
      const score = mastery[id + ':' + q.answer];
      return {...q, unitId:id, due:score?.reviewDue ?? Infinity, seen:!!score};
    }).sort((a,b)=>a.due-b.due);
  }
  const current = rank(unit.id, unit.listen);
  const earlier = units.slice(0, unit.id-1).reverse().map(u => {
    const candidates = rank(u.id, u.packs ? u.packs.flatMap(p=>p.listen) : u.listen);
    return candidates.find(q=>q.seen) || candidates[0];
  }).filter(Boolean).sort((a,b)=>Number(b.due<=now)-Number(a.due<=now) || a.due-b.due);
  return [current[0],earlier[0],current[1],earlier[1],current[2]].filter(Boolean);
}
