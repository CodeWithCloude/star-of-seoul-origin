// Which image files exist in assets/img/ (all .webp). Anything not listed shows a drawn placeholder.
// bg-<id> · ch-<id> · ch-<id>-<look> (picture variants, used by `look` in the story) · ch1-<id> · map · map-day · title.
// Career pictures are not listed here; they follow the data: ev-<event> · end-<ending> · rv-<rival> · npc-<speaker> · cr-intro (checked by tools/check-i18n.mjs). A character listed in `cut` has a transparent background and stands free;
// one listed only in `ch` still has its own background and is shown in a frame.
export const ART = {
  bg: ['station', 'agency', 'studio', 'studioNight', 'yunaDance', 'vocal', 'store', 'river', 'street', 'dorm', 'dormDay', 'corridor', 'hall'],
  ch: [],
  cut: ['jiwoo', 'yuna', 'kang', 'oh', 'baek', 'doha', 'boss', 'me', 'gu', 'nari', 'danbi', 'sol'],
  ch1: ['center', 'member', 'trainee'], // ch1-<id>.webp: Chapter 1 result pictures
  map: true,
  mapDay: true, // map-day.webp: the same map in daylight
  title: true,
};
