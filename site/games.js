// The game list. Each round adds one entry. `icon` is SVG markup in a 48x48 box, drawn with currentColor.
window.SCHEDULE = ['08:40', '09:15', '09:45', '10:15', '10:45', '11:15', '11:45'];
window.GAMES = [
  {
    id: 'herd', title: 'HERD', kind: 'Programming puzzle', round: 0,
    blurb: 'Write tiny stack-language programs to beat 12 levels. Try to out-golf my solutions.',
    path: 'games/herd/index.html',
    icon: '<rect x="12" y="30" width="24" height="8" rx="2"/><rect x="12" y="20" width="24" height="8" rx="2"/><rect x="12" y="10" width="24" height="8" rx="2" class="a"/>'
  },
  {
    id: 'trace', title: 'TRACE', kind: 'Arcade', round: 1,
    blurb: 'Snake, rebuilt as a glowing circuit trace. Route the signal to every node; white nodes are worth 3.',
    path: 'games/trace/index.html', best: 'trace',
    icon: '<path d="M8 38 H20 V22 H34 V12"/><rect x="31" y="31" width="8" height="8" class="a"/><circle cx="34" cy="12" r="3" class="a"/>'
  },
  {
    id: '0x800', title: '0x800', kind: 'Merge puzzle', round: 2,
    blurb: '2048, but every tile is in hex with a little row of bit lights. Slide, merge, and reach 0x800.',
    path: 'games/0x800/index.html', best: '0x800',
    icon: '<rect x="8" y="8" width="14" height="14" rx="3"/><rect x="26" y="8" width="14" height="14" rx="3"/><rect x="8" y="26" width="14" height="14" rx="3"/><rect x="26" y="26" width="14" height="14" rx="3" class="a"/>'
  },
  {
    id: 'pulse', title: 'PULSE', kind: 'Timing', round: 3,
    blurb: 'Targets pop up all over the screen. Tap each one the instant its shrinking ring closes in. Chain perfects for combo.',
    path: 'games/pulse/index.html', best: 'pulse',
    icon: '<circle cx="24" cy="24" r="8"/><circle cx="24" cy="24" r="17" class="a"/>'
  }
];
