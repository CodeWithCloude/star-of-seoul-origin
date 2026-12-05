// Which image files exist in assets/img/ (all .webp). Anything not listed shows a drawn placeholder.
// bg-<id> · ch-<id> · ch-<id>-<look> (picture variants, used by `look` in the story) · end-<id> · map · title. A character listed in `cut` has a transparent background and stands free;
// one listed only in `ch` still has its own background and is shown in a frame.
export const ART = {
  bg: ['station', 'agency', 'studio', 'studioNight', 'yunaDance', 'vocal', 'store', 'river', 'street', 'dorm', 'dormDay', 'corridor', 'hall'],
  ch: [],
  cut: ['jiwoo', 'yuna', 'kang', 'oh', 'baek', 'doha', 'boss', 'me'],
  end: ['center', 'member', 'trainee'], // end-<id>.webp
  map: true,
  title: true,
};
