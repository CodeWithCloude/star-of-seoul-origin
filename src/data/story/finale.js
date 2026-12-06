// Day 5: evaluation morning and the evaluation stage with three outcomes.
import { evalResult } from '../../state.js';
const is = id => g => evalResult(g) === id;

export default {
  evalMorning: [
    { bg: 'dormDay', bgm: 'tense', look: { me: 'home', jiwoo: 'home-determined' } },
    ['', 'วันที่ห้า วันประเมิน', 'Day five. Evaluation day.', { look: 'home-worried' }],
    ['jiwoo', 'วันนี้ทุกที่ปิดสำหรับเราหมด มีที่เดียวที่ต้องไป — ลูเมนฮอลล์', 'Everything is closed to us today. There\'s only one place to go: Lumen Hall.'],
    { end: 'map' },
  ],

  finale: [
    { bg: 'hall', bgm: 'tense' },
    ['baek', 'การประเมินประจำเดือน เริ่มได้', 'The monthly evaluation. Begin.'],
    ['kang', 'คนต่อไป {name}', 'Next: {name}.'],
    ['', 'แสงไฟร้อนกว่าที่คิด หัวใจเต้นดังกว่าดนตรี', 'The lights are hotter than I imagined. My heart is louder than the music.'],
    { choice: [
      ['นึกถึงคนที่อยู่ข้าง ๆ มาตลอดห้าวัน', 'Think of the people who stood by you these five days', { goto: 'a', fx: { charm: 1 } }],
      ['สบตายูนา แล้วยิ้ม', 'Meet Yuna\'s eyes, and smile', { goto: 'b', fx: { dance: 1 } }],
      ['หลับตา นับจังหวะในหัว', 'Close your eyes and count the beat', { goto: 'c', fx: { vocal: 1 } }],
    ] },
    { label: 'a' },
    ['', 'จีอูชูกำปั้นให้จากข้างเวที ฉันหายใจได้ลึกขึ้น', 'Jiwoo raises a fist from the wings. I can breathe deeper.', { if: g => g.bond.jiwoo >= 3 }],
    { fx: { charm: 2 }, if: g => g.bond.jiwoo >= 3 },
    { goto: 'play' },
    { label: 'b' },
    ['', 'ยูนาเลิกคิ้วนิดหนึ่ง แล้วพยักหน้ากลับมา', 'Yuna raises an eyebrow, then nods back.', { if: g => g.bond.yuna >= 3 }],
    { fx: { dance: 2 }, if: g => g.bond.yuna >= 3 },
    { goto: 'play' },
    { label: 'c' },
    ['', 'หนึ่ง สอง สาม สี่ โลกเหลือแค่จังหวะ', 'One, two, three, four. The world is nothing but the beat.'],
    { label: 'play' },
    { game: 'rhythm', song: 'origin', secs: 177, diff: 'hard', gain: {} },
    ['', 'เพลงจบ ห้องเงียบ ฉันได้ยินแค่เสียงหายใจของตัวเอง', 'The song ends. The room is silent. All I can hear is my own breathing.'],
    { goto: 'center', if: is('center') },
    { goto: 'member', if: is('member') },

    ['baek', 'ยังไม่ถึง รอบนี้เธอไม่ผ่าน', 'Not enough. You do not pass this time.'],
    ['kang', 'แต่ฉันเห็นคนที่ไม่หนี เดือนหน้ามาใหม่', 'But I saw someone who didn\'t run. Come back next month.'],
    ['', 'ฉันก้มหัว กำหมัดแน่น นี่ไม่ใช่จุดจบ มันคือจุดเริ่มต้น', 'I bow my head and clench my fists. This is not the end. It is the origin.', { look: 'winter-determined' }],
    { end: 'ending' },

    { label: 'member' },
    ['baek', 'ยังดิบ แต่มีแสง เธอผ่าน เข้าทีม ORIGIN', 'Still raw. But there is light in you. You pass. Welcome to ORIGIN.'],
    ['jiwoo', 'เราผ่านทั้งคู่เลย! ฉันบอกแล้วไง!', 'We both passed! I told you!', { if: g => g.bond.jiwoo >= 3, look: 'winter-laugh' }],
    ['', 'จีอูยิ้มให้จากอีกฝั่งห้อง ทั้งน้ำตา', 'Jiwoo smiles at me from across the room, through tears.', { if: g => g.bond.jiwoo < 3 }],
    { end: 'ending' },

    { label: 'center' },
    ['baek', '{name}… ห้าวัน เธอทำให้ทั้งห้องเงียบได้ในห้าวัน', '{name}… Five days. You silenced this whole room in five days.'],
    ['baek', 'โปรเจกต์ ORIGIN ต้องการเซ็นเตอร์ ฉันเพิ่งเจอ', 'Project ORIGIN needs a center. I just found one.'],
    ['yuna', '…ครั้งหน้าตำแหน่งนั้นเป็นของฉัน เตรียมตัวไว้', '…Next time that spot is mine. Be ready.', { if: g => g.bond.yuna >= 3, look: 'neutral' }],
    ['', 'ยูนาเดินผ่านไปโดยไม่พูดอะไร แต่มือกำแน่น', 'Yuna walks past without a word, her hands clenched tight.', { if: g => g.bond.yuna < 3 }],
    { end: 'ending' },
  ],
};
