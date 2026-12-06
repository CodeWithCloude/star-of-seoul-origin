// Dialogue cards: who speaks after each action and what they say. Rows are [key, Thai, English].
// Line keys: talk.<action>.<variant>.<n>  (variant: n = normal, g = great result, or the action's own variant such as ok / fail / song / hit)
export const SPEAKER = {
  train: 'coach', style: 'stylist', live: 'fan', stage: 'manager', job: 'manager', ceo: 'ceo', treat: 'staff',
  study: 'manager', pr: 'pr', probe: 'pr', expose: 'pr', gift: 'staff', rest: 'me', write: 'producer',
  fanmeet: 'fan', gym: 'coach', sns: 'fan', collab: 'friend',
};
export const SPEAKER_VARIANT = { 'stage.song': 'producer', 'stage.hit': 'producer' };
export const GREAT_CHANCE = 0.15;
export const GREAT_KEYS = ['pop', 'skill', 'visual', 'savvy', 'songQ', 'money', 'image'];

const ROWS = [
  ['npc.coach', 'ครูปาร์ค', 'Coach Park'],
  ['npc.stylist', 'สไตลิสต์มินจู', 'Stylist Minju'],
  ['npc.fan', 'แฟนคลับ', 'A fan'],
  ['npc.manager', 'ผู้จัดการโอ', 'Manager Oh'],
  ['npc.ceo', 'ประธานชเว', 'CEO Choi'],
  ['npc.staff', 'ทีมงาน', 'Crew member'],
  ['npc.pr', 'หัวหน้าทีม PR ฮง', 'PR chief Hong'],
  ['npc.producer', 'โปรดิวเซอร์เจ', 'Producer Jay'],
  ['ui.next', 'ต่อไป', 'Next'],
  ['ui.great', 'ผลลัพธ์ยอดเยี่ยม', 'Great result'],
  ['stat.hostAll', 'ความเป็นศัตรูทุกคน', 'Hostility of everyone'],
  ['note.lowHealth', 'ร่างกายของเธอใกล้ถึงขีดจำกัดแล้ว', 'Your body is close to its limit.'],
  ['note.highHeat', 'สายตาที่จับจ้องเธอมากขึ้นทุกวัน', 'More eyes are on you every day.'],
  ['note.deadline', 'เหลือเวลาไม่มากก่อนค่ายตัดสินรายชื่อเดบิวต์', 'Not much time is left before the agency decides the debut lineup.'],
  ['note.lowTrust', 'ผู้บริหารเริ่มไม่รับสายของเธอ', 'The executives have started ignoring your calls.'],
  ['note.lowPop', 'ชื่อของเธอเริ่มหายไปจากหน้าฟีด', 'Your name is starting to vanish from people\'s feeds.'],

  ['talk.train.n.0', 'นับแปดใหม่ ไหล่ซ้ายเธอตกทุกรอบ... เออ รอบนี้ดีขึ้น', 'From the eight count again. Your left shoulder drops every time... there, better.'],
  ['talk.train.n.1', 'วันนี้พอแค่นี้ ไปยืดขาก่อนกลับ อย่าให้ครูเห็นว่าข้าม', 'That is enough for today. Stretch before you leave, and do not let me catch you skipping it.'],
  ['talk.train.n.2', 'เดือนก่อนท่อนนี้เธอยังเต้นไม่จบเลยนะ ครูจำได้', 'Last month you could not even finish this part. I remember.'],
  ['talk.train.n.3', 'เสียงขึ้นจมูกอีกแล้ว ร้องจากท้อง เอาใหม่', 'You are singing through your nose again. From the stomach. Once more.'],
  ['talk.train.g.0', 'หยุดเพลง ทุกคนดูท่อนเมื่อกี้ของเธอ แบบนี้แหละที่ครูต้องการ', 'Stop the music. Everyone, watch what she just did. That is what I want.'],
  ['talk.style.n.0', 'สีนี้เข้ากับผิวเธอ อย่าไปตัดหน้าม้าเองอีกนะ', 'This color suits your skin. Do not cut your own bangs again.'],
  ['talk.style.n.1', 'นั่งนิ่ง ๆ อีกสิบนาที ขยับเดี๋ยวคิ้วเบี้ยว', 'Sit still for ten more minutes. Move and your brows come out crooked.'],
  ['talk.style.n.2', 'ชุดนี้พี่ยืมมาจากห้องเสื้อ ห้ามทำซอสหกใส่เด็ดขาด', 'I borrowed this outfit from a showroom. Do not spill sauce on it, ever.'],
  ['talk.style.g.0', 'พี่ทำผมให้ไอดอลมาสิบปี ลุคนี้ขอถ่ายเก็บลงพอร์ตหน่อย', 'I have styled idols for ten years. Let me take a photo of this one for my portfolio.'],
  ['talk.live.ok.0', 'หนูตัดคลิปเมื่อกี้ลงไปแล้ว ยอดดูขึ้นไม่หยุดเลยค่ะ', 'I clipped that part and posted it. The views will not stop climbing.'],
  ['talk.live.ok.1', 'เพื่อนหนูไม่เคยฟังเพลงไอดอลเลย ยังส่งคลิปพี่มาให้ดู', 'My friend never listens to idol music, and even she sent me your clip.'],
  ['talk.live.fail.0', 'วันนี้คนดูน้อย แต่หนูอยู่ตั้งแต่ต้นจนจบนะคะ', 'Not many people watched today, but I stayed from start to finish.'],
  ['talk.live.fail.1', 'เน็ตพี่กระตุกตลอดเลย ไว้ไลฟ์ใหม่นะคะ', 'Your stream kept freezing. Go live again another day.'],
  ['talk.stage.n.0', 'เวทีวันนี้ไม่มีพลาด ขึ้นรถได้ พรุ่งนี้คิวหกโมงเช้า', 'No mistakes on stage today. Get in the van. Call time is six tomorrow morning.'],
  ['talk.stage.n.1', 'คนดูร้องตามท่อนฮุกได้แล้วนะ ได้ยินไหม', 'The crowd sang the hook back to you. Did you hear that?'],
  ['talk.stage.n.2', 'เหงื่อท่วมขนาดนี้ เปลี่ยนเสื้อก่อน เดี๋ยวเป็นหวัด', 'You are soaked. Change your shirt first or you will catch a cold.'],
  ['talk.stage.g.0', 'ผู้กำกับรายการเดินมาขอเบอร์ผมเองเลย อยากให้วงเรากลับมาสัปดาห์หน้า', 'The show director came to ask for my number himself. He wants us back next week.'],
  ['talk.stage.song.0', 'ท่อนที่เธอฮัมตอนซ้อมน่ะ แวะมาที่สตูดิโอสิ ลองแต่งให้จบ', 'That bit you hummed in rehearsal. Come by the studio and try finishing it.'],
  ['talk.stage.hit.0', 'อันดับหนึ่งทุกชาร์ต เพลงนี้เธอแต่งเอง ไม่มีใครเอาไปจากเธอได้แล้ว', 'Number one on every chart. You wrote this song. Nobody can take that from you now.'],
  ['talk.job.n.0', 'ค่าตัวเข้าบัญชีสิ้นเดือน หักส่วนของค่ายแล้วนะ', 'The fee lands at the end of the month, after the agency takes its share.'],
  ['talk.job.n.1', 'ช่างภาพบอกว่าเธอโพสง่าย เขาจะเรียกใช้อีก', 'The photographer says you are easy to shoot. He will book you again.'],
  ['talk.job.g.0', 'รูปเธอได้ขึ้นปก เขาเพิ่มค่าตัวให้เองโดยที่ผมยังไม่ได้ขอ', 'You made the cover. They raised the fee before I even asked.'],
  ['talk.ceo.n.0', 'นั่งสิ ฉันอ่านรายงานของเธอทุกเดือน', 'Sit down. I read your report every month.'],
  ['talk.ceo.n.1', 'ฉันไม่ชอบเด็กที่มาหาเฉพาะตอนมีปัญหา เธอมาบ่อยก็ดีแล้ว', 'I dislike kids who come only when there is trouble. It is good that you come often.'],
  ['talk.ceo.n.2', 'ค่ายนี้ลงทุนกับคนที่อยู่ยาว จำไว้', 'This agency invests in people who stay. Remember that.'],
  ['talk.treat.n.0', 'ขอบคุณนะคะ ทีมไฟไม่ได้กินข้าวร้อน ๆ มาสามวันแล้ว', 'Thank you. The lighting crew has not had a hot meal in three days.'],
  ['talk.treat.n.1', 'ไม่ค่อยมีศิลปินคนไหนจำชื่อพวกเราได้หรอกค่ะ', 'Not many artists remember our names.'],
  ['talk.study.n.0', 'ดูรุ่นพี่ตอบนักข่าวสิ ไม่เคยตอบว่าใช่หรือไม่ใช่สักคำ', 'Watch how the seniors answer reporters. Never a plain yes or no.'],
  ['talk.study.n.1', 'สัญญาข้อเจ็ด อ่านให้เข้าใจก่อนเซ็นอะไรทุกครั้ง', 'Clause seven. Understand it before you sign anything, every time.'],
  ['talk.study.g.0', 'เธอถามคำถามเดียวกับที่ทนายค่ายถามเลย เริ่มเข้าใจวงการแล้วนี่', 'You asked the same question the agency lawyer did. You are starting to get this industry.'],
  ['talk.pr.n.0', 'สองฤดูนี้ ข่าวไหนมีชื่อเธอ ฉันจะเห็นก่อนบรรณาธิการ', 'For two seasons, any story with your name reaches me before it reaches an editor.'],
  ['talk.pr.n.1', 'ถ้ามีใครปล่อยอะไร โทรหาฉันก่อน อย่าเพิ่งโพสต์อะไรทั้งนั้น', 'If anyone leaks anything, call me first. Do not post a word.'],
  ['talk.probe.n.0', 'แคปหน้าจอไว้ครบแล้ว แต่แค่นี้ยังเอาผิดใครไม่ได้', 'The screenshots are all saved, but this is not enough to pin on anyone yet.'],
  ['talk.probe.n.1', 'มีคนเห็นว่าเธอถามเรื่องนี้ ระวังตัวหน่อย', 'People noticed you asking about this. Be careful.'],
  ['talk.expose.n.0', 'ส่งให้นักข่าวสามสำนักพร้อมกันแล้ว พรุ่งนี้เช้าทุกคนจะรู้', 'It went to three news desks at once. By morning everyone will know.'],
  ['talk.gift.n.0', 'ทุกคนในตึกได้กาแฟหมดเลยค่ะ มีคนถามว่าใครส่งมา', 'Everyone in the building got coffee. People are asking who sent it.'],
  ['talk.gift.n.1', 'การ์ดที่เขียนด้วยมือ คนเขาเก็บไว้กันนะคะ', 'People keep handwritten cards, you know.'],
  ['talk.rest.n.0', 'ไม่ได้นอนเกินหกชั่วโมงมากี่เดือนแล้วนะ', 'How many months since I slept more than six hours?'],
  ['talk.rest.n.1', 'วันนี้ไม่มีใครเรียกชื่อเลยทั้งวัน ก็ดีเหมือนกัน', 'Nobody called my name all day. That was nice, actually.'],
  ['talk.rest.n.2', 'โทรหาแม่ดีกว่า ไม่ได้คุยกันนานแล้ว', 'I should call Mom. It has been a while.'],
  ['talk.write.n.0', 'ท่อนฮุกดีขึ้น แต่เวิร์สสองยังเหมือนเพลงของคนอื่น แก้อีก', 'The hook is better, but verse two still sounds like someone else. Fix it again.'],
  ['talk.write.n.1', 'เก็บเดโม่นี้ไว้ อย่าเพิ่งเปิดให้ใครฟัง', 'Keep this demo to yourself. Do not play it for anyone yet.'],
  ['talk.write.g.0', 'เปิดอีกรอบ... ท่อนนี้ฉันอยากเป็นคนแต่งเอง', 'Play it again... I wish I had written that part.'],
  ['talk.fanmeet.n.0', 'หนูนั่งรถไฟมาสี่ชั่วโมง พี่จำชื่อหนูได้ด้วย', 'I took a four-hour train to get here, and you remembered my name.'],
  ['talk.fanmeet.n.1', 'ปีที่แล้วพี่บอกให้หนูสู้ หนูสอบติดแล้วนะคะ', 'Last year you told me to hang in there. I passed my exam.'],
  ['talk.fanmeet.g.0', 'แม่หนูมาด้วย ตอนนี้แม่เป็นแฟนคลับพี่มากกว่าหนูอีก', 'My mom came too. She is a bigger fan of yours than I am now.'],
  ['talk.gym.n.0', 'อีกสองเซ็ต ร่างกายแบบนี้ถึงจะยืนเวทีสองชั่วโมงไหว', 'Two more sets. This is the body that lasts two hours on stage.'],
  ['talk.gym.n.1', 'กินข้าวให้ครบมื้อ ไม่งั้นมาออกกำลังก็เปล่าประโยชน์', 'Eat every meal, or all this exercise is for nothing.'],
  ['talk.sns.n.0', 'รูปนี้หนูตั้งเป็นหน้าจอแล้วค่ะ', 'I already set this photo as my wallpaper.'],
  ['talk.sns.n.1', 'พี่โพสต์ตอนตีสองอีกแล้ว นอนบ้างนะคะ', 'You posted at 2 a.m. again. Please get some sleep.'],
  ['talk.sns.g.0', 'รูปพี่ติดเทรนด์อันดับสามแล้วค่ะ!', 'Your photo is trending at number three!'],
  ['talk.collab.n.0', 'เต้นผิดตรงเดิมอีกแล้วนะ ถ่ายใหม่', 'You messed up the same spot again. One more take.'],
  ['talk.collab.n.1', 'คลิปเรามีคนดูเยอะกว่าคลิปเดี่ยวของฉันอีก', 'Our clip got more views than my solo one.'],
  ['talk.blocked.n.0', 'มีคนพยายามปล่อยข่าวของเธอ ฉันโทรไปดับเรียบร้อยแล้ว', 'Someone tried to plant a story about you. I made a call and it is dead.'],
  ['talk.friendhelp.n.0', 'ฉันพูดถึงเธอในไลฟ์ไปนิดนึง แฟนฉันไปตามเธอกันเพียบเลย', 'I mentioned you on my stream. A lot of my fans went and followed you.'],
  ['talk.taunt.queen.0', 'ในตึกนี้ ทุกเรื่องมาถึงหูฉันก่อน จำไว้', 'In this building, everything reaches me first. Remember that.'],
  ['talk.taunt.queen.1', 'อย่าคิดมากนะ วงการก็เป็นแบบนี้', 'Do not take it to heart. This is how the industry works.'],
  ['talk.taunt.ace.0', 'ท่อนนั้นฉันร้องได้ดีกว่า เธอก็รู้', 'I sing that part better. You know it.'],
  ['talk.taunt.ace.1', 'ไม่ใช่เรื่องส่วนตัว ฉันแค่อยากชนะ', 'Nothing personal. I just want to win.'],
  ['talk.taunt.friend.0', 'ฉันก็ต้องเอาตัวรอดเหมือนกัน', 'I have to look out for myself too.'],
  ['talk.taunt.friend.1', 'เธอไม่เคยถามเลยว่าฉันเป็นยังไงบ้าง', 'You never once asked how I was doing.'],
  ['talk.taunt.reporter.0', 'ผมแค่เขียนในสิ่งที่คนอยากอ่านครับ', 'I only write what people want to read.'],
  ['talk.taunt.reporter.1', 'ผมมีรูปอีกชุดนะครับ ถ้าสนใจก็คุยกันได้', 'I have another set of photos. We can talk, if you are interested.'],
  ['talk.taunt.junior.0', 'รุ่นพี่สอนเองนี่คะ ว่าโอกาสมาต้องรีบคว้า', 'You taught me yourself. When a chance comes, grab it.'],
  ['talk.taunt.junior.1', 'ขอโทษนะคะ ผู้บริหารให้หนูแทนคิวนั้น', 'Sorry. The executives gave me that slot instead.'],
];

export const TALK_TEXT = { th: {}, en: {} };
const COUNT = {};
for (const [k, th, en] of ROWS) {
  TALK_TEXT.th[k] = th; TALK_TEXT.en[k] = en;
  const m = k.match(/^(talk\..+)\.\d+$/);
  if (m) COUNT[m[1]] = (COUNT[m[1]] || 0) + 1;
}
// Picks a line key under "talk.<group>.<variant>", falling back to the normal variant.
export function pickLine(group, variant, rng) {
  let base = `talk.${group}.${variant}`;
  if (!COUNT[base]) base = `talk.${group}.n`;
  return `${base}.${Math.floor(rng() * COUNT[base])}`;
}
export const hasVariant = (group, variant) => !!COUNT[`talk.${group}.${variant}`];
