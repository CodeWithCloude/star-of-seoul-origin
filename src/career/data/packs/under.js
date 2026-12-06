// Event pack: the industry's underside, three running storylines (line: 'chart' | 'debt' | 'rumor').
// Later parts need a flag set by an earlier choice. Format: see src/career/data/events.js.
const any = (s, ...fl) => fl.some(f => s.flags[f]);
export default [
  // ── chart: bought streams and a broker ──
  { id: 'chart1', line: 'chart', r: [2, 5],
    th: ['นายหน้าหลังเวที', 'ชายใส่สูทที่ไม่มีบัตรทีมงานยื่นนามบัตรให้เธอหลังรายการเพลง เขาเรียกตัวเองว่านายหน้ากู และบอกว่าอันดับชาร์ตสัปดาห์คัมแบ็ก "ซื้อได้เป็นแพ็กเกจ"'],
    en: ['A broker backstage', 'A man in a suit with no staff pass hands you a card after a music show. He calls himself Broker Gu and says a chart rank in comeback week "comes as a package".'],
    c: [
      { th: ['ซื้อแพ็กเกจเล็ก', 'ยอดฟังของเพลงพุ่งขึ้นตอนตีสาม ตัวเลขสวย แต่ไม่มีใครร้องตามได้สักคน'], en: ['Buy the small package', 'Your streams jumped at three in the morning. The numbers looked great, and nobody could sing a line of it.'], req: { money: 60 }, ok: { money: -60, pop: 10, heat: 6, flag: 'fake1' } },
      { th: ['คืนนามบัตร', 'เขายิ้มแล้วบอกว่าเดี๋ยวก็เปลี่ยนใจ เธอเดินกลับห้องแต่งตัวมือเปล่า'], en: ['Give the card back', 'He smiled and said you would change your mind. You walked back to the dressing room with empty hands.'], ok: { image: 3, trust: 2, flag: 'chartNo' } },
      { th: ['คุยต่อและแอบอัดเสียงไว้ (ไหวพริบ)', 'เขาเล่าราคาและชื่อวงที่เป็นลูกค้าอย่างภูมิใจ ทั้งหมดอยู่ในโทรศัพท์ของเธอ', 'เขาเห็นไฟอัดเสียงที่ขอบกระเป๋า แล้วเดินจากไปโดยไม่พูดอะไร'], en: ['Keep him talking and record it (savvy)', 'He listed prices and client groups with pride. All of it is on your phone.', 'He saw the recording light at the edge of your bag and walked away without a word.'], check: ['savvy', 28], ok: { evidence: 20, flag: 'chartEv' }, fail: { heat: 4, flag: 'chartNo' } } ] },
  { id: 'chart2a', line: 'chart', r: [2, 8], need: s => any(s, 'fake1') && !any(s, 'fake2', 'chartOut'),
    th: ['ค่าดูแลยอด', 'นายหน้ากูโทรมาอีกครั้ง ยอดที่ซื้อไว้กำลังจะ "หลุด" ถ้าไม่จ่ายค่าดูแลรายเดือน และคราวนี้ราคาเป็นสองเท่า'],
    en: ['The upkeep fee', 'Broker Gu calls again. The numbers you bought will "fall off" without a monthly upkeep fee, and this time the price has doubled.'],
    c: [
      { th: ['จ่ายต่อ', 'กราฟของเธอเป็นเส้นตรงสวยงามเกินจริง ทีมงานบางคนเริ่มไม่สบตา'], en: ['Keep paying', 'Your graph is a line too clean to be real. Some of the staff have stopped meeting your eyes.'], req: { money: 120 }, ok: { money: -120, pop: 8, heat: 8, flag: 'fake2' } },
      { th: ['เลิกจ่าย', 'ยอดร่วงในคืนเดียว และมีโพสต์นิรนามถามว่าแฟนเพลงของเธอหายไปไหนหมด'], en: ['Stop paying', 'The numbers fell in one night, and an anonymous post asked where all your listeners had gone.'], ok: { pop: -8, heat: 5, flag: 'chartOut' } } ] },
  { id: 'chart2b', line: 'chart', r: [2, 8], need: s => any(s, 'chartNo', 'chartEv') && !any(s, 'chartSeen'),
    th: ['ยอดที่ขึ้นตอนตีสาม', 'เพลงของวงคู่แข่งขึ้นอันดับหนึ่งกลางดึกด้วยยอดฟังจากบัญชีที่เพิ่งเปิดเมื่อวาน ทีมงานกระซิบชื่อนายหน้าคนเดิม'],
    en: ['Numbers at three a.m.', 'A rival group hits number one in the middle of the night on plays from accounts opened yesterday. The staff whisper the same broker\'s name.'],
    c: [
      { th: ['เล่าให้ผู้จัดการโอฟังเงียบ ๆ', 'ผู้จัดการโอจดไว้ แล้วบอกว่าเรื่องแบบนี้ต้องมีของในมือก่อนถึงจะพูดได้'], en: ['Tell Manager Oh quietly', 'Manager Oh wrote it down and said you need something in your hands before you can say a thing like this.'], ok: { trust: 4, evidence: 10, flag: 'chartSeen' } },
      { th: ['เก็บภาพหน้าจอเองทั้งคืน (ไหวพริบ)', 'เธอได้รายชื่อบัญชีสองพันบัญชีที่ตั้งชื่อเรียงเลขกัน', 'เธอนั่งจนเช้าแต่จับรูปแบบไม่ได้ และไปซ้อมทั้งที่ยังไม่ได้นอน'], en: ['Screenshot it all night yourself (savvy)', 'You have a list of two thousand accounts named in number order.', 'You sat until morning without finding the pattern, and went to practice with no sleep.'], check: ['savvy', 30], ok: { evidence: 25, flag: 'chartEv' }, fail: { health: -6, flag: 'chartSeen' } },
      { th: ['ไม่ใช่เรื่องของเรา', 'เธอปิดโทรศัพท์แล้วนอน อันดับของเธออยู่ที่เดิม'], en: ['Not our business', 'You turned the phone off and slept. Your own rank stayed where it was.'], ok: { health: 3, flag: 'chartSeen' } } ] },
  { id: 'chart3a', line: 'chart', r: [3, 8], rival: 'reporter', need: s => any(s, 'fake2') && !any(s, 'hush', 'clean', 'denied'),
    th: ['สมุดบัญชีของนายหน้า', 'นักข่าวแบค จูวอนส่งรูปสมุดบัญชีมาให้ดูหนึ่งหน้า มีชื่อวงของเธอ วันที่ และจำนวนเงิน เขาถามว่าอยากพูดอะไรก่อนลงข่าวไหม'],
    en: ['The broker\'s ledger', 'Reporter Baek Juwon sends you one page of a ledger. It has your group\'s name, dates and sums. He asks if you want to say anything before he publishes.'],
    c: [
      { th: ['จ่ายให้เรื่องเงียบ', 'ข่าวไม่ออก แต่เขายังเก็บหน้านั้นไว้ และเธอก็รู้'], en: ['Pay to keep it quiet', 'The story did not run. He still has that page, and you know it.'], req: { money: 150 }, ok: { money: -150, heat: -4, host_reporter: 10, flag: 'hush' } },
      { th: ['ออกมายอมรับเองก่อน (ภาพลักษณ์)', 'เธอขอโทษหน้ากล้องและคืนถ้วยรางวัลสัปดาห์นั้น คนด่าเยอะ แต่บางคนเริ่มฟังเพลงจริง ๆ', 'คำขอโทษถูกตัดเหลือสิบวินาทีที่ฟังดูแก้ตัว แฮชแท็กชื่อเธออยู่สามวัน'], en: ['Admit it yourself first (image)', 'You apologised on camera and returned that week\'s trophy. Many were angry, and a few began to really listen.', 'The apology was cut down to ten seconds that sounded like an excuse. Your name trended for three days.'], check: ['image', 50], ok: { image: 6, pop: -10, heat: 10, flag: 'clean' }, fail: { pop: -15, heat: 20, flag: 'clean' } },
      { th: ['ปฏิเสธทุกอย่าง (ไหวพริบ)', 'ค่ายออกแถลงว่าเป็นเอกสารปลอม ข่าวออกแบบไม่มีชื่อเธอ', 'นักข่าวลงทั้งหน้าพร้อมเสียงโทรศัพท์ของนายหน้า คำปฏิเสธของเธอกลายเป็นข่าวที่สอง'], en: ['Deny everything (savvy)', 'The agency called the page a forgery. The story ran without your name.', 'He published the whole page with the broker\'s phone call. Your denial became the second story.'], check: ['savvy', 55], ok: { heat: 5, flag: 'denied' }, fail: { heat: 25, image: -8, flag: 'denied' } } ] },
  { id: 'chart3b', line: 'chart', r: [3, 8], rival: 'reporter', need: s => any(s, 'chartEv') && !any(s, 'whistle', 'chartDone'),
    th: ['นักข่าวอยากได้ไฟล์', 'นักข่าวแบค จูวอนกำลังทำข่าวฟาร์มปั่นยอดฟัง เขารู้ว่าเธอมีหลักฐาน และบอกตรง ๆ ว่าถ้าลงข่าว ทั้งวงการจะรู้ว่าใครเป็นคนให้'],
    en: ['The reporter wants the file', 'Reporter Baek Juwon is working on a story about stream farms. He knows you hold evidence, and says plainly that if it runs, the whole industry will know who gave it.'],
    c: [
      { th: ['ส่งหลักฐานให้นักข่าว', 'ข่าวขึ้นหน้าหนึ่ง สามค่ายออกแถลงการณ์ในวันเดียว และไม่มีรุ่นพี่คนไหนทักเธอที่ทางเดิน'], en: ['Give him the evidence', 'It made the front page. Three agencies put out statements in one day, and no senior greeted you in the corridor.'], req: { evidence: 40 }, ok: { evidence: -40, image: 8, heat: 10, hostAll: 5, host_reporter: -25, flag: 'whistle' } },
      { th: ['ส่งให้ฝ่ายกฎหมายของค่าย', 'ฝ่ายกฎหมายรับไฟล์ไว้และขอบคุณ หลังจากนั้นไม่มีใครพูดถึงมันอีก'], en: ['Give it to the agency\'s lawyers', 'The lawyers took the file and thanked you. Nobody spoke of it again.'], ok: { trust: 8, evidence: -20, flag: 'chartDone' } },
      { th: ['เก็บไว้กับตัว', 'เธอบอกว่าไม่มีอะไร นักข่าวยิ้มแล้วบอกว่าเบอร์เขายังเบอร์เดิม'], en: ['Keep it to yourself', 'You said you had nothing. He smiled and said his number had not changed.'], ok: { savvy: 3, flag: 'chartDone' } } ] },
  { id: 'chart4', line: 'chart', r: [3, 8], need: s => any(s, 'whistle') && !any(s, 'whistleDone'),
    th: ['หลังข่าวออก', 'รายการสองรายการยกเลิกคิวของเธอโดยไม่บอกเหตุผล ผู้จัดการโอบอกว่ามีคนโทรมา "แนะนำ" ให้เธอเงียบสักพัก ขณะที่รายการข่าวเช้าขอสัมภาษณ์สด'],
    en: ['After the story', 'Two shows cancel your bookings with no reason given. Manager Oh says someone called to "suggest" you stay quiet for a while, and a morning news show asks for a live interview.'],
    c: [
      { th: ['ไปออกรายการสด (ภาพลักษณ์)', 'เธอพูดช้าและชัดว่าไม่ได้ต่อต้านใคร แค่อยากให้อันดับหมายถึงคนฟังจริง คลิปนั้นถูกแชร์โดยคนนอกวงการ', 'พิธีกรถามเรื่องเพื่อนร่วมค่ายที่อยู่ในข่าว เธอตอบติดขัด และคลิปถูกตัดไปใช้อีกทาง'], en: ['Go on live television (image)', 'You said, slowly and clearly, that you are against nobody and only want a rank to mean real listeners. People outside the industry shared the clip.', 'The host asked about labelmates named in the story. You stumbled, and the clip was cut to mean something else.'], check: ['image', 45], ok: { pop: 8, image: 8, flag: 'whistleDone' }, fail: { pop: -6, heat: 8, flag: 'whistleDone' } },
      { th: ['เงียบตามที่ถูกแนะนำ', 'คิวงานกลับมาทีละงาน ช้ากว่าที่หายไป'], en: ['Stay quiet as suggested', 'The bookings came back one at a time, slower than they had left.'], ok: { trust: 4, pop: -3, flag: 'whistleDone' } } ] },

  // ── debt: trainee costs and long contracts ──
  { id: 'debt1', line: 'debt', r: [0, 2],
    th: ['ใบแจ้งยอด', 'ฝ่ายบัญชีวางกระดาษหนึ่งแผ่นให้เซ็น เป็นค่าเรียน ค่าหอ และค่าอาหารตั้งแต่วันแรกที่เข้าค่าย ทั้งหมดถูกบันทึกเป็นหนี้ที่จะหักจากรายได้หลังเดบิวต์'],
    en: ['The statement', 'Accounts put one sheet in front of you to sign: lessons, dorm and meals since your first day, all recorded as debt to be taken from your income after debut.'],
    c: [
      { th: ['เซ็นไปเลย', 'ทุกคนก็เซ็นกันทั้งนั้น ปากกาของบริษัทเขียนลื่นดี'], en: ['Just sign it', 'Everybody signs. The company pen wrote very smoothly.'], ok: { trust: 4, flag: 'debt' } },
      { th: ['ขอสำเนาแยกรายการ (ไหวพริบ)', 'เธอได้สำเนามาเก็บไว้ ในนั้นมีค่า "พัฒนาภาพลักษณ์" ที่ไม่มีใครอธิบายได้', 'ฝ่ายบัญชีบอกว่าเด็กฝึกไม่มีสิทธิ์ขอเอกสาร และจดชื่อเธอไว้'], en: ['Ask for an itemised copy (savvy)', 'You kept a copy. It lists an "image development" fee that nobody can explain.', 'Accounts said trainees have no right to documents, and wrote your name down.'], check: ['savvy', 25], ok: { savvy: 4, evidence: 10, flag: 'debtAsk' }, fail: { trust: -4, flag: 'debt' } },
      { th: ['ถามผู้จัดการโอนอกรอบ', 'ผู้จัดการโอบอกว่าเซ็นได้ แต่ให้ถ่ายรูปเก็บไว้ทุกแผ่น "เผื่อวันหนึ่งต้องใช้"'], en: ['Ask Manager Oh off the record', 'Manager Oh said you can sign, but photograph every page. "One day you may need it."'], ok: { trust: 1, savvy: 2, flag: 'debtAsk' } } ] },
  { id: 'debt2', line: 'debt', r: [2, 4], need: s => any(s, 'debt', 'debtAsk') && !any(s, 'debtPay'),
    th: ['สลิปเงินเดือนใบแรก', 'เดบิวต์มาครึ่งปี สลิปรายได้ใบแรกมาถึง ยอดรวมยาวหกหลัก แต่หลังหักหนี้เด็กฝึก ค่าชุด และค่ารถ เหลือพอซื้อข้าวได้ไม่กี่มื้อ'],
    en: ['The first pay slip', 'Half a year after debut, the first pay slip arrives. The total has six figures; after trainee debt, outfits and the van, what is left buys a few meals.'],
    c: [
      { th: ['รับไว้และทำงานต่อ', 'เธอพับสลิปใส่กระเป๋าแล้วขึ้นรถไปงานถัดไป'], en: ['Take it and keep working', 'You folded the slip into your bag and got in the van for the next job.'], ok: { money: 5, trust: 3, health: -4, flag: 'debtPay' } },
      { th: ['ขอคุยกับประธานชเว (ผู้บริหารไว้ใจ)', 'ประธานชเวฟังจนจบ แล้วให้ฝ่ายบัญชีแก้อัตราหักของเธอ "เพราะเธอทำเงินให้ค่าย"', 'ประธานชเวบอกว่าสัญญาคือสัญญา และถามว่าใครสอนให้เธอมาถาม'], en: ['Ask to see CEO Choi (executive trust)', 'CEO Choi heard you out, then had accounts change your deduction rate, "because you make the agency money".', 'CEO Choi said a contract is a contract, and asked who had taught you to come and ask.'], check: ['trust', 35], ok: { money: 60, flag: 'debtPay' }, fail: { trust: -6, flag: 'debtPay' } },
      { th: ['เทียบสลิปกับเมมเบอร์เงียบ ๆ', 'ทุกคนถูกหักไม่เท่ากัน และไม่มีใครรู้เหตุผล เธอถ่ายรูปทุกใบเก็บไว้'], en: ['Compare slips with the members quietly', 'Everyone is charged a different amount and nobody knows why. You photographed every slip.'], ok: { evidence: 10, savvy: 3, heat: 2, flag: 'debtPay' } } ] },
  { id: 'debt3', line: 'debt', r: [3, 8], need: s => any(s, 'debtPay') && !any(s, 'debtEnd'),
    th: ['สัญญาสิบปี', 'เด็กฝึกรุ่นน้องชื่อโซลถือสัญญาเดบิวต์มาหาเธอ ระยะเวลาสิบปี มีค่าปรับถ้าออกก่อน และต้องเซ็นภายในเย็นนี้ เธอถามว่ารุ่นพี่เซ็นแบบนี้เหมือนกันไหม'],
    en: ['A ten-year contract', 'A junior trainee named Sol brings you her debut contract: ten years, a penalty for leaving early, to be signed by this evening. She asks if you signed the same thing.'],
    c: [
      { th: ['บอกว่าทุกคนก็เซ็น', 'โซลเซ็นในห้องประชุมเย็นนั้น ผู้บริหารชมว่าเธอดูแลรุ่นน้องดี'], en: ['Tell her everyone signs', 'Sol signed in the meeting room that evening. The executives praised you for looking after juniors.'], ok: { trust: 6, image: -3, flag: 'debtEnd' } },
      { th: ['ออกเงินให้เธอปรึกษาทนาย', 'ทนายขีดออกสามข้อ ค่ายยอมแก้สองข้อ และรู้ว่าใครเป็นคนพาทนายมา'], en: ['Pay for her to see a lawyer', 'The lawyer struck out three clauses. The agency changed two, and knows who brought the lawyer in.'], req: { money: 40 }, ok: { money: -40, image: 6, trust: -4, flag: 'debtEnd' } },
      { th: ['ไปพูดกับประธานชเวเอง (ผู้บริหารไว้ใจ)', 'ประธานชเวลดสัญญาของเด็กรุ่นนี้เหลือเจ็ดปี และบอกว่าครั้งหน้าให้มาคุยก่อนที่เด็กจะตกใจ', 'ประธานชเวบอกว่าเธอเป็นศิลปิน ไม่ใช่ฝ่ายบุคคล'], en: ['Raise it with CEO Choi yourself (executive trust)', 'CEO Choi cut this batch\'s contracts to seven years, and told you to come to him next time before the kids get scared.', 'CEO Choi said you are an artist, not human resources.'], check: ['trust', 50], ok: { image: 5, trust: 3, flag: 'debtEnd' }, fail: { trust: -10, flag: 'debtEnd' } } ] },

  // ── rumor: paid rumour accounts and a reporter's trade ──
  { id: 'rumor1', line: 'rumor', r: [2, 6],
    th: ['บัญชีวงใน', 'บัญชีนิรนามโพสต์ "เรื่องวงใน" เกี่ยวกับเธอทุกเช้า บางเรื่องจริงครึ่งเดียว ทีมงานสังเกตว่าหลายบัญชีใช้คำเดียวกันและโพสต์ตรงเวลาเหมือนตอกบัตร'],
    en: ['The insider account', 'An anonymous account posts an "insider story" about you every morning, some of them half true. Staff notice many accounts use the same words and post on the clock.'],
    c: [
      { th: ['ไม่อ่าน ไม่ตอบ', 'เธอลบแอปออกหนึ่งสัปดาห์ เรื่องเล่ายังเดินต่อโดยไม่มีเธอ'], en: ['Do not read, do not answer', 'You deleted the app for a week. The stories went on without you.'], ok: { heat: 5, health: 2, flag: 'rumorSeen' } },
      { th: ['จ้างทีมแจ้งลบ', 'บัญชีหายไปสี่สิบบัญชีในสามวัน และมีบัญชีใหม่เปิดขึ้นมาช้ากว่านั้นนิดเดียว'], en: ['Pay a team to report them', 'Forty accounts vanished in three days, and new ones opened only a little slower.'], req: { money: 30 }, ok: { money: -30, heat: -4, flag: 'rumorSeen' } },
      { th: ['ตามหาว่าใครจ่าย (ไหวพริบ)', 'เธอพบว่าทุกบัญชีลงทะเบียนผ่านบริษัทการตลาดเดียวกัน และเก็บหน้าจอไว้ครบ', 'เธออ่านทุกโพสต์จนตีสี่ ไม่ได้อะไรนอกจากนอนไม่หลับ'], en: ['Find out who pays (savvy)', 'You found every account registered through one marketing firm, and saved all the screens.', 'You read every post until four in the morning and got nothing but a sleepless night.'], check: ['savvy', 32], ok: { evidence: 20, flag: 'rumorTrace' }, fail: { heat: 6, health: -4, flag: 'rumorSeen' } } ] },
  { id: 'rumor2', line: 'rumor', r: [2, 8], need: s => any(s, 'rumorSeen', 'rumorTrace') && !any(s, 'rumorOffer'),
    th: ['บริการเดียวกัน ราคาเพื่อน', 'ตัวแทนบริษัทการตลาดมาหาเธอถึงร้านกาแฟ เขาขายบริการ "ดูแลกระแส" แบบเดียวกับที่เธอโดน และถามว่าอยากให้เล่าเรื่องของใครบ้าง'],
    en: ['Same service, friendly price', 'An agent from a marketing firm finds you at a cafe. He sells the same "buzz care" that was used on you, and asks whose stories you would like told.'],
    c: [
      { th: ['จ้างให้เล่าเรื่องยุน ซอรา', 'สัปดาห์นั้นมีเรื่องเล่าเกี่ยวกับรุ่นพี่เต็มหน้าฟีด และชื่อเธอดูสะอาดขึ้นเมื่อเทียบกัน'], en: ['Pay for stories about Yoon Seora', 'That week the feed was full of stories about your senior, and your name looked cleaner beside hers.'], req: { money: 80 }, ok: { money: -80, pop: 6, heat: 8, host_queen: 12, flag: 'dirty' } },
      { th: ['ลุกออกจากโต๊ะ', 'เขาจ่ายค่ากาแฟให้ แล้วบอกว่าคู่แข่งของเธอไม่ลุกแบบนี้'], en: ['Leave the table', 'He paid for the coffee and said your rivals do not walk out like this.'], ok: { image: 3, flag: 'rumorOffer' } },
      { th: ['ขอใบเสนอราคาเป็นลายลักษณ์อักษร (ไหวพริบ)', 'เขาส่งไฟล์มาพร้อมรายชื่อ "ผลงานที่ผ่านมา" ซึ่งมีชื่อเธออยู่ในนั้นด้วย', 'เขาหัวเราะแล้วบอกว่างานแบบนี้ไม่มีกระดาษ'], en: ['Ask for the offer in writing (savvy)', 'He sent a file with a list of "past work". Your own name is on it.', 'He laughed and said this kind of work has no paper.'], check: ['savvy', 34], ok: { evidence: 20, flag: 'rumorTrace' }, fail: { heat: 3, flag: 'rumorOffer' } } ] },
  { id: 'rumor3', line: 'rumor', r: [3, 8], rival: 'reporter', need: s => any(s, 'rumorOffer', 'dirty', 'rumorTrace') && !any(s, 'sold', 'rumorDeal'),
    th: ['แลกข่าว', 'นักข่าวแบค จูวอนมีข่าวเกี่ยวกับเธอที่พร้อมลงพรุ่งนี้ เขาเสนอว่าจะเก็บมันไว้ ถ้าเธอมีเรื่องของคนอื่นที่ใหญ่กว่ามาแลก'],
    en: ['A trade', 'Reporter Baek Juwon has a story about you ready for tomorrow. He offers to shelve it if you bring him a bigger one about somebody else.'],
    c: [
      { th: ['เล่าเรื่องของซอ อาอิน', 'ข่าวของเธอหายไป ข่าวของรุ่นน้องขึ้นแทน อาอินร้องไห้ในห้องซ้อมโดยไม่รู้ว่าใครเป็นคนพูด'], en: ['Tell him about Seo Ain', 'Your story vanished and your junior\'s ran in its place. Ain cried in the practice room without knowing who had talked.'], ok: { heat: -10, image: -4, host_junior: 20, flag: 'sold' } },
      { th: ['ไม่แลก', 'ข่าวลงตามเวลา เธออ่านมันในรถระหว่างไปงาน'], en: ['No trade', 'The story ran on time. You read it in the van on the way to work.'], ok: { heat: 8, image: 2, host_reporter: 8, flag: 'rumorDeal' } },
      { th: ['แลกด้วยหลักฐานบริษัทปั่นข่าว', 'เขาอ่านไฟล์แล้วเงียบไปนาน ข่าวที่ลงวันรุ่งขึ้นไม่ใช่เรื่องของไอดอลคนไหน แต่เป็นเรื่องของบริษัทนั้น'], en: ['Trade the rumour-firm evidence', 'He read the file and went quiet for a long time. The next day\'s story was about no idol at all. It was about that firm.'], req: { evidence: 30 }, ok: { evidence: -30, heat: -5, image: 5, host_reporter: -20, flag: 'whistle' } } ] },
  { id: 'rumor4', line: 'rumor', r: [3, 8], need: s => any(s, 'dirty', 'sold') && !any(s, 'rumorEnd'),
    th: ['ใบโอนเงิน', 'มีคนปล่อยภาพหลักฐานที่โยงเรื่องเล่าเหล่านั้นกลับมาหาเธอ ยังไม่มีสำนักข่าวไหนลง แต่คนในค่ายเห็นกันหมดแล้ว'],
    en: ['The receipt', 'Someone has leaked proof that ties those stories back to you. No outlet has run it yet, but everyone at the agency has seen it.'],
    c: [
      { th: ['ไปขอโทษต่อหน้า (ภาพลักษณ์)', 'อีกฝ่ายไม่ให้อภัย แต่ยอมไม่ให้สัมภาษณ์ เรื่องจบอยู่ในตึก', 'อีกฝ่ายอัดเสียงคำขอโทษไว้ และมันไปถึงนักข่าวในคืนนั้น'], en: ['Apologise face to face (image)', 'She did not forgive you, but agreed to give no interview. It ended inside the building.', 'She recorded the apology, and it reached a reporter that night.'], check: ['image', 45], ok: { image: -2, hostAll: -5, flag: 'rumorEnd' }, fail: { heat: 12, flag: 'rumorEnd' } },
      { th: ['บอกว่าเป็นของปลอม (ไหวพริบ)', 'คนส่วนใหญ่เลือกจะเชื่อเธอ หรืออย่างน้อยก็ทำเหมือนเชื่อ', 'มีคนเอาเลขบัญชีไปเทียบได้ภายในหนึ่งชั่วโมง'], en: ['Call it a fake (savvy)', 'Most people chose to believe you, or at least to act as if they did.', 'Someone matched the account number within the hour.'], check: ['savvy', 50], ok: { heat: 4, flag: 'rumorEnd' }, fail: { heat: 22, image: -10, flag: 'rumorEnd' } },
      { th: ['จ่ายให้ภาพหายไป', 'ภาพถูกลบจากทุกที่ในเช้าวันถัดมา เธอไม่รู้ว่าเงินไปถึงมือใคร'], en: ['Pay to make it disappear', 'By morning the image was gone from everywhere. You do not know whose hands the money reached.'], req: { money: 120 }, ok: { money: -120, heat: -6, flag: 'rumorEnd' } } ] },
];
