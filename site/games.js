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
    path: 'games/trace/index.html',
    icon: '<path d="M8 38 H20 V22 H34 V12"/><rect x="31" y="31" width="8" height="8" class="a"/><circle cx="34" cy="12" r="3" class="a"/>'
  }
];
