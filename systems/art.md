# ภาพ

ไฟล์ที่เกมใช้อยู่ใน `assets/img/` (.webp ทั้งหมด) และต้องมีชื่อใน `src/data/art.js` ภาพที่ไม่อยู่ในรายการจะแสดงภาพวาดชั่วคราวจาก `src/art.js`

**ที่มา**
| ไฟล์ | ที่มา |
|---|---|
| `bg-*.webp` 12 ภาพ | คัดลอกจาก `star-of-seoul-the-next-generation/assets/game/bg/` (ตารางล่าง) |
| `ch-jiwoo` `ch-yuna` `ch-kang` `ch-oh` `ch-baek` `ch-doha` | คัดลอกจาก `…/assets/game/chr/` ตัดพื้นหลังมาแล้ว |
| `map.webp` `title.webp` `ch-boss.webp` | สร้างใหม่ด้วย Gemini (`tools/art/`) `ch-boss` ยังไม่ตัดพื้นหลัง |

| ในเกมนี้ | ไฟล์ต้นทาง |
|---|---|
| `bg-station` · `agency` · `studio` · `studioNight` | `bg_station_plaza_night_spring` · `bg_office_evening` · `bg_practice_b2_day` · `bg_practice_b2_night` |
| `bg-vocal` · `store` · `river` · `street` | `bg_vocal_room_day` · `bg_conv_store_night_spring` · `bg_han_river_night_summer` · `bg_hongdae_street_evening_spring` |
| `bg-dorm` · `dormDay` · `corridor` · `hall` | `bg_dorm_bedroom_night_spring` · `bg_dorm_bedroom_day_spring` · `bg_hall_corridor_night` · `bg_concert_hall_night` |
| `ch-jiwoo` · `yuna` · `kang` | `chr_somi_practice_neutral` · `chr_yuri_practice_annoyed` · `chr_coach_ryu_neutral` |
| `ch-oh` · `baek` · `doha` | `chr_coach_im_neutral` · `chr_manager_song_neutral` · `chr_jiwoo_winter_neutral` |

จากเกมนั้นเอามาเฉพาะไฟล์ภาพและเพลง ไม่เอากติกา เนื้อเรื่อง หรือโค้ด

**การแสดงตัวละคร** รหัสในรายการ `cut` = พื้นใส ยืนเต็มตัว · รหัสในรายการ `ch` = ยังมีพื้นหลัง แสดงเป็นการ์ดมีกรอบสีประจำตัว พอตัดแล้วย้ายรหัสไป `cut`

**สร้างภาพใหม่** เพิ่มงานใน `tools/art/prompts.mjs` → `node tools/art/gen.mjs all` (ต้องเปิด Gemini Bridge.exe โหมดอัตโนมัติ แชตใหม่ต่อภาพ ทำทีละงาน) → ต้นฉบับลง `assets/raw/` (ไม่เข้า git) → ตรวจด้วยตาว่าไม่มีตัวหนังสือ แบรนด์ หรือศิลปินจริง → `python tools/art/pack.py` ย่อและแปลงเป็น .webp → เพิ่มชื่อใน `art.js` โค้ดทำได้แค่ย่อ ครอบ แปลงไฟล์

**แผนที่เมือง** `map.webp` 16:9 จุดกดวางทับด้วยตำแหน่งร้อยละ `x, y` ใน `src/data/places.js` ถ้าเปลี่ยนภาพต้องปรับตำแหน่งใหม่
