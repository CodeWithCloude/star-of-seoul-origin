# แผนที่โค้ด

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` · `css/style.css` · `css/games.css` | หน้าเดียว · หน้าตาเกม · หน้าตามินิเกม |
| `src/main.js` | หน้าจอ แรก/ตั้งชื่อ/ฉากจบ/สมุดฉากจบ ปุ่มมุมขวาบน (ภาษา เพลง หน้าแรก) สลับหน้าจอ |
| `src/vn.js` | หน้าจอเรื่อง: เดินฉากจาก `g.at` แสดงบทพูด ตัวเลือก เรียกมินิเกม จบช่วง/จบวัน |
| `src/map.js` | แผนที่เมือง: จุดเปิด/ปิด การ์ดรายละเอียด แถบสถานะ `hudHtml` |
| `src/state.js` | กติกา: `newGame` `applyFx` `placeState` `evalScore` `evalResult` ค่าคงที่ ไม่แตะหน้าจอ |
| `src/data/story/index.js` | ประกอบฉากและคีย์ข้อความจากไฟล์เรื่อง (รูปแบบแถวอธิบายในหัวไฟล์) |
| `src/data/story/prologue.js` · `places.js` · `nights.js` · `finale.js` | เนื้อเรื่อง ไทยกับอังกฤษอยู่คู่กันในแถวเดียว |
| `src/data/places.js` · `cast.js` · `art.js` | จุดบนแผนที่ · สีตัวละครและไอคอนฉากหลัง · รายการไฟล์ภาพที่มีแล้ว |
| `src/data/music.js` · `charts.js` | ไฟล์เพลงประกอบตามอารมณ์ · ตารางโน้ตเพลงกด (สร้างโดย `tools/audio/beats.py` ห้ามแก้มือ) |
| `src/games/shell.js` | กรอบมินิเกม: การ์ดเริ่ม → เล่น → การ์ดผล |
| `src/games/rhythm.js` · `pitch.js` · `memory.js` | เพลงกด · คุมเสียง · จำออเดอร์ (แต่ละไฟล์ส่งออก `play` และ `grade`) |
| `src/audio.js` | เสียง: เพลงประกอบตามอารมณ์ เพลงของเกมกด เสียงเอฟเฟกต์ ([audio.md](audio.md)) |
| `src/art.js` | เลือกไฟล์ภาพหรือภาพวาดชั่วคราว และวาดแผนที่เมือง ([art.md](art.md)) |
| `src/i18n.js` · `src/lang/ui.js` | ข้อความ `t(key, params)` · `num` `won` `signed` · ข้อความหน้าจอ |
| `src/store.js` | เซฟในเบราว์เซอร์: `sos-origin.prefs` `sos-origin.save` `sos-origin.endings` |
| `tools/check-i18n.mjs` | ตรวจสองภาษา คีย์ที่โค้ดและข้อมูลใช้ ผู้พูด ป้ายกระโดด เพลง และไฟล์ภาพ/เพลงที่ลงรายการไว้มีจริง |
| `tools/art/prompts.mjs` · `gen.mjs` · `pack.py` · `cut.py` | พรอมป์ภาพ · สั่ง Gemini · ย่อและแปลงเป็น `assets/img/` · ตัดพื้นหลัง ([art.md](art.md)) |
| `tools/audio/beats.py` | หาจังหวะเพลงแล้วเขียน `charts.js` |

- state: `{ v, name, day, slot, stats, energy, money, bond, flags, visits, last, ending, screen, at }` · `at = { scene, i, bg, spr, bgm, look }` คือตำแหน่งในฉาก เซฟทุกครั้งที่หยุดรอผู้เล่น
- คีย์ข้อความเรื่องสร้างจากรหัสฉากกับลำดับแถว (`s.<ฉาก>.<n>`) การแทรกแถวกลางฉากทำให้เซฟที่ค้างกลางฉากนั้นเลื่อนตำแหน่ง
- เพิ่มสถานที่: แถวใน `places.js` + `pl.<id>.name/desc` ใน `ui.js` + ฉากใน `story/places.js`
- เพิ่มมินิเกม: ไฟล์ใน `src/games/` ส่งออก `play(area, cfg, finish(pct))` กับ `grade(pct)` แล้วลงทะเบียนใน `shell.js` + ข้อความ `g.<id>.title/how` + `map.game.<id>`
- ทดสอบ: ในคอนโซล `SOS.auto = true` ให้มินิเกมเล่นเอง · `SOS.g` คือ state
- เซฟรุ่น `v: 1`
