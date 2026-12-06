// Gemini jobs for the career-phase pictures, written from the game's own English text so each picture shows its event.
// ids match the files the game loads: ev-<event> · end-<ending> · rv-<rival> · npc-<speaker> · cr-intro.
import { LANGS } from '../../src/i18n.js';
import { EVENTS, ENDINGS } from '../../src/career/data/events.js';
import { evPic, endPic } from '../../src/career/cards.js';
import trainee from '../../src/career/data/packs/trainee.js';

const en = (k, name = 'the main character') => LANGS.en[k].replace(/\{name\}/g, name).replace(/\s+/g, ' ');
const STYLE = 'Clean Korean webtoon / visual-novel illustration style, soft painterly shading, calm natural colours, in exactly the same drawing style as the attached reference picture. No text, no letters, no numbers, no logos, no brand names, no watermark, no UI, no speech bubbles, no captions, no subtitles. Never write any words from this request inside the picture. Clocks have no digits and doors have no numbers. The picture fills the whole frame with no black bars. Shoes, clothes and objects are plain, with no stripe marks, emblems or symbols on them. Any signs, screens, banners or papers in the scene are blank or show only abstract shapes.';
const HER = 'The attached picture shows the main character and the drawing style. The main character is that young Korean woman: keep her face, her long wavy dark-brown hair worn down with a hair clip, and her age. She is clearly the focus of the picture, and nobody else in it looks like her.';
const REF = ['ref-me'];
const early = new Set([...trainee.map(e => e.id), 'evalweek', 'survival', 'diet', 'roommate', 'debt1', 'debutclass', 'fixedrank']);

// Extra instructions for pictures that came out with writing or a look-alike brand on the first tries.
const EXTRA = {
  'ev-fanwar': 'All banners and placards are blank coloured cloth and card with nothing on them.',
  'ev-livemistake': 'The screen behind her shows only a rising graph line and floating heart shapes, nothing written.',
  'ev-musical': 'The walls have no posters.',
  'ev-cf': 'All papers and tablets are blank.',
  'ev-nickname': 'The walls have no signs or lamps with words.',
  'ev-scoutrival': 'It happens on a quiet evening street beside a plain cafe with no shop signs and no coloured stripes.',
  'ev-reunion': 'No phone screen faces the viewer.',
  'end-duo': 'Screens show only soft abstract waves.',
  'end-faded': 'Her phone lies face down; no screen content is visible.',
  'ev-dormfood': 'There are no clocks, timers or digital displays anywhere.',
  'ev-seoraadvice': 'Nobody’s spoken words are written anywhere in the picture.',
  'ev-juniorask': 'Doors and walls have no signs or nameplates. The main character wears plain dark trousers with no side stripes, lines or piping.',
  'ev-juniorcopy': 'She stands in a lounge watching a large wall screen that shows Seo Ain performing on a stage; the main character herself is not on the screen.',
  'ev-disband': 'CEO Choi looks exactly as in the second picture, with the same face and the same neat black hair with grey streaks, seen in three-quarter view with his face towards the viewer; he sits at the head of the table and is the one speaking. The room has no screen, projector or chart; the walls are bare wood panels with no clock, poster or picture.',
  'ev-award': 'Every screen in the room is switched off and blank.',
  'ev-fansign': 'The cloth backdrop behind her is plain pastel fabric with ribbons and nothing written on it.',
  'ev-radio': 'The studio walls are bare: no lit signs, no lamps with words.',
  'ev-charity': 'Tablets and papers show only simple bar shapes, with no titles or labels.',
  'end-collapse': 'She has collapsed backstage right after a show, still in her stage outfit with stage hair and makeup, while a staff member kneels beside her.',
  'end-obscure': 'She is in her late twenties, at home in plain everyday clothes, with her hair worn down as in the reference, sitting on the floor beside a plain unlabelled cardboard box of old stage clothes. There is no laptop, phone, screen, letter or paper anywhere, and nothing is written on any object.',
  'ev-diet': 'Manager Oh stands facing the viewer beside her, his whole face clearly visible from the front. There is no scale display, screen or chart with numbers.',
  'ev-evalweek': 'CEO Choi sits in the foreground at the judges table, large in the frame with his face turned towards the viewer and clearly visible, while the main character stands in front of the table in practice clothes. Papers on the table are blank. The walls and mirrors are completely bare: no banners, posters, boards or signs.',
  'ev-dabinbetray': 'Both women are seen from the front or three-quarter view; the face of the main character is clearly visible and shows her hurt, and nobody is seen from behind. The backdrop is a plain curtain: no speech bubbles, cards, boards, signs or floating shapes anywhere, and the camera screen is not visible.',
  'end-trainer': 'She is in her thirties, dressed as a calm teacher. The room has no whiteboard and nothing written on the walls.',
  'end-label': 'She is in her thirties in an elegant suit with no name tag or badge.',
  'end-duo': 'Both women are in their thirties, in warm winter stage clothes, in a recording studio with snow outside.',
  'end-neverdebut': 'She is still a trainee in plain clothes with a packed bag. The wall has no screen and the door has no number.',
  'end-national': 'The giant city screen shows only her smiling face, with nothing written anywhere.',
  'ev-chart1': 'Broker Gu is a man in his forties in a grey suit with slicked-back hair and a thin smile. He holds out a small blank white card backstage.',
  'ev-chart2a': 'She stands alone in a corridor holding her phone to her ear with a troubled face. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-chart2b': 'Late at night in an office, she and Manager Oh look at a laptop whose screen shows only one plain rising line. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-chart3a': 'In a quiet cafe corner the reporter slides one blank sheet across the table to her. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-chart3b': 'She holds a small plain memory stick in her closed hand while the reporter waits across a table. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-chart4': 'In a waiting room of a television studio, Manager Oh speaks to her with a worried face while she decides. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-debt1': 'An accounts clerk slides one blank sheet and a pen across a desk to her. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-debt2': 'She sits across a large desk from CEO Choi holding one small blank slip of paper. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-debt3': 'Sol is a trainee of about sixteen with two short braids in a plain practice T-shirt, holding a few stapled blank sheets and looking up at her for advice in a corridor with bare walls: no notice boards, no posters, no door plates. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-rumor1': 'She sits on her dorm bed at dawn looking down at her phone, lit by its glow; the phone screen is not visible to the viewer. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-rumor2': 'A smooth young man in a bright blazer leans over a cafe table towards her with a salesman smile. The table holds only two plain cups: no menu, no cards, no notebooks. They sit against a plain brick wall with no window, no street view and no signs. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-rumor3': 'In an underground car park the reporter talks to her beside a pillar, hands in his coat pockets. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-rumor4': 'She stands in an agency corridor while staff at the far end glance at her and whisper. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-group1': 'Nari is the youngest member, about eighteen, small, with a short black bob and a ribbon hair tie; Danbi, the eldest, is tall with a long straight ash-brown ponytail. Nari sits alone on the practice-room floor with an empty space beside her while the others stretch together on the far side.',
  'ev-group2': 'Nari is the youngest member, about eighteen, small, with a short black bob and a ribbon hair tie; Danbi, the eldest, is tall with a long straight ash-brown ponytail. Nari sits on the practice-room floor holding her wrapped ankle and looks up at the main character. No pills or medicine are shown.',
  'ev-group3': 'Nari is the youngest member, about eighteen, small, with a short black bob and a ribbon hair tie; Danbi, the eldest, is tall with a long straight ash-brown ponytail. The main character sits in front of a phone on a small tripod with a ring light, about to speak; the phone screen faces away. The wall behind them is bare: no posters, no calendar, no monitor. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-old1': 'A tiny showcase room with about fifty people; Jiwoo sings on a low stage and the main character stands at the back in a cap, smiling, with empty hands: no phone in the picture. Walls are bare.',
  'ev-old2': 'A small rented practice room at night with a mirror wall; Yuna practises alone and the main character stands at the door. The picture reaches every edge of the frame.',
  'ev-old3': 'Evening on a street with small shops whose signs are blank; Doha sits with his guitar and the main character crouches beside him listening.',
  'ev-old4': 'Night on a lively street with a happy crowd in a circle; the four of them play and sing together, Doha with a guitar. The shops behind are dark and closed with plain shutters and no sign boards at all; light comes from plain round lamps.',
  'ev-debutclass': 'Outside the agency building a stranger hands plain coloured blank flyers to two young trainees while the main character watches. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-fixedrank': 'She stands at an office photocopier holding one blank sheet and looks over her shoulder. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-slotfee': 'In a television corridor a show producer with a lanyard that has no card talks quietly to Manager Oh while the main character stands beside them. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-fever': 'She sits pale and tired in a dressing-room chair wrapped in a blanket in her stage outfit while a staff member holds a cup of water. No needles, pills or medicine are shown.',
  'ev-vanhours': 'Inside a dark van on a motorway at night, the members sleep in the back seats while she leans forward to the driver with a worried face. The dashboard has no readable dials.',
  'ev-demoleak': 'In a small recording studio she stares at her phone in shock, headphones around her neck; the phone screen is not visible. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-flightinfo': 'At an airport gate, a row of strangers with cameras is already waiting as she arrives in a mask and cap with a small suitcase. Plain glass walls and pillars only: no hanging signs, no boards, no gate numbers, no screens.',
  'ev-shellagency': 'She sits in a van reading her phone with a shocked face; the phone screen is not visible to the viewer. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-fundbook': 'A plain coffee truck with no writing stands outside a studio with fans handing out cups, while she watches from a window looking uneasy. No books, notebooks, tablets, phones or papers anywhere in the picture; her hands rest on the window sill. The buildings behind are plain walls with no shop signs or lettering at all.',
  'ev-creditswap': 'In a meeting room a staff member points at one blank sheet on the table while she frowns at it. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-quietpaper': 'Show her at a table on a quiet film set with a pen and one blank sheet in front of her, lights and scaffold in the background. Do not show any accident or injury. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-privateparty': 'A hotel banquet hall at night with round tables and men in suits; the group sings on a small stage while Manager Oh stands watchfully beside the stage.',
  'ev-lockedvote': 'In a dressing room before an award show Manager Oh covers his phone with his hand and talks to her quietly; a plain trophy shape stands on a poster-less shelf. All papers, cards, envelopes, flyers, phones and screens are blank or turned away from the viewer; nothing readable anywhere.',
  'ev-softban': 'She stands outside a tall television station building at dusk looking up at it. The building has no sign or logo.',
  'end-whistle': 'She walks out of a building into morning light past a few reporters, calm and upright. Microphones have plain covers with no logos.',
  'end-reunion': 'Night on the busking street: the four friends, a few years older, play together in a small circle of people under warm street lamps; Doha plays guitar, the others sing and clap, with no other instruments. The four friends are exactly: the main character, Jiwoo, Yuna with her short black bob, and Doha. The shops behind are dark with plain shutters and no sign boards at all. Everyone wears their shoes; no loose objects on the ground.',
  'end-hollow': 'A huge concert stage: she holds the microphone out towards a vast dark crowd that stays still and silent, and her face shows that she hears nothing back. Screens show only light.',
};
// Named characters who appear in an event picture. Their portrait is attached after the main character's picture
// so they look like themselves; the prompt says which attached picture is which person.
const PERSON = {
  manager: ['npc-manager', 'her manager, Manager Oh (a man in his thirties)'],
  ceo: ['npc-ceo', 'CEO Choi, the head of the agency (a man in his fifties)'],
  stylist: ['npc-stylist', 'Stylist Minju (a woman in her thirties)'],
  friend: ['rv-friend', 'Han Dabin, a friend from her trainee batch'],
  ace: ['rv-ace', 'Kang Mirae, her rival from the same batch'],
  queen: ['rv-queen', "Yoon Seora, the top senior idol of the agency"],
  reporter: ['rv-reporter', 'the reporter Baek Juwon'],
  junior: ['rv-junior', 'Seo Ain, a younger idol at the agency'],
  jiwoo: ['ref-jiwoo', 'Han Jiwoo, her cheerful first roommate, now a singer at a small agency'],
  yuna: ['ref-yuna', 'Seo Yuna, a cool, serious dancer she trained with'],
  doha: ['ref-doha', 'Doha, a street musician who plays guitar'],
};
const CAST = {
  diet: 'manager', cf: 'manager', charity: 'manager', phoneban: 'manager', membersick: 'manager', managerquit: 'manager',
  friendhelp: 'friend', dormfood: 'friend', dabindebut: 'friend', dabinbetray: 'friend',
  conflict: 'ace', subunit: 'ace', miraeoffer: 'ace',
  seniorerrand: 'queen', fanwar: 'queen', seoraadvice: 'queen',
  politics: 'reporter', reporterdeal: 'reporter', reporterinterview: 'reporter',
  hairdye: 'stylist', outfit: 'stylist', juniorask: 'junior', juniorcopy: 'junior',
  evalweek: 'ceo', renewal: 'ceo', disband: 'ceo',
  chart2b: 'manager', chart4: 'manager', slotfee: 'manager', privateparty: 'manager', lockedvote: 'manager', debutclass: 'manager',
  chart3a: 'reporter', chart3b: 'reporter', rumor3: 'reporter', debt2: 'ceo',
  old1: 'jiwoo', old2: 'yuna', old3: 'doha', old4: ['jiwoo', 'yuna', 'doha'],
};
const END_CAST = { 'end-duo': 'friend', 'end-neverdebut': 'manager', 'end-reunion': ['jiwoo', 'yuna', 'doha'] };
// one person or a list of people; each portrait is attached in order after the main character's picture
const castOf = id => [CAST[id.replace(/^ev-/, '')] || END_CAST[id] || []].flat().map(k => PERSON[k]);
const NTH = ['second', 'third', 'fourth'];
const withCast = id => castOf(id).map((p, i) => ` The ${NTH[i]} attached picture shows ${p[1]}. This person also appears in the scene and must look like the ${NTH[i]} picture: the same face, hair and age.`).join('')
  + (castOf(id).length ? ' These people are different people from the main character; the main character still looks like the first attached picture.' : '');
// What she wears after debut, by kind of scene (the default is smart off-duty clothes).
const WEAR = {
  stage: 'She wears a polished stage outfit with stage hair and makeup.',
  work: 'She wears stylish, camera-ready idol fashion with neat hair and makeup, not plain home clothes.',
};
const SCENE_WEAR = { chart1: 'stage', chart4: 'work', lockedvote: 'work', slotfee: 'work', privateparty: 'stage', softban: 'work', group3: 'work', 'end-hollow': 'stage', 'end-whistle': 'work', acting: 'work', award: 'work', busking: 'stage', fansign: 'work', radio: 'work', anniversary: 'work', fanwar: 'work', dabindebut: 'work', reporterinterview: 'work', politics: 'work', juniorcopy: 'work', disband: 'work', cf: 'work', charity: 'work', renewal: 'work' };
const wearOf = id => WEAR[SCENE_WEAR[id.replace(/^ev-/, '')] || SCENE_WEAR[id]] || '';

const scene = (id, what, who) => ({ id, ref: [...REF, ...castOf(id).map(p => p[0])], prompt: `One illustration for a story game about a K-pop idol's career in a fictional agency in Seoul. ${HER}${withCast(id)} ${who} ${wearOf(id)} Scene to show: ${what} Show one clear moment with the main character in the picture, cinematic framing, expressive faces. Everyone and everything is fictional. ${EXTRA[id] || ''} Wide landscape image, 16:9. ${STYLE}` });
const face = (id, who) => ({ id, ref: ['ref-me'], prompt: `One character portrait for a story game, head and shoulders, facing the viewer, centred, soft plain background with a gentle colour gradient. The attached picture is only a drawing-style reference; draw a completely different person. The character is fictional: ${who} Square image, 1:1. ${STYLE}` });

const RIVAL = {
  queen: 'Yoon Seora, a woman in her late twenties, the agency\'s number one senior idol: elegant, long dark hair, cool confident smile, stage-quality styling.',
  ace: 'Kang Mirae, a woman of about twenty, the ace trainee of her batch who writes her own songs: sharp eyes, short bob haircut, proud competitive look, sporty practice wear.',
  friend: 'Han Dabin, a woman of about twenty, a trainee from the same batch who seems friendly: warm bright smile, wavy shoulder-length brown hair, casual hoodie.',
  reporter: 'Baek Juwon, a man in his thirties, an entertainment reporter: tidy hair, glasses, trench coat, a knowing half-smile, a camera strap on his shoulder.',
  junior: 'Seo Ain, a girl of about eighteen, the rising junior the agency is pushing: fresh innocent look, long straight hair with bangs, bright eyes, neat school-like outfit.',
};
const NPC = {
  coach: 'Coach Park, a strict woman in her forties who teaches singing and dance: hair tied back, plain training jacket, arms crossed, stern but fair look.',
  stylist: 'Stylist Minju, a fashionable woman in her thirties: trendy short hair, a measuring tape around her neck, cheerful critical eye.',
  fan: 'a devoted young fan, a woman of about twenty with short curly light-brown hair and round glasses: glowing excited smile, holding a plain unmarked light stick, casual pastel clothes.',
  manager: 'Manager Oh, a tired but caring man in his thirties: simple dark jacket, phone in hand, slightly messy hair.',
  ceo: 'CEO Choi, a composed man in his fifties who runs the agency: neat grey-streaked hair, expensive dark suit, unreadable calm expression.',
  staff: 'a backstage crew member, a friendly broad-shouldered young man in his twenties with short cropped hair and a little stubble: black staff T-shirt with nothing printed on it, headset around his neck.',
  pr: 'PR chief Hong, a sharp woman in her forties: sleek bob, tailored blazer, tablet in hand, alert professional look.',
  producer: 'Producer Jay, a relaxed man in his thirties who makes music: beanie, headphones around his neck, laid-back smile, studio hoodie.',
};

export const CAREER_JOBS = [
  ...EVENTS.map(e => scene(evPic(e.id), `"${en(`ev.${e.id}.title`)}". ${en(`ev.${e.id}.body`)} ("You" in this text means the main character.)`,
    early.has(e.id) ? 'She is still an idol trainee in plain practice clothes.' : 'She is a debuted idol singer.')),
  ...ENDINGS.map(e => scene(endPic(e), `the final scene of her story, titled "${en(`end.${e}.title`)}". ${en(`end.${e}.body`)}`, 'This is the ending picture of the story, so make it feel like a closing shot. She may look older if the text says years have passed.')),
  ...Object.entries(RIVAL).map(([id, who]) => face('rv-' + id, who)),
  ...Object.entries(NPC).map(([id, who]) => face('npc-' + id, who)),
  scene('cr-intro', 'her first day as a full trainee. She puts one bag down in the corner of a large dance practice room; the mirror wall shows dozens of other trainees warming up.', 'She is an idol trainee in plain practice clothes.'),
];
