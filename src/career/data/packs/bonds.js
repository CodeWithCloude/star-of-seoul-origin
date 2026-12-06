// Event pack: two running storylines about people (line: 'group' = trouble inside the group, 'old' = friends from Chapter 1).
// bondJiwoo / bondYuna / bondDoha are set at the start of the career from Chapter 1 (src/career/start.js).
// Format: see src/career/data/events.js.
const any = (s, ...fl) => fl.some(f => s.flags[f]);
const count = (s, ...fl) => fl.filter(f => s.flags[f]).length;
export default [
  // ── group: the youngest member ──
  { id: 'group1', line: 'group', r: [2, 5],
    th: ['เก้าอี้ว่างข้างนารี', 'ในห้องซ้อม ไม่มีใครนั่งข้างนารี น้องเล็กของวง ดันบีซึ่งเป็นพี่ใหญ่ตอบเธอแค่คำเดียวทุกครั้ง และคนอื่นก็เริ่มทำตาม'],
    en: ['The empty chair by Nari', 'In the practice room nobody sits next to Nari, the youngest in the group. Danbi, the eldest, answers her in single words, and the others have begun to follow.'],
    c: [
      { th: ['ไปนั่งข้างนารี', 'ดันบีมองเธอนานหนึ่งวินาที แล้วซ้อมต่อ วันนั้นนารีเต้นไม่พลาดเลย'], en: ['Sit next to Nari', 'Danbi looked at you for one second and went back to practice. Nari did not miss a step that day.'], ok: { image: 3, trust: -2, flag: 'groupStand' } },
      { th: ['ไม่ยุ่ง', 'เธอซ้อมท่อนของตัวเองจนจบ เก้าอี้ตัวนั้นยังว่างอยู่'], en: ['Stay out of it', 'You practised your own part to the end. The chair stayed empty.'], ok: { skill: 2, health: 2, flag: 'groupSilent' } },
      { th: ['บอกผู้จัดการโอ', 'ผู้จัดการโอเรียกทั้งวงไปกินข้าว ไม่มีใครพูดเรื่องนั้น แต่ดันบีรู้ว่าใครเป็นคนบอก'], en: ['Tell Manager Oh', 'Manager Oh took the whole group out to eat. Nobody mentioned it, but Danbi knows who told.'], ok: { trust: 2, flag: 'groupTold' } } ] },
  { id: 'group2', line: 'group', r: [2, 6], need: s => any(s, 'groupStand', 'groupSilent', 'groupTold') && !any(s, 'nariSafe', 'nariHurt'),
    th: ['ข้อเท้าของนารี', 'สองวันก่อนคัมแบ็ก นารีข้อเท้าพลิก ทีมงานยื่นยาแก้ปวดให้แล้วบอกว่าท่าเต้นเปลี่ยนไม่ทันแล้ว นารีมองมาที่เธอ'],
    en: ['Nari\'s ankle', 'Two days before the comeback Nari twists her ankle. Staff hand her painkillers and say it is too late to change the dance. Nari looks at you.'],
    c: [
      { th: ['รับท่อนเต้นของนารีมาเอง (ฝีมือ)', 'เธอเต้นสองท่อนในเพลงเดียว นารียืนร้องอยู่กลางเวที และไม่มีใครดูออก', 'เธอจำท่อนใหม่ได้ไม่หมด เวทีแรกหลุดสองจังหวะ แต่นารีไม่ต้องกระโดด'], en: ['Take Nari\'s dance part yourself (skill)', 'You danced two parts in one song. Nari stood singing at centre stage, and nobody could tell.', 'You could not learn it all in time and slipped twice on the first stage, but Nari did not have to jump.'], check: ['skill', 45], ok: { pop: 5, health: -10, flag: 'nariSafe' }, fail: { pop: -3, health: -14, flag: 'nariSafe' } },
      { th: ['บอกทีมงานว่านารีเต้นไม่ได้ (ผู้บริหารไว้ใจ)', 'ผู้บริหารไม่พอใจ แต่ยอมให้นารีนั่งเก้าอี้ร้องเพลงทั้งสัปดาห์', 'ทีมงานบอกว่าไม่ใช่หน้าที่ของเธอที่จะตัดสิน และนารีขึ้นเวทีตามเดิม'], en: ['Tell staff Nari cannot dance (executive trust)', 'The executives were not pleased, but let Nari sing from a chair all week.', 'Staff said it was not your place to decide, and Nari went on stage as planned.'], check: ['trust', 40], ok: { trust: -3, image: 5, flag: 'nariSafe' }, fail: { trust: -8, flag: 'nariHurt' } },
      { th: ['ไม่พูดอะไร', 'นารีกินยาแล้วขึ้นเวทีครบทุกรอบ เธอยิ้มตลอดเพลง และเดินกะเผลกหลังม่านปิด'], en: ['Say nothing', 'Nari took the pills and did every stage. She smiled through the song and limped once the curtain closed.'], ok: { pop: 3, flag: 'nariHurt' } } ] },
  { id: 'group3', line: 'group', r: [3, 8], need: s => any(s, 'nariSafe', 'nariHurt') && !any(s, 'groupEnd'),
    th: ['โพสต์ยาวตอนเที่ยงคืน', 'บัญชีที่อ้างว่าเป็นคนใกล้ชิดวงโพสต์ยาวเรื่องการปฏิบัติต่อเมมเบอร์ในวง ไม่มีชื่อใคร แต่ทุกคนเดาได้ แฟนคลับรอให้ใครสักคนพูด'],
    en: ['A long post at midnight', 'An account claiming to be close to the group posts at length about how its members are treated. No names, but everyone can guess. The fans are waiting for somebody to speak.'],
    c: [
      { th: ['ไลฟ์พูดตรง ๆ (ภาพลักษณ์)', 'เธอบอกว่าวงมีปัญหาจริงและกำลังแก้กันอยู่ คอมเมนต์เงียบไปครู่หนึ่งแล้วเปลี่ยนเป็นให้กำลังใจ', 'เธอพูดวกวนจนคนฟังสรุปเอาเองว่าเรื่องทั้งหมดเป็นความจริงและแย่กว่านั้น'], en: ['Go live and speak plainly (image)', 'You said the group has real problems and is working on them. The comments went still for a moment, then turned kind.', 'You talked in circles until viewers decided it was all true, and worse.'], check: ['image', 45], ok: { image: 8, heat: 5, flag: 'groupEnd' }, fail: { heat: 12, pop: -4, flag: 'groupEnd' } },
      { th: ['ให้ค่ายออกแถลงการณ์', 'แถลงการณ์ยาวสี่บรรทัด ใช้คำว่า "ไม่มีมูลความจริง" และไม่มีใครเชื่อ'], en: ['Let the agency put out a statement', 'The statement was four lines long, used the words "no basis in fact", and convinced nobody.'], ok: { trust: 4, image: -3, flag: 'groupEnd' } },
      { th: ['นารีขอพูดเอง', 'นารีไลฟ์เองเป็นครั้งแรก เล่าว่าใครเต้นแทนเธอตอนเจ็บ แล้วหันกล้องมาที่เธอ'], en: ['Nari asks to speak herself', 'Nari went live on her own for the first time, told who danced for her when she was hurt, and turned the camera to you.'], req: { flag: 'nariSafe' }, ok: { image: 10, pop: 5, flag: 'groupEnd' } } ] },

  // ── old: Jiwoo, Yuna and Doha from the first five days ──
  { id: 'old1', line: 'old', r: [1, 4],
    th: ['ข้อความจากจีอู', 'ฮัน จีอู รูมเมตคนแรกของเธอที่ลูเมน ส่งข้อความมาตอนตีสอง ตอนนี้เธออยู่ค่ายเล็กในตึกที่ลิฟต์เสีย และมีโชว์เคสแรกในห้องที่จุคนได้ห้าสิบคน'],
    en: ['A message from Jiwoo', 'Han Jiwoo, your first roommate at Lumen, texts at two in the morning. She is at a small agency now, in a building with a broken lift, and has her first showcase in a room for fifty people.'],
    c: [
      { th: ['ไปดูด้วยตัวเอง', 'เธอยืนแถวหลังสุดใส่หมวก จีอูเห็นตั้งแต่เพลงแรกและร้องเพี้ยนไปครึ่งท่อนเพราะยิ้ม'], en: ['Go and watch', 'You stood in the back row in a cap. Jiwoo saw you in the first song and sang half a verse off key from smiling.'], ok: { health: -4, image: 3, flag: 'jiwooFriend' } },
      { th: ['ส่งดอกไม้ไป', 'จีอูส่งรูปช่อดอกไม้ที่ใหญ่กว่าตัวเธอกลับมา พร้อมข้อความว่าครั้งหน้าต้องมาเอง'], en: ['Send flowers', 'Jiwoo sent back a photo of a bouquet bigger than she is, with a note that next time you must come yourself.'], req: { money: 20 }, ok: { money: -20, image: 1 } },
      { th: ['ขึ้นไปร้องท่อนสุดท้ายด้วยกัน', 'เพลงที่สองคนเคยซ้อมในหอตอนตีหนึ่ง คนดูห้าสิบคนถ่ายคลิปไว้ครบทุกคน'], en: ['Go up and sing the last verse with her', 'It was the song you two used to practise in the dorm at one in the morning. All fifty people in the room filmed it.'], req: { flag: 'bondJiwoo' }, ok: { pop: 4, image: 5, health: -4, flag: 'jiwooFriend' } } ] },
  { id: 'old2', line: 'old', r: [2, 6],
    th: ['ห้องซ้อมให้เช่าตอนตีหนึ่ง', 'เธอเจอซอ ยูนาในห้องซ้อมให้เช่าแถวสถานี ซ้อมคนเดียวเหมือนเมื่อก่อน ยูนาบอกสั้น ๆ ว่าค่ายใหม่จะตัดเธอออกจากวงหลังอาการบาดเจ็บ ถ้าคัมแบ็กนี้ไม่ดีพอ'],
    en: ['A rented studio at one a.m.', 'You find Seo Yuna in a rented practice room near the station, alone as she always was. She says, briefly, that her new agency will cut her from her group after an injury if this comeback is not good enough.'],
    c: [
      { th: ['ซ้อมเป็นเพื่อนจนเช้า', 'สองคนไม่ได้คุยกันมาก ยูนาแก้มือซ้ายให้เธอสองครั้ง และพูดว่าขอบใจตอนเดินออกจากห้อง'], en: ['Practise with her until morning', 'You two did not talk much. Yuna corrected your left hand twice, and said thanks on her way out.'], ok: { skill: 5, health: -6, flag: 'yunaFriend' } },
      { th: ['ปล่อยให้เธอซ้อมคนเดียว', 'เธอปิดประตูเบา ๆ เสียงเพลงเดิมดังตามหลังมาถึงบันได'], en: ['Leave her to it', 'You closed the door softly. The same song followed you to the stairs.'], ok: { health: 2 } },
      { th: ['ช่วยคิดท่าเต้นท่อนใหม่ให้', 'ยูนาให้เธอดูทั้งเพลงเป็นคนแรก ท่อนที่สองคนคิดด้วยกันกลายเป็นท่าที่คนเต้นตาม'], en: ['Help her build a new dance break', 'Yuna showed you the whole song before anyone else. The part you two made together became the move people copied.'], req: { flag: 'bondYuna' }, ok: { skill: 6, pop: 3, health: -6, flag: 'yunaFriend' } } ] },
  { id: 'old3', line: 'old', r: [2, 8],
    th: ['เพลงของโดฮา', 'โดฮายังเล่นกีตาร์ที่ถนนดนตรี เขาเปิดเพลงโฆษณาให้เธอฟัง ทำนองเดียวกับเพลงที่เขาเล่นตรงนี้มาสามปี บริษัทผลิตเพลงบอกว่าไม่เคยได้ยินชื่อเขา'],
    en: ['Doha\'s song', 'Doha still plays guitar on the busking street. He plays you a commercial jingle: the same melody he has played here for three years. The production company says it has never heard of him.'],
    c: [
      { th: ['เล่นเปิดหมวกกับเขาหนึ่งคืน', 'คนมุงเต็มถนน คลิปเพลงต้นฉบับของโดฮามียอดดูมากกว่าโฆษณาในคืนเดียว'], en: ['Busk with him for one night', 'The street filled up. By morning the clip of Doha\'s original had more views than the commercial.'], ok: { pop: 3, heat: 2, flag: 'dohaFriend' } },
      { th: ['พาไปหาโปรดิวเซอร์ของค่าย (ผู้บริหารไว้ใจ)', 'โปรดิวเซอร์ฟังแล้วโทรหาทนายของค่าย โดฮาได้ชื่อในเครดิตและเงินก้อนแรกในชีวิต', 'โปรดิวเซอร์บอกว่าค่ายไม่อยากมีเรื่องกับบริษัทนั้น และขอให้เธออย่าพาใครเข้าตึกอีก'], en: ['Take him to the agency\'s producer (executive trust)', 'The producer listened and called the agency\'s lawyer. Doha got his name in the credits and the first real money of his life.', 'The producer said the agency wants no trouble with that company, and asked you not to bring people into the building again.'], check: ['trust', 40], ok: { image: 5, flag: 'dohaFriend' }, fail: { trust: -5 } },
      { th: ['เปิดคลิปเก่าที่ถ่ายไว้ตอนเป็นเด็กฝึก', 'คลิปในโทรศัพท์ของเธอมีวันที่กำกับ ก่อนโฆษณาสองปี บริษัทนั้นติดต่อโดฮาภายในสัปดาห์'], en: ['Post the old clip you filmed as a trainee', 'The clip on your phone carries a date two years before the commercial. The company contacted Doha within the week.'], req: { flag: 'bondDoha' }, ok: { image: 6, evidence: 10, heat: 3, flag: 'dohaFriend' } } ] },
  { id: 'old4', line: 'old', r: [3, 8], need: s => count(s, 'jiwooFriend', 'yunaFriend', 'dohaFriend') >= 2 && !any(s, 'reunion', 'oldEnd'),
    th: ['คืนเดียวที่ถนนดนตรี', 'จีอู ยูนา และโดฮาชวนเธอเล่นด้วยกันหนึ่งคืนที่ถนนดนตรี ไม่มีค่าย ไม่มีสปอนเซอร์ ร้องเพลงที่เคยซ้อมกันตอนห้าวันแรก ค่ายยังไม่รู้เรื่องนี้'],
    en: ['One night on the busking street', 'Jiwoo, Yuna and Doha ask you to play one night together on the busking street: no agency, no sponsor, the song you practised in those first five days. The agency does not know yet.'],
    c: [
      { th: ['ขออนุญาตค่ายแล้วไปเล่น (ผู้บริหารไว้ใจ)', 'ค่ายอนุญาตโดยมีเงื่อนไขเดียวคือห้ามขายบัตร คนมาเต็มถนนจนรถผ่านไม่ได้', 'ค่ายไม่อนุญาต เธอไปเล่นอยู่ดี และถูกเรียกพบในเช้าวันจันทร์'], en: ['Ask the agency, then play (executive trust)', 'The agency agreed on one condition: no tickets. The street filled until cars could not pass.', 'The agency refused. You played anyway, and were called in on Monday morning.'], check: ['trust', 35], ok: { pop: 8, image: 8, flag: 'reunion' }, fail: { pop: 6, image: 5, trust: -8, heat: 5, flag: 'reunion' } },
      { th: ['บอกว่าตอนนี้ยังไม่ได้', 'ทั้งสามคนบอกว่าเข้าใจ และเล่นกันสามคนในคืนนั้น เธอดูคลิปในรถ'], en: ['Say you cannot right now', 'All three said they understood and played as a trio that night. You watched the clip in the van.'], ok: { trust: 3, flag: 'oldEnd' } } ] },
];
