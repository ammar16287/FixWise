// Solid tool-board silhouettes, 48 x 48. Holes are cut with the even-odd rule.
var ICONS = {
  car: 'M11 13h26l5 12 3 2v11h-4v4h-6v-4H13v4H7v-4H3V27l3-2zM14 17l-3 8h26l-3-8zM8 29v4h7v-4zM33 29v4h7v-4z',
  bike: 'M10 26a9 9 0 1 0 .1 0zM10 31a4 4 0 1 1-.1 0zM38 26a9 9 0 1 0 .1 0zM38 31a4 4 0 1 1-.1 0zM27 9h7l5 15-3.500 1.500-2.500-6-5 6H11l-4-5h11l5-4h8l-1-4h-3zM19 28h10l-3 9h-5z',
  phone: 'M15 3h18a3 3 0 0 1 3 3v36a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM16 9v27h16V9zM22 39v2h4v-2z',
  laptop: 'M10 9h28a3 3 0 0 1 3 3v21H7V12a3 3 0 0 1 3-3zM11 13v16h26V13zM3 35h42v2a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z',
  tv: 'M5 8h38a2 2 0 0 1 2 2v25a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2zM7 12v21h34V12zM13 39h22v3H13z',
  ac: 'M5 9h38a2 2 0 0 1 2 2v16H3V11a2 2 0 0 1 2-2zM8 20v3h26v-3zM37 13v3h4v-3zM10 31h4l-2 10H8zM22 31h4v10h-4zM34 31h4l2 10h-4z',
  clock: 'M24 3a21 21 0 1 0 .1 0zM24 8a16 16 0 1 1-.1 0zM22 12h4v11l7 5-2.300 3.200L22 25z',
  fridge: 'M13 3h22a2 2 0 0 1 2 2v13H11V5a2 2 0 0 1 2-2zM15 8v6h3V8zM11 20h26v21a2 2 0 0 1-2 2v2h-4v-2H17v2h-4v-2a2 2 0 0 1-2-2zM15 24v9h3v-9z',
  washer: 'M9 4h30a2 2 0 0 1 2 2v36a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM11 8v3h10V8zM33 7.500v4h4v-4zM24 15a12 12 0 1 0 .1 0zM24 19a8 8 0 1 1-.1 0zM18 27q3-2 6 0t6 0a6 6 0 0 1-12 0z',
  wrench: 'M31 4a12 12 0 0 0-11 16L5 35a5.600 5.600 0 0 0 8 8l15-15A12 12 0 0 0 43.500 13l-7 7-7-1.500L28 11.500l7-7A12 12 0 0 0 31 4z',
  scale: 'M22 4h4v5h14v4h-2l7 15a8 6 0 0 1-16 0l7-15H26v26h9v4H13v-4h9V13H12l7 15a8 6 0 0 1-16 0l7-15H8V9h14zM11 18l-4.500 10h9zM37 18l-4.500 10h9z',
  box: 'M18 8h12a3 3 0 0 1 3 3v5h10a2 2 0 0 1 2 2v9H29v-3H19v3H3v-9a2 2 0 0 1 2-2h10v-5a3 3 0 0 1 3-3zM19 12v4h10v-4zM3 30h16v4h10v-4h16v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'
};
// Line icons for the app's own buttons, 48 x 48, drawn with a round stroke.
var LINES = {
  house: '<path d="M6 23L24 8l18 15"/><path d="M11 19v22h10V30h6v11h10V19"/>',
  gear: '<circle cx="24" cy="24" r="6"/><circle cx="24" cy="24" r="13"/><path d="M24 4v7M24 37v7M4 24h7M37 24h7M9.900 9.900l4.900 4.900M33.200 33.200l4.900 4.900M9.900 38.100l4.900-4.900M33.200 14.800l4.900-4.900"/>',
  power: '<path d="M24 5v17"/><path d="M14.500 11.500a16 16 0 1 0 19 0"/>',
  bulb: '<path d="M18 35h12M20 41h8M17 29a12 12 0 1 1 14 0c-1.500 1.200-2 2.500-2 4H19c0-1.500-.500-2.800-2-4z"/>',
  shield: '<path d="M24 5l16 6v11c0 10-7 17-16 21C15 39 8 32 8 22V11z"/><path d="M17 24l5 5 9-10"/>',
  cal: '<rect x="7" y="10" width="34" height="31" rx="4"/><path d="M7 19h34M16 6v8M32 6v8M15 27h4M22 27h4M29 27h4M15 33h4M22 33h4"/>',
  sound: '<path d="M8 19h7l10-8v26l-10-8H8z"/><path d="M31 18a8 8 0 0 1 0 12M35 13a15 15 0 0 1 0 22"/>',
  palette: '<path d="M24 6a18 18 0 1 0 0 36c3 0 4-2 3-4.500s0-4.500 3-4.500h4a8 8 0 0 0 8-8C42 14 34 6 24 6z"/><circle cx="15" cy="22" r="2.500"/><circle cx="21" cy="14" r="2.500"/><circle cx="30" cy="15" r="2.500"/>',
  search: '<circle cx="21" cy="21" r="12"/><path d="M30 30l11 11"/>',
  info: '<circle cx="24" cy="24" r="18"/><path d="M24 22v11M24 15v1"/>'
};
function icon(n) {
  if (LINES[n]) return '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round">' + LINES[n] + '</g></svg>';
  if (n === 'cycle') return '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><circle cx="11" cy="32" r="8.500"/><circle cx="37" cy="32" r="8.500"/><path d="M11 32l7-14h13L22 32zM22 32l-6.500-20M12 12h7M37 32L30 11h6"/></g></svg>';
  return '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="' + ICONS[n] + '"/></svg>';
}
