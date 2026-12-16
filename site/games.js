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
  },
  {
    id: 'runtime', title: 'RUNTIME', kind: 'Endless runner', round: 4,
    blurb: 'Help B1T, a small robot with one red eye, escape the server room. Jump the firewalls, slide under drones, grab bits.',
    path: 'games/runtime/index.html', best: 'runtime',
    icon: '<rect x="14" y="12" width="20" height="20" rx="4"/><circle cx="28" cy="21" r="2.5" class="a"/><path d="M18 32 L16 40 M30 32 L32 40"/><path d="M4 41 H44" class="a"/>'
  },
  {
    id: 'faultline', title: 'FAULTLINE', kind: 'Logic', round: 5,
    blurb: 'Minesweeper on a hex grid. Every cell has six neighbors, which changes all the patterns you know. Find the faults on the board.',
    path: 'games/faultline/index.html',
    icon: '<path d="M24 6 L39 15 L39 33 L24 42 L9 33 L9 15 Z"/><path d="M24 17 L30 21 L30 28 L24 32 L18 28 L18 21 Z" class="a"/>'
  },
  {
    id: 'overclock', title: 'OVERCLOCK', kind: 'Arena shooter · finale', round: 6,
    blurb: 'Twin-stick waves of geometric errors. Pick an upgrade after every wave and take down the KERNEL every fifth. The big one.',
    path: 'games/overclock/index.html', best: 'overclock',
    icon: '<path d="M24 6 L36.7 11.3 L42 24 L36.7 36.7 L24 42 L11.3 36.7 L6 24 L11.3 11.3 Z" class="a"/><path d="M30 24 L19 30 L21.5 24 L19 18 Z"/>'
  }
];
