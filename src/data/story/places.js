// Scenes played when the player enters a place on the map. The choice inside sets the mini-game level.
const again = id => g => g.visits[id] > 1;
const first = id => g => !(g.visits[id] > 1);
const good = g => g.last.grade >= 2;
const weak = g => g.last.grade < 2;

export default {
  studio: [
    { bg: 'studio', bgm: 'day' },
    ['kang', 'เพลงประเมินชื่อ “ORIGIN” ทุกคนเต้นเพลงเดียวกัน เพราะงั้นใครพลาดจะเห็นชัดมาก', 'The evaluation song is called “ORIGIN”. Everyone dances the same song, so every mistake shows.', { if: first('studio') }],
    ['kang', 'มาอีกแล้วเหรอ ดี เริ่มเลย', 'Back again? Good. Let\'s start.', { if: again('studio') }],
    ['kang', 'วันนี้จะซ้อมแบบไหน', 'How do you want to train today?'],
    { choice: [
      ['ซ้อมพื้นฐานช้า ๆ ให้แม่น', 'Slow basics, get it clean', { set: { diff: 'easy' }, tag: 'g.diff.easy' }],
      ['ซ้อมท่อนฮุกเต็มสปีด', 'The hook at full speed', { set: { diff: 'hard' }, tag: 'g.diff.hard' }],
    ] },
    { game: 'rhythm', song: 'origin', secs: 38, gain: { dance: [1, 2, 3, 4] }, hard: { dance: [1, 3, 5, 7] } },
    { fx: { energy: -25 } },
    ['kang', 'ดี จังหวะเริ่มเข้าตัวแล้ว', 'Good. The beat is getting into your body.', { if: good }],
    ['kang', 'นับจังหวะในหัวให้ดังกว่านี้ แล้วมาใหม่', 'Count louder in your head. Then come back.', { if: weak }],
    { end: 'slot' },
  ],

  studioYuna: [
    { bg: 'studioNight', bgm: 'calm' },
    ['', 'ไฟห้องซ้อมยังเปิดอยู่ ยูนาซ้อมท่อนเดิมซ้ำแล้วซ้ำอีก เหงื่อหยดลงพื้นเป็นจุด', 'The studio lights are still on. Yuna repeats the same eight counts again and again, sweat dotting the floor.'],
    ['yuna', '…มองอะไร', '…What are you looking at?'],
    { choice: [
      ['“ซ้อมด้วยกันไหม”', '“Want to practise together?”', { goto: 'together', fx: { yuna: 2 }, set: { diff: 'hard' }, tag: 'g.diff.hard' }],
      ['ยื่นน้ำให้ แล้วไปซ้อมมุมของตัวเอง', 'Hand her water, then practise in your own corner', { goto: 'corner', fx: { yuna: 1 }, set: { diff: 'easy' }, tag: 'g.diff.easy' }],
    ] },
    { label: 'together' },
    ['yuna', '…ตามให้ทันก็แล้วกัน ฉันไม่ชะลอให้', '…Keep up, then. I won\'t slow down for you.'],
    { goto: 'play' },
    { label: 'corner' },
    ['yuna', '…ขอบใจ', '…Thanks.', { look: 'neutral' }],
    { label: 'play' },
    { game: 'rhythm', song: 'origin', secs: 38, gain: { dance: [1, 2, 4, 5] }, hard: { dance: [2, 4, 6, 8] } },
    { fx: { energy: -25 }, set: { yunaNight: 1 } },
    ['yuna', 'เธอตามทันนี่ …ไม่เลว', 'You kept up. …Not bad.', { if: good, look: 'neutral' }],
    ['yuna', 'พรุ่งนี้อย่ามาสายล่ะ', 'Don\'t be late tomorrow.', { if: weak }],
    ['', 'เธอปิดไฟห้องซ้อมเป็นคนสุดท้ายเสมอ คืนนี้มีสองคน', 'She is always the last to turn off the studio lights. Tonight there were two of us.', { look: 'winter-smile' }],
    { end: 'slot' },
  ],

  vocal: [
    { bg: 'vocal', bgm: 'day' },
    ['oh', 'ฉันครูโอ เสียงคือกล้ามเนื้อ ต้องคุมให้นิ่งก่อนถึงจะสวย', 'I\'m Ms. Oh. The voice is a muscle. It has to be steady before it can be beautiful.', { if: first('vocal') }],
    ['oh', 'มาวอร์มเสียงกัน หายใจลงท้อง', 'Let\'s warm up. Breathe into your belly.', { if: again('vocal') }],
    { choice: [
      ['ไล่โน้ตช้า ๆ', 'Slow scales', { set: { diff: 'easy' }, tag: 'g.diff.easy' }],
      ['ลากเสียงสูงท่อนไคลแมกซ์', 'Hold the high note of the climax', { set: { diff: 'hard' }, tag: 'g.diff.hard' }],
    ] },
    { game: 'pitch', gain: { vocal: [1, 2, 3, 4] }, hard: { vocal: [1, 3, 5, 7] } },
    { fx: { energy: -20 } },
    ['oh', 'นั่นแหละ เสียงแบบนี้คนฟังจะจำได้', 'That\'s it. A voice like that stays with people.', { if: good }],
    ['oh', 'เสียงยังแกว่ง ไม่เป็นไร กล้ามเนื้อสร้างได้', 'Still wobbly. That\'s fine, muscles can be built.', { if: weak }],
    { end: 'slot' },
  ],

  store: [
    { bg: 'store', bgm: 'day' },
    ['boss', 'เด็กฝึกจากค่ายข้างบนสินะ กะค่ำลูกค้าเยอะ จำออเดอร์ให้แม่นล่ะ', 'A trainee from the agency up the hill, huh. Evenings are busy, so get the orders right.', { if: first('store') }],
    ['boss', 'มาแล้วเหรอ ผ้ากันเปื้อนอยู่ที่เดิม', 'There you are. Apron\'s in the usual spot.', { if: again('store') }],
    { choice: [
      ['ยืนแคชเชียร์ช่วงคนน้อย', 'Work the register in the quiet hour', { set: { diff: 'easy' }, tag: 'g.diff.easy' }],
      ['รับออเดอร์ช่วงพีก ค่าแรงดีกว่า', 'Take the rush hour, better pay', { set: { diff: 'hard' }, tag: 'g.diff.hard' }],
    ] },
    { game: 'memory', gain: { money: [2000, 5000, 8000, 10000], charm: [0, 1, 1, 2] }, hard: { money: [3000, 7000, 12000, 15000], charm: [0, 1, 2, 3] } },
    { fx: { energy: -15 } },
    ['boss', 'ลูกค้าชมว่าเธอยิ้มเก่ง นี่ค่าแรงวันนี้', 'Customers said you have a nice smile. Here\'s today\'s pay.', { if: good }],
    ['boss', 'ผิดไปหลายออเดอร์นะ หักค่าของแล้วเหลือเท่านี้', 'A few orders went wrong. After the losses, this is what\'s left.', { if: weak }],
    { end: 'slot' },
  ],

  river1: [
    { bg: 'river', bgm: 'calm', look: { me: 'winter' } },
    ['', 'แม่น้ำฮันตอนค่ำ แสงไฟสะพานทอดยาวบนผิวน้ำ', 'The Han River at night. Bridge lights stretch long across the water.'],
    ['jiwoo', 'อ้าว {name}! ฉันมาที่นี่ทุกครั้งที่อยากร้องไห้ จะได้ไม่มีใครได้ยิน', 'Oh, {name}! I come here whenever I want to cry. Nobody can hear me here.', { look: 'winter-smile' }],
    ['jiwoo', 'ฉันฝึกมาสามปีแล้ว ถ้ารอบนี้ไม่ผ่าน ที่บ้านจะให้กลับ', 'I\'ve trained for three years. If I don\'t pass this time, my family wants me home.', { look: 'winter-worried' }],
    { choice: [
      ['“เราจะผ่านไปด้วยกัน”', '“We\'ll pass together.”', { goto: 'a', fx: { jiwoo: 2 } }],
      ['“งั้นก็ต้องซ้อมให้หนักกว่านี้”', '“Then we train harder.”', { goto: 'b', fx: { jiwoo: 1, dance: 1 } }],
      ['(นั่งเงียบ ๆ เป็นเพื่อน)', '(Sit quietly beside her)', { goto: 'c', fx: { jiwoo: 1, energy: 10 } }],
    ] },
    { label: 'a' },
    ['jiwoo', '…พูดแล้วนะ ห้ามคืนคำ', '…You said it. No taking it back.', { look: 'winter-shy' }],
    { goto: 'z' },
    { label: 'b' },
    ['jiwoo', 'ฮ่า ๆ เธอนี่พูดเหมือนครูคังเลย แต่ก็จริง', 'Haha, you sound just like Trainer Kang. But you\'re right.', { look: 'winter-laugh' }],
    { goto: 'z' },
    { label: 'c' },
    ['', 'เราไม่ได้พูดอะไรกันอีก แค่ดูไฟสะพานเปลี่ยนสีไปเรื่อย ๆ', 'We don\'t say anything else. We just watch the bridge lights change colour.', { look: 'winter-smile' }],
    { label: 'z' },
    { fx: { energy: 25 } },
    { end: 'slot' },
  ],

  river2: [
    { bg: 'river', bgm: 'calm', look: { me: 'winter' } },
    ['', 'เสียงกีตาร์ลอยมาจากใต้สะพาน', 'The sound of a guitar drifts out from under the bridge.', { look: 'winter-surprised' }],
    ['doha', 'นั่งฟังฟรีได้ แต่ถ้าชอบก็หยอดเหรียญหน่อย', 'Listening is free. But if you like it, drop a coin.'],
    ['doha', 'ฉันโดฮา แต่งเอง เล่นเอง ขายไม่ออกเอง', 'I\'m Doha. I write them, play them, and fail to sell them, all by myself.'],
    { choice: [
      ['หยอดเหรียญให้', 'Drop a coin in the case', { goto: 'coin', fx: { doha: 2, money: -1000 }, cost: 1000 }],
      ['“ขอร้องคลอด้วยได้ไหม”', '“Can I sing along?”', { goto: 'sing', fx: { doha: 1, vocal: 1 } }],
    ] },
    { label: 'coin' },
    ['doha', 'โอ้ ลูกค้าคนแรกของสัปดาห์ ขอบคุณจากใจ', 'Oh, my first customer this week. Thank you, truly.'],
    { goto: 'z' },
    { label: 'sing' },
    ['doha', '…เสียงเธอเข้ากับเพลงนี้ดีกว่าเสียงฉันอีก', '…Your voice suits this song better than mine does.'],
    { label: 'z' },
    ['doha', 'ตั้งแต่วันที่ 3 ถนนดนตรีจะเปิดให้เล่นเปิดหมวก มาสิ ฉันเล่นกีตาร์ให้', 'From day 3 the busking street opens. Come by. I\'ll play guitar for you.'],
    { fx: { energy: 20 }, set: { doha: 1 } },
    { end: 'slot' },
  ],

  river3: [
    { bg: 'river', bgm: 'calm', look: { me: 'winter' } },
    ['', 'ลมแม่น้ำพัดความเหนื่อยออกไปทีละนิด คืนนี้ไม่มีใครมา มีแค่เมืองกับฉัน', 'The river wind carries the tiredness away bit by bit. Nobody comes tonight. Just the city and me.', { look: 'winter-smile' }],
    { fx: { energy: 30 } },
    { end: 'slot' },
  ],

  street: [
    { bg: 'street', bgm: 'day', look: { me: 'winter-smile' } },
    ['doha', 'มาจริงด้วย! เอ้า ไมค์ คนเริ่มมุงแล้ว', 'You really came! Here, the mic. People are gathering.', { if: g => g.flags.doha }],
    ['doha', 'เด็กฝึกเหรอ? ฉันโดฮา กำลังขาดนักร้องพอดี ลองไหม', 'A trainee? I\'m Doha, and I happen to be short one singer. Want to try?', { if: g => !g.flags.doha }],
    { choice: [
      ['เพลงช้าอบอุ่น', 'A slow, warm song', { set: { diff: 'easy' }, tag: 'g.diff.easy' }],
      ['เพลงเร็วเรียกคน', 'A fast one to pull a crowd', { set: { diff: 'hard' }, tag: 'g.diff.hard' }],
    ] },
    { game: 'rhythm', song: 'busk', secs: 38, gain: { charm: [1, 2, 4, 5], money: [0, 2000, 4000, 6000] }, hard: { charm: [1, 3, 5, 7], money: [0, 3000, 6000, 9000] } },
    { fx: { energy: -20, doha: 1 }, set: { doha: 1 } },
    ['doha', 'ดูสิ คนไม่ยอมกลับเลย เธอมีอะไรบางอย่างที่สอนกันไม่ได้', 'Look, nobody wants to leave. You have something that can\'t be taught.', { if: good }],
    ['doha', 'คนเดินผ่านเยอะไปหน่อย ไม่เป็นไร ถนนนี้ใจดีกับคนที่กลับมา', 'A lot of people walked past. It\'s fine. This street is kind to those who come back.', { if: weak }],
    { end: 'slot' },
  ],

  dorm: [
    { bg: g => (g.slot === 0 ? 'dormDay' : 'dorm'), bgm: 'calm', look: { me: 'home-tired' } },
    ['', 'ฉันกลับมานอนพักที่หอ ร่างกายขอบคุณเงียบ ๆ', 'I go back to the dorm and rest. My body thanks me quietly.'],
    { fx: { energy: 40 } },
    { end: 'slot' },
  ],
};
