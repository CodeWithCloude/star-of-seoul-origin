# แผนที่โค้ด

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` · `css/style.css` · `css/games.css` · `css/career.css` · `css/theme.css` (หน้าตารวม โหลดท้ายสุด) | หน้าเดียว · หน้าตาเกม · หน้าตามินิเกม · หน้าตาช่วงอาชีพ |
| `src/main.js` | หน้าจอ แรก/ตั้งชื่อ/ผลบทที่ 1/ฉากจบ/สมุดฉากจบ ปุ่มมุมขวาบน (ภาษา เพลง หน้าแรก) สลับหน้าจอ |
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
| `src/art.js` | เลือกไฟล์ภาพหรือภาพวาดชั่วคราว และวาดแผนที่เมือง (`mapHtml(day)` เลือกภาพกลางวัน/กลางคืน) ([art.md](art.md)) |
| `src/i18n.js` · `src/lang/ui.js` | ข้อความ `t(key, params)` · `num` `won` `signed` · ข้อความหน้าจอ |
| `src/lang/career.js` · `career-story.js` | ข้อความช่วงอาชีพ: หน้าจอ ขั้น ค่า กิจกรรม คู่แข่ง · เหตุการณ์พื้นฐานและฉากจบ 26 |
| `src/career/engine.js` | กติกาช่วงอาชีพ: `newGame doAction endTurn chooseEvent dismiss` เขียนคิวการ์ดลง `s.pending` ไม่แตะหน้าจอ |
| `src/career/data/core.js` · `actions.js` · `events.js` · `talk.js` · `packs/*.js` | ขั้น คู่แข่ง · กิจกรรม 18 · เหตุการณ์และรายชื่อฉากจบ · บทพูดบนการ์ด · ชุดเหตุการณ์ 4 ชุด ชุดละ 17 (ไทยอังกฤษคู่กัน) |
| `src/career/data/packs/under.js` · `bonds.js` · `shady.js` | เหตุการณ์ที่ ORIGIN แต่งเพิ่ม: เส้นเรื่องด้านมืดของวงการ · เส้นเรื่องในวงและเพื่อนบทที่ 1 · เรื่องเดี่ยว ([story.md](story.md)) |
| `src/career/scene.js` · `data/scenes/index.js` · `data/scenes/<pack>.js` | ตัวเล่นฉากคุยของเหตุการณ์ (สไปรต์ บทพูด ทางเลือกกลางบท แล้วส่งต่อ `chooseEvent`) · ตารางผู้พูดและตัวแปลงบทเป็นคีย์ `cs.*` · บทฉากคุย ไฟล์ละ pack: `core trainee rookie fame people under bonds shady` (`systems/talk-scenes.md`) |
| `src/career/start.js` · `spots.js` | ค่าตั้งต้นจากบทที่ 1 · กิจกรรมของแต่ละจุดบนแผนที่และมินิเกมโบนัส |
| `src/career/screen.js` · `cards.js` · `panel.js` | แผนที่ช่วงอาชีพ (รวมหน้าเลือกเพลง) · การ์ดเต็มจอตามคิว · แผ่นสถานะ |
| `src/career/songs.js` · `src/lang/music.js` | แนวเพลง รายการเพลง ตารางกระแสและตัวคูณ · ข้อความแนวเพลง ชื่อเพลง กระแส ([music.md](music.md)) |
| `src/store.js` | เซฟในเบราว์เซอร์: `sos-origin.prefs` `save` `book` `reader` `seen` `pics` `slot<n>` |
| `src/reader.js` · `src/icons.js` | ระบบอ่านที่ใช้ร่วม (ความเร็ว ทยอยขึ้น อ่านแล้ว ข้าม อัตโนมัติ ย้อนดูบท) · `icon(ชื่อ)` คืนรูปไอคอน รายละเอียดใน [ui.md](ui.md) |
| `tools/check-i18n.mjs` | ตรวจสองภาษา คีย์ที่โค้ดและข้อมูลใช้ ผู้พูด ป้ายกระโดด เพลง ไฟล์ภาพ/เพลงมีจริง รวมข้อความและภาพของกิจกรรม เหตุการณ์ ฉากจบ คู่แข่งทุกตัว |
| `tools/check-emoji.mjs` · `tools/art/icons.py` | ตรวจว่าไม่มีอิโมจิและไอคอนที่เรียกมีไฟล์ครบ · ตัดแผ่นไอคอนเป็น `assets/img/ui/ic-*.webp` |
| `tools/sim-career.mjs` | จำลองเล่นช่วงอาชีพหลายพันรอบ นับฉากจบและเหตุการณ์ที่เจอ |
| `tools/art/prompts.mjs` · `career-jobs.mjs` · `gen.mjs` · `sheet.py` · `pack.py` · `cut.py` | พรอมป์ภาพ · งานภาพช่วงอาชีพ · สั่ง Gemini · แผ่นรวมภาพไว้ตรวจ · ย่อและแปลงเป็น `assets/img/` · ตัดพื้นหลัง ([art.md](art.md)) |
| `tools/audio/beats.py` | หาจังหวะเพลงแล้วเขียน `charts.js` |
| `tools/audio/songs.mjs` · `gen-song.mjs` · `pack.py` | พรอมป์เพลง · สั่ง Gemini แต่งและดาวน์โหลดลง `assets/raw/music/` · แปลงเป็น m4a ([audio.md](audio.md)) |

- state: `{ v, name, day, slot, stats, energy, money, bond, flags, visits, last, ch1, career, ending, screen, at }` · `screen` = `vn` `map` `ch1end` `career` `ending` · `career` คือ state ของช่วงอาชีพ (`turn ap rank stats money rivals flags seen log pending`) · `at = { scene, i, bg, spr, bgm, look }` คือตำแหน่งในฉาก เซฟทุกครั้งที่หยุดรอผู้เล่น
- คีย์ข้อความเรื่องสร้างจากรหัสฉากกับลำดับแถว (`s.<ฉาก>.<n>`) การแทรกแถวกลางฉากทำให้เซฟที่ค้างกลางฉากนั้นเลื่อนตำแหน่ง
- เพิ่มสถานที่: แถวใน `places.js` + `pl.<id>.name/desc` ใน `ui.js` + ฉากใน `story/places.js`
- เพิ่มเหตุการณ์ช่วงอาชีพ: แถวในไฟล์ `packs/` + ภาพ `assets/img/ev-<id>.webp` (ตัด `_` ออกจากชื่อ) · เพิ่มกิจกรรม: `actions.js` + `spots.js` + `act.<id>.name/hint` + บทพูดใน `talk.js`
- เพิ่มมินิเกม: ไฟล์ใน `src/games/` ส่งออก `play(area, cfg, finish(pct))` กับ `grade(pct)` แล้วลงทะเบียนใน `shell.js` + ข้อความ `g.<id>.title/how` + `map.game.<id>`
- ทดสอบ: ในคอนโซล `SOS.auto = true` ให้มินิเกมเล่นเอง · `SOS.g` คือ state
- เซฟรุ่น `v: 1`
