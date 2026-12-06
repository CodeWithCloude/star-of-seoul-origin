// Map hotspots. x, y are percent positions on the map. `scene(g)` picks the story scene for a visit.
// slots: 0 afternoon, 1 evening · energy: minimum needed · fromDay: first day open · evalOnly: day 5 only.
export const PLACES = [
  { id: 'hall', icon: 'hall', x: 50, y: 15, slots: [0, 1], evalOnly: true, game: 'rhythm', scene: () => 'finale' },
  { id: 'vocal', icon: 'vocal', x: 24, y: 9, slots: [0], energy: 20, game: 'pitch', scene: () => 'vocal' },
  { id: 'studio', icon: 'dance', x: 16, y: 27, slots: [0, 1], energy: 25, game: 'rhythm',
    scene: g => (g.slot === 1 && g.day >= 2 && !g.flags.yunaNight ? 'studioYuna' : 'studio') },
  { id: 'dorm', icon: 'bed', x: 80, y: 17, slots: [0, 1], scene: () => 'dorm' },
  { id: 'store', icon: 'shop', x: 64, y: 42, slots: [1], energy: 15, game: 'memory', scene: () => 'store' },
  { id: 'street', icon: 'guitar', x: 22, y: 50, slots: [0, 1], fromDay: 3, energy: 20, game: 'rhythm', scene: () => 'street' },
  { id: 'river', icon: 'bridge', x: 76, y: 85, slots: [1], scene: g => ['river1', 'river2'][g.visits.river - 1] || 'river3' },
];
