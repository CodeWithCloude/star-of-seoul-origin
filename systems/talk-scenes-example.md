# ตัวอย่างฉากคุยหนึ่งเหตุการณ์

รูปแบบและวิธีแปลง: `systems/talk-scenes.md` · ข้อความยาวถูกย่อด้วย … ฉบับเต็มอยู่ในไฟล์ฉาก

**ตัวอย่างเต็ม** `chart2a` ใน `scenes/under.js` (ทางเลือกของ pack: 0 จ่ายต่อ · 1 เลิกจ่าย ไม่มีข้อไหนวัดค่า)
```js
chart2a: [
  ['', 'ตีหนึ่งหลังเลิกซ้อม โทรศัพท์สั่น…', 'One in the morning, after practice. My phone buzzes…'],
  ['gu', 'ยินดีด้วยครับ สัปดาห์นี้กราฟของคุณสวยที่สุดในค่าย', 'Congratulations. Yours is the prettiest graph…', { look: 'smile' }],
  ['me', 'คุณโทรมาเพื่อแสดงความยินดีเหรอคะ', 'Did you call to congratulate me?'],
  ['gu', 'โทรมาเตือนครับ ยอดที่ซื้อไว้ต้องมีคนดูแล…', 'I called to warn you. Bought numbers need looking after…'],
  { ask: [
    ['"ตอนขายคุณไม่ได้บอกเรื่องนี้"', '"You did not mention that when you sold it."', { goto: 'told' }],
    ['"ค่าดูแลเท่าไรคะ"', '"How much is the upkeep?"', { goto: 'price' }],
  ] },
  { label: 'told' },
  ['gu', 'คุณก็ไม่ได้ถามนี่ครับ', 'You did not ask.', { look: 'smile' }],
  { label: 'price' },                      // ทาง told ไหลต่อมาที่นี่เอง ทาง price ข้ามบรรทัดบนมา
  ['gu', 'รายเดือนครับ และเดือนนี้ราคาเป็นสองเท่า…', 'Monthly. And this month it is double…', { look: 'cold' }],
  { pick: true },
  { label: 'r0' },
  ['gu', 'ฉลาดครับ เดือนหน้าผมจะโทรมาวันเดียวกัน', 'Clever. I shall call on the same day next month.', { look: 'smile' }],
  ['', 'กราฟของฉันเป็นเส้นตรงสวยงามเกินจริง…', 'My graph is a line too clean to be real…'],
  { end: true },
  { label: 'r1' },
  ['me', 'ไม่จ่ายแล้วค่ะ อย่าโทรมาอีก', 'I am done paying. Do not call again.'],
  ['', 'ยอดร่วงในคืนเดียว…', 'The numbers fall in a single night…'],
  { end: true },
],
```
