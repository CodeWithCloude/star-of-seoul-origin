// Night scenes: night<day> plays after the evening outing, then the day ends.
export default {
  night1: [
    { bg: 'dorm', bgm: 'calm', look: { me: 'home' } },
    ['jiwoo', 'วันแรกเป็นไงบ้าง? ฉันต้มรามยอนเผื่อด้วยนะ', 'How was your first day? I made ramyeon for you too.', { look: 'home-smile' }],
    { choice: [
      ['กินด้วยกัน แล้วเล่าเรื่องวันนี้', 'Eat together and talk about the day', { goto: 'a', fx: { jiwoo: 1, energy: 5 } }],
      ['“ขอบใจนะ แต่ขอทวนท่าเต้นก่อน”', '“Thanks, but I want to go over the steps first.”', { goto: 'b', fx: { dance: 1, energy: -5 } }],
    ] },
    { label: 'a' },
    ['jiwoo', 'อร่อยใช่ไหมล่ะ! สูตรลับคือใส่ชีสสองแผ่น', 'Good, right? The secret is two slices of cheese.', { look: 'home-laugh' }],
    { end: 'day' },
    { label: 'b' },
    ['jiwoo', 'จริงจังจัง… งั้นฉันเก็บไว้ให้นะ เส้นอืดไม่รับผิดชอบ', 'So serious… I\'ll save it for you. Not my fault if the noodles go soft.', { look: 'home-surprised' }],
    { end: 'day' },
  ],

  night2: [
    { bg: 'dorm', bgm: 'calm', look: { me: 'home-worried' } },
    ['', 'โทรศัพท์สั่น ข้อความจากที่บ้าน: “เป็นยังไงบ้าง เหนื่อยก็กลับมาได้นะ”', 'My phone buzzes. A message from home: “How are you? If it gets too hard, you can come back.”'],
    { choice: [
      ['ตอบสั้น ๆ ว่า “สบายดี ยังไหว”', 'Reply briefly: “I\'m fine. I can do this.”', { fx: { charm: 1 } }],
      ['โทรกลับไปคุยยาว ๆ', 'Call back and talk for a long time', { fx: { energy: 10 } }],
    ] },
    ['', 'วางโทรศัพท์แล้ว ห้องเงียบลง แต่ใจไม่เงียบเท่าเดิม', 'I put the phone down. The room goes quiet, but my chest is not as quiet as before.', { look: 'home-smile' }],
    ['jiwoo', 'พรุ่งนี้วันที่ 3 แล้วนะ ถนนดนตรีเปิดพอดี เผื่อเธออยากลองร้องต่อหน้าคนจริง ๆ', 'Tomorrow is day 3. The busking street opens, in case you want to try singing for real people.', { look: 'home-determined' }],
    { end: 'day' },
  ],

  night3: [
    { bg: 'dorm', bgm: 'calm', look: { me: 'home' } },
    ['jiwoo', 'อยากกินต๊อกบกกีร้านปากซอยจัง… แต่เงินเดือนนี้หมดแล้ว', 'I really want tteokbokki from the stall on the corner… but I\'m out of money this month.', { look: 'home-tired' }],
    { choice: [
      ['“ไปสิ ฉันเลี้ยงเอง”', '“Let\'s go. My treat.”', { goto: 'a', fx: { jiwoo: 2, money: -5000, energy: 5 }, cost: 5000 }],
      ['แบ่งขนมที่มีอยู่กินด้วยกัน', 'Share the snacks you have', { goto: 'b', fx: { jiwoo: 1 } }],
      ['“ไปซ้อมกันเถอะ จะได้ลืมหิว”', '“Let\'s practise. You\'ll forget you\'re hungry.”', { goto: 'c', fx: { dance: 1, energy: -5 } }],
    ] },
    { label: 'a' },
    ['jiwoo', 'จริงเหรอ! เดบิวต์เมื่อไหร่ฉันจะเลี้ยงคืนสิบเท่า!', 'Really?! When we debut I\'ll pay you back ten times over!', { look: 'home-surprised' }],
    { end: 'day' },
    { label: 'b' },
    ['jiwoo', 'ขนมถุงเดียวแบ่งสองคน อร่อยกว่ากินคนเดียวอีก', 'One bag of snacks for two. Tastes better than eating alone.', { look: 'home-smile' }],
    { end: 'day' },
    { label: 'c' },
    ['jiwoo', '…เธอนี่ใจร้ายแบบมีประโยชน์จริง ๆ', '…You\'re cruel in a genuinely useful way.', { look: 'home-tired' }],
    { end: 'day' },
  ],

  night4: [
    { bg: 'corridor', bgm: 'tense', look: { me: 'home-worried', yuna: 'winter' } },
    ['', 'คืนก่อนวันประเมิน ฉันเจอยูนาที่ทางเดินหน้าห้อง', 'The night before the evaluation, I run into Yuna in the hallway.'],
    ['yuna', 'พรุ่งนี้แล้วสินะ', 'Tomorrow, then.'],
    ['yuna', '…เธอทำให้ฉันต้องซ้อมหนักขึ้น อย่าทำพังล่ะ', '…You made me train harder. Don\'t mess it up.', { if: g => g.bond.yuna >= 3 }],
    ['yuna', 'อย่าคิดว่าห้าวันจะสู้ห้าปีได้', 'Don\'t think five days can beat five years.', { if: g => g.bond.yuna < 3 }],
    { choice: [
      ['“เจอกันบนเวที”', '“See you on stage.”', { fx: { yuna: 1 } }],
      ['“ฉันจะทำให้ดีที่สุดของฉัน”', '“I\'ll give it my best.”', { fx: { charm: 1 } }],
    ] },
    ['jiwoo', 'นอนเถอะ {name} พรุ่งนี้เราต้องส่องแสง', 'Go to sleep, {name}. Tomorrow we have to shine.', { look: 'home-determined' }],
    { end: 'day' },
  ],
};
