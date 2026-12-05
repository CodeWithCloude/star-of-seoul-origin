// Which image files exist in assets/img/ (all .webp). Anything not listed shows a drawn placeholder.
// bg-<id> · ch-<id> · map · title. A character listed in `cut` has a transparent background and stands free;
// one listed only in `ch` still has its own background and is shown in a frame.
export const ART = {
  bg: ['station', 'agency', 'studio', 'studioNight', 'vocal', 'store', 'river', 'street', 'dorm', 'dormDay', 'corridor', 'hall'],
  ch: ['boss'],
  cut: ['jiwoo', 'yuna', 'kang', 'oh', 'baek', 'doha'],
  map: true,
  title: true,
};
