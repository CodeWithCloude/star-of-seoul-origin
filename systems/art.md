# ภาพ

ไฟล์ที่เกมใช้อยู่ใน `assets/img/` (.webp ทั้งหมด) และต้องมีชื่อใน `src/data/art.js` ภาพที่ไม่อยู่ในรายการจะแสดงภาพวาดชั่วคราวจาก `src/art.js`

**ที่มา**
| ไฟล์ | ที่มา |
|---|---|
| `bg-*.webp` 13 ภาพ | `bg-agency` สร้างใหม่ด้วย Gemini (งาน `bg-agency` ใน `prompts.mjs` ภาพเดิมมีปฏิทินที่มีตัวหนังสือ) · ที่เหลือคัดลอกจาก `star-of-seoul-the-next-generation/assets/game/bg/` (ตารางล่าง) `bg-yunaDance` มาจาก `cg/cg_yuri_turn_mirror` |
| `ch-jiwoo` `ch-yuna` `ch-kang` `ch-oh` `ch-baek` `ch-doha` `ch-me` และแบบย่อย `ch-<id>-<look>` 22 ภาพ | คัดลอกจาก `…/assets/game/chr/` ตัดพื้นหลังมาแล้ว |
| `ch1-center` `ch1-member` `ch1-trainee` (ภาพผลบทที่ 1) | คัดลอกจาก `…/assets/game/cg/`: `cg_alone_stage` `cg_stage5_perform` `cg_audition_last_bow` |
| `map.webp` `map-day.webp` `title.webp` `ch-boss.webp` | สร้างใหม่ด้วย Gemini (`tools/art/`) `ch-boss` ตัดพื้นหลังด้วย `tools/art/cut.py` |
| `ch-gu[-smile|-cold]` `ch-nari[-smile|-hurt]` `ch-danbi[-cold]` `ch-sol[-worried|-smile]` 11 ภาพ | สไปรต์ยืนของฉากคุยช่วงอาชีพ สร้างด้วย Gemini (งาน `SPRITES` ใน `tools/art/prompts.mjs`: ตัวปกติก่อน แล้วส่งตัวปกติเป็นภาพอ้างอิงให้วาดสีหน้าอื่น) ตัดพื้นด้วย `cut.py` |

| ในเกมนี้ | ไฟล์ต้นทาง |
|---|---|
| `bg-station` · `studio` · `studioNight` | `bg_station_plaza_night_spring` · `bg_practice_b2_day` · `bg_practice_b2_night` |
| `bg-vocal` · `store` · `river` · `street` | `bg_vocal_room_day` · `bg_conv_store_night_spring` · `bg_han_river_night_summer` · `bg_hongdae_street_evening_spring` |
| `bg-dorm` · `dormDay` · `corridor` · `hall` | `bg_dorm_bedroom_night_spring` · `bg_dorm_bedroom_day_spring` · `bg_hall_corridor_night` · `bg_concert_hall_night` |
| `ch-jiwoo` · `yuna` · `kang` | `chr_somi_practice_neutral` · `chr_yuri_practice_annoyed` · `chr_coach_ryu_neutral` |
| `ch-oh` · `baek` · `doha` · `me` | `chr_coach_im_neutral` · `chr_manager_song_neutral` · `chr_jiwoo_winter_neutral` · `chr_me_practice_neutral` |
| `ch-jiwoo-home[-อารมณ์]` · `ch-jiwoo-winter[-อารมณ์]` | `chr_somi_home_*` · `chr_somi_winter_*` |
| `ch-yuna-neutral` · `ch-yuna-winter` | `chr_yuri_practice_neutral` · `chr_yuri_winter_neutral` |
| `ch-me-home[-อารมณ์]` · `ch-me-winter[-อารมณ์]` | `chr_me_home_*` · `chr_me_winter_*` |

จากเกมนั้นเอามาเฉพาะไฟล์ภาพและเพลง ไม่เอากติกา เนื้อเรื่อง หรือโค้ด

**การแสดงตัวละคร** รหัสในรายการ `cut` = พื้นใส ยืนเต็มตัว · รหัสในรายการ `ch` = ยังมีพื้นหลัง แสดงเป็นการ์ดมีกรอบ · สีหน้าและชุดเปลี่ยนด้วย `look` ในแถวเรื่อง (ไฟล์ `ch-<id>-<look>.webp`) · ตัวเอกแสดงเป็นรูปวงกลมในกล่องบทพูดตอนพูดและตอนบรรยาย

**ตัดพื้นหลัง** `python tools/art/cut.py <id>` ลบพื้นสีเรียบที่ต่อกับขอบภาพของต้นฉบับใน `assets/raw/` แล้วเขียน .webp พื้นใส ดูผลที่ `assets/raw/_cut-preview.jpg` ก่อนใช้

**สร้างภาพใหม่** เพิ่มงานใน `tools/art/prompts.mjs` → `node tools/art/gen.mjs all` (ต้องเปิด Gemini Bridge.exe โหมดอัตโนมัติ แชตใหม่ต่อภาพ ทำทีละงาน) → ต้นฉบับลง `assets/raw/` (ไม่เข้า git) → ตรวจด้วยตาว่าไม่มีตัวหนังสือ แบรนด์ หรือศิลปินจริง → `python tools/art/pack.py` ย่อและแปลงเป็น .webp → เพิ่มชื่อใน `art.js` โค้ดทำได้แค่ย่อ ครอบ แปลงไฟล์

**แผนที่เมือง** `map.webp` (กลางคืน) และ `map-day.webp` (กลางวัน สร้างโดยแนบ `map` เป็นต้นแบบ ตึกอยู่ตำแหน่งเดิม ใช้ช่วงบ่ายของบทที่ 1 ผ่าน `mapHtml(day)`) 16:9 จุดกดวางทับด้วยตำแหน่งร้อยละ `x, y` ใน `src/data/places.js` ถ้าเปลี่ยนภาพต้องปรับตำแหน่งใหม่

**ไอคอน UI** 80 ชิ้นใน `assets/img/ui/` วิธีสร้างและกติกาอยู่ใน [ui.md](ui.md)

## ภาพช่วงอาชีพ
รายละเอียดอยู่ใน [art-career.md](art-career.md): 162 ภาพสร้างใหม่ด้วย Gemini ในแนวเดียวกับบทที่ 1 (เหตุการณ์ 85 ฉากจบ 26 คู่แข่ง 5 ตัวประกอบ 8 ภาพเปิด 1)
