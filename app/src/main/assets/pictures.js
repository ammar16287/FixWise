// Step pictures, drawn as simple diagrams so they work offline. Each one is 320 x 180.
// A step in guides.js shows one with a line under it:  ~ id | caption
// Colours and line styles are classes in style.css (.pic). Yellow marks the part you work on, blue arrows show a movement.
// Many pictures move like a short looping GIF (SVG animation). Frame 0 is always a complete picture,
// because app.js stops every picture on frame 0 when the phone is set to reduce motion.
var PICS = (function () {
  function t(x, y, s, c) { return '<text x="' + x + '" y="' + y + '"' + (c ? ' class="' + c + '"' : '') + '>' + s + '</text>'; }
  function p(c, d) { return '<path class="' + c + '" d="' + d + '"/>'; }
  function pa(c, d, a) { return '<path class="' + c + '" d="' + d + '">' + a + '</path>'; }
  function r(c, x, y, w, h, rx) { return '<rect class="' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function o(c, x, y, rad) { return '<circle class="' + c + '" cx="' + x + '" cy="' + y + '" r="' + rad + '"/>'; }
  function n(x, y, k) { return o('y', x, y, 11) + t(x, y + 5, k, 'tm'); }
  function ok(x, y) { return p('gk', 'M' + (x - 8) + ' ' + y + 'l5 6 11-12'); }
  function no(x, y) { return p('r', 'M' + (x - 7) + ' ' + (y - 7) + 'l14 14m0-14l-14 14'); }
  function hex(x, y, s, c) { var h = s * 0.866; return p(c || 'm', 'M' + (x - s) + ' ' + y + 'l' + s / 2 + ' ' + -h + 'h' + s + 'l' + s / 2 + ' ' + h + 'l' + -s / 2 + ' ' + h + 'h' + -s + 'z'); }
  function plug(x, tip) {
    var s = r('w', x - 10, 14, 20, 50, 4) + r('m', x - 18, 64, 36, 18) + r('m', x - 12, 82, 24, 42);
    for (var i = 88; i < 124; i += 6) s += p('s', 'M' + (x - 12) + ' ' + i + 'h24');
    return s + r(tip, x - 5, 124, 10, 12) + r('k', x - 1.5, 136, 3, 6) + p('s', 'M' + (x + 10) + ' 124v24h-12');
  }

  // ---- movement
  var LOOP = ' repeatCount="indefinite"';
  function g(c, a) { return '<g>' + c + (a || '') + '</g>'; }
  function at(type, vals, keys, d, more) { return '<animateTransform attributeName="transform" type="' + type + '" values="' + vals + '"' + (keys ? ' keyTimes="' + keys + '"' : '') + ' dur="' + d + 's"' + LOOP + (more || '') + '/>'; }
  function an(attr, vals, keys, d, more) { return '<animate attributeName="' + attr + '" values="' + vals + '"' + (keys ? ' keyTimes="' + keys + '"' : '') + ' dur="' + d + 's"' + LOOP + (more || '') + '/>'; }
  // Move by dx, dy, hold, and come back.
  function mv(dx, dy, d) { return at('translate', '0 0;' + dx + ' ' + dy + ';' + dx + ' ' + dy + ';0 0', '0;.35;.65;1', d || 3); }
  // Turn by a degrees around x, y, hold, and turn back.
  function turn(a, x, y, d) { var c = ' ' + x + ' ' + y; return at('rotate', '0' + c + ';' + a + c + ';' + a + c + ';0' + c, '0;.35;.65;1', d || 3); }
  // Keep turning round (a = 360 clockwise, -360 anticlockwise).
  function spin(a, x, y, d) { return at('rotate', '0 ' + x + ' ' + y + ';' + a + ' ' + x + ' ' + y, '', d || 3); }
  function swing(a, x, y, d) { var c = ' ' + x + ' ' + y; return at('rotate', '0' + c + ';' + a + c + ';0' + c + ';' + -a + c + ';0' + c, '0;.25;.5;.75;1', d || 2); }
  // Part i of n: everything shows on frame 0, then it fades and the parts come back one by one.
  function seq(i, k, d) { var s = 0.12 + 0.7 * i / k; return an('opacity', '1;.12;.12;1;1', '0;.08;' + s.toFixed(3) + ';' + (s + 0.04).toFixed(3) + ';1', d || 6); }
  // Drift away and fade, like a bubble, a drop or dust.
  function fly(dx, dy, d, b) { var w = b ? ' begin="' + b + 's"' : ''; return at('translate', '0 0;' + dx + ' ' + dy, '', d, w) + an('opacity', '1;0', '', d, w); }
  function march(k, d) { return an('stroke-dashoffset', '0;' + -k, '', d || 1); }
  function blink(d) { return an('opacity', '1;.15;1', '0;.5;1', d || 1.6); }
  // A countdown ring for "hold for N seconds".
  function ring(x, y, rad, label, d) {
    var c = (2 * Math.PI * rad).toFixed(1);
    return o('ring', x, y, rad) + '<circle class="ringy" cx="' + x + '" cy="' + y + '" r="' + rad + '" stroke-dasharray="' + c + '" transform="rotate(-90 ' + x + ' ' + y + ')">' +
      an('stroke-dashoffset', '0;' + c, '', d || 4) + '</circle>' + t(x, y + 5, label, 'tm');
  }

  return {
    // ---- car
    jump: r('m', 20, 62, 100, 56, 4) + r('k', 36, 52, 16, 10) + r('k', 88, 52, 16, 10) + t(44, 92, '+', 'big tm tr') + t(96, 92, '−', 'big tm') + t(70, 112, 'FLAT', 'tm') +
      r('m', 200, 62, 100, 56, 4) + r('k', 216, 52, 16, 10) + r('k', 268, 52, 16, 10) + t(224, 92, '+', 'big tm tr') + t(276, 92, '−', 'big tm') + t(250, 112, 'GOOD', 'tm') +
      r('m', 20, 140, 110, 30, 4) + t(28, 160, 'Engine metal', 'sm') + o('y', 120, 155, 6) + no(96, 36) +
      g(n(24, 40, 1), seq(0, 4)) + g(p('cr', 'M44 52C44 8 224 8 224 52') + n(204, 40, 2), seq(1, 4)) + g(n(300, 40, 3), seq(2, 4)) +
      g(p('ck', 'M276 52C318 52 318 162 262 162L126 156') + n(146, 136, 4), seq(3, 4)),
    terminals: r('m', 70, 80, 180, 72, 5) + t(115, 122, '−', 'huge tm') + t(205, 122, '+', 'huge tm tr') +
      g(r('k', 105, 66, 20, 14), at('translate', '0 0;0 -16;0 -16;0 0', '0;.15;.85;1', 6)) +
      g(r('rf', 195, 66, 20, 14), at('translate', '0 0;0 0;0 -16;0 -16;0 0;0 0', '0;.3;.45;.6;.7;1', 6)) +
      t(115, 26, 'Off 1st', 'tm') + t(115, 44, 'On last', 'tm') + t(205, 26, 'Off 2nd', 'tm tr') + t(205, 44, 'On 1st', 'tm tr') +
      t(160, 172, 'Scrub posts with baking soda water', 'tm sm'),
    coolant: r('q0', 110, 40, 100, 124, 12) +
      '<rect class="q" x="111" y="95" width="98" height="68" rx="10">' + an('y', '95;130;130;95;95', '0;.05;.25;.7;1', 6) + an('height', '68;33;33;68;68', '0;.05;.25;.7;1', 6) + '</rect>' +
      r('s', 110, 40, 100, 124, 12) + r('y', 138, 26, 44, 14, 4) +
      p('s', 'M200 72h22M200 128h22') + t(228, 77, 'MAX') + t(228, 133, 'MIN') +
      p('gl', 'M96 72h-8v56h8') + t(82, 96, 'Keep it', 'te tg') + t(82, 114, 'in here', 'te tg') + t(160, 16, 'Open the cap only when cold', 'tm tr'),
    brakefluid: r('q0', 110, 40, 100, 120, 12) + r('oil', 111, 136, 98, 23, 10) + r('s', 110, 40, 100, 120, 12) + r('m', 138, 26, 44, 14, 4) +
      p('s', 'M200 72h22M200 120h22') + t(228, 77, 'MAX') + t(228, 125, 'MIN') + t(160, 16, 'Brake fluid tank', 'tm') +
      g(t(98, 140, 'Below MIN:', 'te tr') + t(98, 158, 'look for a leak', 'te tr sm'), blink(2)),
    pads: t(80, 20, 'Good pad', 'tm tg') + r('k', 36, 56, 10, 72) + r('y', 46, 60, 50, 64) + r('m', 96, 32, 14, 120) + p('a2', 'M48 46h46') + t(72, 172, 'Thick: fine', 'tm tg') +
      t(240, 20, 'Worn pad', 'tm tr') + r('k', 222, 56, 10, 72) + r('y', 232, 60, 8, 64) + r('m', 240, 32, 14, 120) + p('a2', 'M231 46h10') + t(240, 172, 'Under 3 mm: replace', 'tm tr') +
      t(262, 100, 'disc', 'sm'),
    fuse: r('m', 66, 100, 14, 44, 2) + r('m', 100, 100, 14, 44, 2) + r('y', 54, 28, 72, 78, 8) + r('w', 64, 40, 52, 40, 4) + p('wire', 'M72 70V60h12v12h12V58h12v12') + t(90, 98, '15 A', 'tm sm') +
      r('m', 206, 100, 14, 44, 2) + r('m', 240, 100, 14, 44, 2) + r('y', 194, 28, 72, 78, 8) + r('w', 204, 40, 52, 40, 4) + p('wire', 'M212 70V60h12v6M236 64v8h12V58') + o('k', 230, 64, 4) + t(230, 98, '15 A', 'tm sm') +
      t(90, 162, 'Good', 'tm tg') + g(t(230, 162, 'Blown: gap', 'tm tr'), blink(2)) + t(160, 178, 'Replace with the same amp number only', 'tm sm'),
    jack: p('s', 'M10 162H310') + o('k', 70, 140, 22) + o('m', 70, 140, 8) + r('m', 164, 154, 32, 8, 2) +
      g(p('w', 'M20 112L58 78H214L268 108V132H20Z') + p('m', 'M70 84H130V104H62Z') + p('m', 'M140 84H206L236 104H140Z') + r('m', 176, 132, 8, 24) + p('y', 'M172 132h16l-8-7z') +
        o('k', 226, 140, 22) + o('m', 226, 140, 8), at('translate', '0 0;0 -9;0 -9;0 0', '0;.4;.8;1', 4)) +
      p('a', 'M292 156V116') + t(10, 24, 'Jack only at the point', 'sm') + t(10, 40, 'shown in your manual', 'sm') + t(310, 178, 'Lift until the tyre just clears the ground', 'te sm'),
    loosen: o('m', 110, 95, 60) + o('w', 110, 95, 40) +
      g(o('m', 110, 95, 26) + r('m', 132, 86, 130, 18, 9) + hex(110, 95, 15, 'y') + p('s', 'M100 95h20'), turn(-25, 110, 95, 3)) +
      p('a', 'M176 40A76 76 0 0 0 62 30') + t(310, 140, 'Anticlockwise', 'te') + t(310, 158, 'half a turn', 'te sm') + t(10, 176, 'Wheel still on the ground', 'sm'),
    star: o('k', 100, 95, 72) + o('m', 100, 95, 46) + o('w', 100, 95, 12) +
      p('d', 'M100 67L116.500 117.700L73.400 86.300H126.600L83.500 117.700Z') +
      hex(100, 67, 6) + hex(116.5, 117.7, 6) + hex(73.4, 86.3, 6) + hex(126.6, 86.3, 6) + hex(83.5, 117.7, 6) +
      g(n(100, 37, 1), seq(0, 5, 7)) + g(n(130, 138, 2), seq(1, 5, 7)) + g(n(48, 77, 3), seq(2, 5, 7)) + g(n(152, 77, 4), seq(3, 5, 7)) + g(n(70, 138, 5), seq(4, 5, 7)) +
      t(190, 70, 'Tighten in a star:') + t(190, 92, '1, 2, 3, 4, 5') + t(190, 124, 'Snug first,', 'sm') + t(190, 142, 'then firm', 'sm'),
    bubbles: r('k', 20, 40, 280, 90, 16) + p('tread', 'M50 40v90M100 40v90M150 40v90M200 40v90M250 40v90M20 85h280') + o('m', 172, 70, 8) +
      g(o('w', 186, 60, 6), fly(8, -24, 2)) + g(o('w', 162, 58, 5), fly(-6, -22, 2, 0.7)) + g(o('w', 182, 80, 4), fly(10, -34, 2, 1.3)) +
      p('a', 'M206 30Q196 34 194 44') + t(310, 24, 'Bubbles = leak', 'te') + t(160, 160, 'Leave a nail in. Drive slowly to a tyre shop.', 'tm sm'),
    gauge: p('k', 'M0 150Q160 122 320 150V180H0Z') + r('m', 84, 104, 12, 32, 3) + r('m', 80, 84, 20, 22, 4) + p('hosethin', 'M90 84Q90 56 156 70') +
      o('w', 200, 74, 46) + p('s', 'M164 74h8M172 46l6 6M200 36v8M228 46l-6 6M236 74h-8') + t(200, 108, 'bar / psi', 'tm sm') +
      g(p('needle', 'M200 74L176 92'), at('rotate', '0 200 74;120 200 74;120 200 74;0 200 74', '0;.5;.85;1', 4)) + o('k', 200, 74, 4) +
      t(10, 24, 'Pump to the number', 'sm') + t(10, 40, 'in the manual or door', 'sm'),
    tyresize: r('k', 20, 30, 280, 74, 12) + t(160, 80, '195 / 65  R 15', 'huge tm wt') +
      p('s', 'M84 108v20M160 108v20M228 108v20') + t(84, 146, 'Width', 'tm') + t(84, 164, 'in mm', 'tm sm') + t(160, 146, 'Height', 'tm') + t(160, 164, '% of width', 'tm sm') +
      t(240, 146, 'Wheel', 'tm') + t(240, 164, 'in inches', 'tm sm'),

    // ---- motorbike
    killswitch: r('m', 30, 40, 100, 90, 8) + t(80, 60, 'OFF', 'tm sm') + t(80, 124, 'RUN', 'tm sm') + r('w', 70, 66, 20, 40, 4) +
      g(r('y', 66, 88, 28, 16, 4), at('translate', '0 0;0 0;0 -20;0 -20;0 0;0 0', '0;.1;.2;.55;.65;1', 4)) + t(80, 160, 'Kill switch: RUN', 'tm') +
      o('m', 230, 84, 30) + t(230, 42, 'OFF', 'tm sm') + t(268, 89, 'ON', 'sm') + t(230, 136, 'RES', 'tm sm') +
      g(r('y', 226, 80, 40, 8, 4), at('rotate', '0 230 84;0 230 84;-90 230 84;-90 230 84;0 230 84;0 230 84', '0;.1;.2;.55;.65;1', 4)) + o('k', 230, 84, 6) + t(230, 160, 'Fuel tap: ON', 'tm'),
    plug: plug(90, 'tan') + plug(230, 'k') + o('k', 252, 140, 4) + o('k', 258, 130, 3) + t(90, 168, 'Light brown: good', 'tm tg') + t(230, 162, 'Black or wet:', 'tm tr') + t(230, 178, 'clean or replace', 'tm tr sm'),
    chainoil: o('m', 70, 100, 22) + o('m', 240, 95, 45) + pa('chain', 'M70 78L240 50A45 45 0 0 1 240 140L70 122A22 22 0 0 1 70 78', march(10, 0.8)) +
      p('y', 'M140 70h20v14l-6 10h-8l-6-10z') + g(o('y', 150, 102, 4), fly(0, 16, 1.2)) + g(o('y', 150, 102, 4), fly(0, 16, 1.2, 0.6)) + t(110, 36, 'Oil the inside', 'tm') +
      p('a', 'M296 68A62 62 0 0 1 268 150') + t(240, 170, 'Turn the wheel by hand', 'tm sm'),
    slack: p('ghost', 'M40 90Q160 50 280 90') + p('ghost', 'M40 90Q160 130 280 90') +
      pa('chain', 'M40 90Q160 90 280 90', an('d', 'M40 90Q160 90 280 90;M40 90Q160 50 280 90;M40 90Q160 130 280 90;M40 90Q160 90 280 90', '0;.3;.7;1', 4)) + o('m', 40, 90, 8) + o('m', 280, 90, 8) +
      r('y', 150, 34, 12, 110) + p('s', 'M150 50h6M150 70h6M150 90h6M150 110h6M150 130h6') + p('a2', 'M178 74v32') +
      t(140, 26, 'Up and down:', 'te') + t(140, 44, '25 to 35 mm', 'te') + t(40, 160, 'Measure in the middle of the lower run', 'sm'),
    marks: t(80, 22, 'Left side', 'tm') + t(240, 22, 'Right side', 'tm') +
      r('m', 20, 50, 120, 40, 6) + r('w', 50, 62, 80, 16, 8) + p('s', 'M60 96v12M74 96v12M88 96v12M102 96v12M116 96v12') + g(hex(96, 70, 11, 'y') + p('rl', 'M96 84v28'), mv(14, 0, 4)) +
      r('m', 180, 50, 120, 40, 6) + r('w', 210, 62, 80, 16, 8) + p('s', 'M220 96v12M234 96v12M248 96v12M262 96v12M276 96v12') + g(hex(256, 70, 11, 'y') + p('rl', 'M256 84v28'), mv(14, 0, 4)) +
      t(160, 146, 'Same mark on both sides', 'tm tg') + t(160, 166, 'keeps the wheel straight', 'tm sm'),
    drum: r('m', 10, 30, 120, 14, 7) + p('ghostw', 'M112 46L30 74') + g(p('w', 'M112 46L24 98l8 8L118 56z'), turn(12, 115, 50, 2.5)) + p('a2', 'M18 82l-4 12') + t(24, 130, 'About 20 mm', 'sm') + t(24, 146, 'free play', 'sm') +
      o('m', 236, 118, 44) + t(226, 152, 'Drum', 'tm sm') + p('s', 'M236 118L272 52') + p('s', 'M150 52H262') + g(hex(272, 52, 10, 'y'), turn(120, 272, 52, 2.5)) +
      p('a', 'M290 38A20 20 0 0 1 290 68') + t(232, 30, 'Turn the nut in', 'tm'),
    airfilter: r('y', 30, 34, 110, 70, 8) + o('k', 50, 52, 3) + o('k', 80, 64, 3) + o('k', 110, 50, 3) + o('k', 64, 86, 3) + o('k', 100, 88, 3) + o('k', 124, 74, 3) +
      t(85, 128, 'Foam: wash,', 'tm') + t(85, 146, 'dry, oil lightly', 'tm sm') +
      r('w', 180, 34, 110, 70, 4) + p('s', 'M180 69l11-30 11 60 11-60 11 60 11-60 11 60 11-60 11 60 11-60 11 30') + t(235, 128, 'Paper: tap out', 'tm') + t(235, 146, 'or replace', 'tm sm'),

    // ---- bicycle
    levers: p('spoke', 'M160 260L85 108M160 260L134 92M160 260L186 92M160 260L235 108') +
      p('tyre', 'M47.500 105.900A175 175 0 0 1 272.500 105.900') + p('rim', 'M58.400 119A158 158 0 0 1 261.600 119') +
      '<g transform="rotate(-14 160 240)">' + r('y', 154, 70, 12, 80, 6) + '</g><g transform="rotate(14 160 240)">' + g(r('y', 154, 70, 12, 80, 6), turn(-20, 160, 74, 3)) + '</g>' +
      p('a', 'M238 64Q262 92 246 126') + t(8, 22, '1 Hook a lever under') + t(8, 40, 'the tyre edge', 'sm') + t(312, 22, '2 Pull it down,', 'te') + t(312, 40, 'clip it to a spoke', 'te sm'),
    bowl: p('q', 'M40 80H280A120 80 0 0 1 40 80z') + p('s', 'M30 80H290') + p('tube', 'M60 96Q160 140 260 96') +
      g(o('w', 168, 104, 5), fly(4, -60, 2)) + g(o('w', 168, 104, 4), fly(-4, -56, 2, 0.6)) + g(o('w', 168, 104, 5), fly(6, -64, 2, 1.2)) +
      p('a', 'M232 30Q198 36 182 52') + t(236, 30, 'Bubbles show', 'sm') + t(236, 46, 'the hole', 'sm'),
    valve: r('k', 20, 140, 280, 30, 6) + r('m', 148, 70, 24, 70, 3) + p('s', 'M148 84h24M148 96h24M148 108h24') + r('y', 154, 56, 12, 14, 2) + p('drop', 'M160 40q-8 10 0 16q8-6 0-16z') +
      g(o('w', 162, 46, 4), fly(6, -32, 1.6)) + g(o('w', 158, 46, 3), fly(-6, -28, 1.6, 0.8)) +
      t(136, 90, 'A drop of water', 'te sm') + t(136, 106, 'on the valve', 'te sm') + t(186, 90, 'Bubbles?', 'tr') + t(186, 108, 'Tighten the core', 'sm') + t(186, 124, 'or change the tube', 'sm'),
    direction: o('k', 100, 92, 74) + o('w', 100, 92, 58) + g(p('spoke', 'M100 34V150M42 92H158M59 51L141 133M141 51L59 133') + o('m', 100, 92, 8), spin(360, 100, 92, 4)) +
      p('wa', 'M78 28Q100 22 122 28M113 22l9 6-9 5') + t(190, 40, 'Rolling direction') + t(190, 62, 'The arrow on the', 'sm') + t(190, 78, 'tyre points the way', 'sm') + t(190, 94, 'the wheel turns', 'sm'),
    barrel: r('m', 0, 40, 320, 16, 8) + r('m', 176, 34, 30, 28, 5) + p('w', 'M204 60L292 128l-10 10L190 66z') +
      r('y', 148, 62, 26, 22, 4) + g(p('s', 'M156 62v22M164 62v22'), at('translate', '0 0;8 0', '', 0.8)) + p('cable', 'M150 74C110 80 80 120 60 170') +
      p('a', 'M130 108A26 26 0 0 0 176 104') + t(20, 26, 'Turn the barrel outward a few turns', 'sm'),
    padline: o('k', 160, 52, 32) + p('m', 'M134 82H186L178 150H142Z') + g(r('y', 114, 90, 18, 26, 3) + p('s', 'M114 103H70'), mv(5, 0, 2.5)) + r('rx', 192, 46, 18, 26, 3) + p('s', 'M210 59H250') +
      ok(60, 104) + t(60, 136, 'Rim only', 'tm tg') + no(264, 58) + t(260, 96, 'Never on', 'tm tr') + t(260, 114, 'the tyre', 'tm tr') + t(160, 172, 'Same gap on both sides', 'tm sm'),
    gears: o('m', 90, 80, 56) + o('s', 90, 80, 46) + o('s', 90, 80, 36) + o('s', 90, 80, 26) + o('k', 90, 80, 8) +
      p('m', 'M120 120l40-14 18 36-40 18z') + o('w', 132, 150, 8) + o('w', 168, 134, 8) + r('y', 176, 96, 30, 16, 4) + p('cable', 'M206 104H320') +
      p('a', 'M190 88A14 14 0 0 1 204 76') + t(212, 30, 'Slow to climb:', 'sm') + t(212, 48, 'turn out ½') + t(212, 140, 'Jumps too far:', 'sm') + t(212, 158, 'turn in ½'),
    chainwear: (function () { var s = r('w', 20, 52, 280, 22, 3), i; for (i = 0; i <= 12; i++) s += p('s', 'M' + (30 + i * 21.5) + ' 52v' + (i % 6 ? 8 : 14));
      s += p('chainl', 'M30 36H288'); for (i = 0; i <= 24; i++) s += o('k', 30 + i * 10.75, 36, 3.5);
      return s + t(30, 92, '0', 'tm sm') + t(288, 92, '12 in', 'tm sm'); })() +
      r('w', 30, 112, 116, 48, 4) + p('s', 'M70 112v20M100 112v20') + o('k', 70, 104, 6) + t(70, 150, '12', 'tm sm') + ok(124, 132) +
      r('w', 180, 112, 116, 48, 4) + p('s', 'M210 112v20M240 112v20') + o('k', 252, 104, 6) + t(240, 150, '12⅛', 'tm sm') + no(278, 134) + t(88, 178, 'Pin on 12: fine', 'tm tg') + t(238, 178, 'Past 12⅛: replace', 'tm tr'),
    qr: p('fork', 'M80 100L104 14') + o('w', 80, 100, 14) + p('lever', 'M74 104L24 120') + t(70, 150, 'Open', 'tm') +
      p('fork', 'M220 100L244 14') + o('w', 220, 100, 14) + g(p('lever', 'M226 92Q232 60 228 30'), turn(-70, 220, 100, 4)) + ok(276, 96) + t(240, 150, 'Closed, firm', 'tm tg') + t(240, 168, 'leaves a mark on your palm', 'tm sm'),
    spokes: p('rim', 'M0 50Q100 0 220 30') + p('spoke', 'M100 178L20 40M100 178L50 30M100 178L190 28') +
      g(p('spokey', 'M96 178L76 26'), mv(5, 0, 1.4)) + g(p('spokey', 'M104 178L124 24'), mv(-5, 0, 1.4)) + p('rl', 'M100 178L160 23') + r('rf', 146, 60, 12, 8, 2) + o('m', 100, 178, 12) +
      t(310, 110, 'Squeeze pairs', 'te') + t(310, 128, 'A loose one is soft:', 'te sm') + t(310, 144, 'mark it', 'te tr'),
    stem: p('d', 'M160 20V178') + r('k', 150, 100, 20, 78, 10) +
      g(r('m', 24, 52, 272, 14, 7) + r('m', 144, 44, 32, 64, 6) + o('y', 184, 82, 6) + o('y', 184, 98, 6) + p('s', 'M160 76h14v-14'), turn(8, 160, 76, 4)) +
      t(196, 88, 'Tighten in turns') + t(196, 106, 'left, right, left', 'sm') + t(8, 130, 'Bars square', 'sm') + t(8, 146, 'to the wheel', 'sm'),

    // ---- phone
    port: r('k', 30, 30, 260, 90, 18) + r('w', 100, 58, 120, 34, 17) + r('gold', 122, 70, 76, 10, 3) +
      p('lint', 'M110 86q6-6 12 0t12 0M188 86q6-6 12 0') + g(p('pick', 'M314 168L206 86l4-6z'), mv(-8, 4, 1.6)) +
      t(16, 146, 'Lift fluff with a dry wooden toothpick', 'sm') + t(16, 168, 'Never scrape the gold contacts', 'tr'),
    cable: g(r('m', 20, 44, 50, 34, 6) + p('s', 'M20 52h-10M20 70h-10') + p('cabley', 'M70 61H240') + r('k', 240, 36, 40, 52, 6) + r('w', 245, 42, 30, 40, 2) + ok(298, 62) + t(76, 50, 'old plug + new cable', 'sm'), seq(0, 2, 5)) +
      g(r('y', 20, 114, 50, 34, 6) + p('s', 'M20 122h-10M20 140h-10') + p('cable', 'M70 131H240') + r('k', 240, 106, 40, 52, 6) + r('w', 245, 112, 30, 40, 2) + no(298, 132) + t(76, 120, 'new plug + old cable', 'sm'), seq(1, 2, 5)) +
      t(160, 176, 'Charges in one test only? The other part is bad.', 'tm sm'),
    dry: o('w', 70, 80, 40) + g(p('m', 'M70 80l-8-34a34 34 0 0 1 16 0zM70 80l34 8a34 34 0 0 1-8 15zM70 80l-28 22a34 34 0 0 1-8-15z'), spin(360, 70, 80, 0.8)) + p('s', 'M70 120v40M44 160h52') +
      g(p('a', 'M122 64h50') + p('a', 'M122 84h50') + p('a', 'M122 104h50'), at('translate', '-6 0;6 0', '', 0.8)) +
      r('k', 196, 26, 44, 120, 8) + r('w', 202, 34, 32, 100, 3) + r('y', 210, 146, 16, 6, 2) + g(p('drop', 'M218 154q-5 8 0 12q5-4 0-12z'), fly(0, 14, 1.4)) +
      t(256, 100, 'Port', 'sm') + t(256, 116, 'down', 'sm') + t(10, 22, 'No hair dryer, no rice', 'tr'),
    restart: r('k', 96, 14, 80, 154, 12) + r('w', 102, 26, 68, 130, 4) + r('m', 176, 40, 6, 22, 2) + g(r('y', 176, 66, 6, 22, 2) + r('y', 176, 104, 6, 26, 2), blink(1)) +
      p('s', 'M186 77h22M186 117h22') + t(214, 82, 'Volume down') + t(214, 122, 'Power') +
      ring(46, 64, 26, '20 s', 5) + t(46, 118, 'Hold both', 'tm') + t(46, 136, 'together', 'tm sm'),
    tape: r('k', 100, 8, 120, 164, 14) + r('w', 108, 22, 104, 136, 4) + p('crack', 'M116 40l22 18-8 12 26 14-6 16 34 12M152 84l-14 30') +
      g(r('tape', 104, 46, 112, 70, 3), an('opacity', '1;0;0;1;1', '0;.02;.3;.6;1', 4)) +
      t(10, 60, 'Clear tape', 'sm') + t(10, 76, 'over the crack', 'sm') + t(310, 140, 'Back up', 'te sm') + t(310, 156, 'today', 'te sm'),
    speaker: r('k', 20, 40, 280, 80, 18) + r('w', 130, 68, 60, 22, 11) + o('w', 50, 79, 4) + o('w', 62, 79, 4) + o('w', 74, 79, 4) + o('w', 86, 79, 4) + o('w', 98, 79, 4) + o('w', 230, 79, 4) +
      g(r('w', 40, 50, 80, 12, 4) + p('bristle', 'M48 62v10M56 62v10M64 62v10M72 62v10M80 62v10M88 62v10M96 62v10M104 62v10M112 62v10') + r('wood', 120, 52, 120, 8, 4), at('translate', '0 0;30 0;0 0', '0;.5;1', 1.2)) +
      t(10, 148, 'Brush across the holes, dry and soft', 'sm') + t(10, 168, 'No pins or needles', 'tr'),

    // ---- laptop
    charger: r('w', 10, 50, 50, 70, 6) + o('k', 27, 78, 3) + o('k', 43, 78, 3) + g(r('m', 58, 70, 22, 18, 3), mv(6, 0, 2)) + p('cable', 'M80 79Q110 79 120 100') + r('m', 120, 90, 70, 40, 6) +
      p('cable', 'M190 110Q240 110 250 70Q256 50 270 50') + g(r('y', 266, 44, 18, 12, 3), mv(6, 0, 2)) + r('m', 286, 26, 34, 60, 4) +
      g('<circle class="rx" cx="230" cy="104" r="14"/>', blink(1.2)) + t(10, 24, 'Push both ends in firmly') + t(160, 162, 'Cuts or burn marks? Stop using it.', 'tm tr sm'),
    monitor: r('k', 20, 60, 90, 60, 6) + r('w', 26, 66, 78, 48, 2) + r('k', 30, 70, 70, 40, 2) + p('m', 'M10 120H120L112 130H18Z') + p('cable', 'M120 124Q170 150 196 118') +
      r('k', 190, 30, 120, 84, 6) + g(r('sky', 198, 38, 104, 68, 2) + p('hill', 'M198 106l30-30 20 18 16-12 38 24z') + o('y', 280, 54, 8), blink(2.4)) + p('s', 'M250 114v20M230 134h40') +
      t(10, 24, 'Laptop screen black?', 'sm') + t(310, 160, 'Picture here? The laptop', 'te sm') + t(310, 176, 'screen or its cable is faulty', 'te sm'),
    powerhold: r('w', 110, 40, 200, 120, 8) + p('keyline', 'M126 80h168M126 100h168M126 120h168M126 140h168') + g(o('y', 286, 58, 9), blink(1)) +
      ring(52, 78, 30, '30 s', 5) + t(52, 132, 'Hold power', 'tm') + t(52, 150, '30 seconds', 'tm sm') + t(10, 176, 'Charger and battery out first', 'tr sm'),
    tent: r('towel', 20, 150, 280, 16, 3) + p('w', 'M160 46L66 150h12L160 60z') + p('w', 'M160 46L254 150h-12L160 60z') + r('k', 152, 40, 16, 10, 3) +
      g(p('drop', 'M120 112q-5 8 0 12q5-4 0-12z'), fly(0, 22, 1.5)) + g(p('drop', 'M200 112q-5 8 0 12q5-4 0-12z'), fly(0, 22, 1.5, 0.7)) + t(160, 106, 'Keys', 'tm sm') + t(160, 122, 'face down', 'tm sm') +
      t(10, 28, 'Upside down like a tent', 'sm') + t(310, 28, '24 hours', 'te'),
    keys: (function () { var s = '', i, j; for (j = 0; j < 3; j++) for (i = 0; i < 7; i++) s += r(i === 2 && j === 1 ? 'y' : 'w', 20 + i * 42, 50 + j * 36, 36, 30, 5); return s; })() +
      g(p('bud', 'M190 24L142 82') + '<ellipse class="w" cx="140" cy="86" rx="5" ry="9" transform="rotate(40 140 86)"/>', mv(5, -6, 1)) +
      t(310, 24, 'Damp cotton bud', 'te sm') + t(310, 40, 'around the key', 'te sm') + t(10, 178, 'Laptop off. Let it dry 10 minutes.', 'sm'),
    fnkey: g(r('y', 30, 40, 90, 70, 8) + t(75, 84, 'Fn', 'tm big'), seq(0, 2, 4)) + t(160, 86, '+', 'tm huge') +
      g(r('y', 200, 40, 90, 70, 8) + r('s', 222, 54, 46, 30, 4) + p('s', 'M222 74h46M245 74v10') + p('r', 'M216 92L274 50'), seq(1, 2, 4)) +
      t(160, 146, 'Press together to unlock the touchpad', 'tm sm') + t(160, 164, 'The picture on the key differs by model', 'tm sm'),
    vents: r('m', 10, 92, 200, 34, 6) + p('s', 'M190 98v22M180 98v22M170 98v22M160 98v22M150 98v22') + r('k', 10, 82, 200, 10, 3) +
      g(o('dust', 170, 104, 4), fly(-20, -40, 1.4)) + g(o('dust', 156, 112, 3), fly(-30, -30, 1.4, 0.5)) + g(o('dust', 184, 110, 3), fly(-10, -44, 1.4, 0.9)) +
      r('y', 262, 70, 34, 70, 6) + r('k', 268, 58, 22, 12, 3) + p('s', 'M268 64H244') + g(p('a', 'M240 64Q222 72 208 100'), blink(0.7)) +
      t(10, 30, 'Short bursts into the vents') + t(10, 50, 'Hold the can upright', 'sm') + t(300, 160, 'Off and unplugged', 'te tr'),
    raise: p('s', 'M10 150H310') + r('m', 220, 128, 50, 22, 3) + p('m', 'M40 150L270 128v-8L40 142z') + p('m', 'M40 142L60 60h8L50 142z') +
      p('a2', 'M290 150v-26') + t(296, 112, '2 to 3 cm', 'te') + t(10, 174, 'On a hard, flat surface. Not a bed or sofa.', 'sm'),

    // ---- TV and router
    lamp: r('w', 20, 50, 70, 80, 8) + o('k', 44, 90, 4) + o('k', 66, 90, 4) + o('m', 55, 90, 22) + p('cable', 'M55 112Q60 160 140 160H200V150') +
      g('<circle class="glowy" cx="200" cy="76" r="44"/>', blink(1.6)) + r('m', 180, 140, 40, 10, 3) + p('s', 'M200 140V90') + p('y', 'M170 90H230L216 50H184Z') +
      t(10, 24, 'Lamp lights? The socket works.', 'sm') + t(310, 178, 'If not: check the breaker', 'te sm'),
    remote: r('k', 20, 80, 120, 34, 10) + o('rf', 30, 97, 5) + o('w', 64, 97, 6) + o('w', 88, 97, 6) + o('w', 112, 97, 6) +
      r('k', 210, 30, 84, 130, 12) + r('w', 218, 44, 68, 104, 4) + o('k', 252, 38, 3) + g(o('glow', 252, 96, 14) + o('w', 252, 96, 5), blink(1)) +
      pa('beam', 'M150 97H200', march(12, 0.6)) + t(252, 176, 'Flash = it works', 'tm tg') + t(20, 140, 'Point at the front', 'sm') + t(20, 156, 'camera, press a key', 'sm'),
    powerreset: r('w', 20, 40, 60, 70, 6) + o('k', 40, 75, 3) + o('k', 60, 75, 3) + g(r('m', 80, 62, 30, 26, 4) + p('cable', 'M110 75H150'), mv(24, 0, 3)) +
      t(50, 140, '1 Unplug,', 'tm') + t(50, 158, 'wait 5 minutes', 'tm sm') +
      r('k', 170, 30, 140, 84, 6) + r('w', 176, 36, 128, 66, 2) + g(o('y', 290, 108, 5), blink(1)) + t(240, 140, '2 Hold its power', 'tm') + t(240, 158, 'button for 20 s', 'tm sm'),
    hdmi: r('k', 20, 30, 170, 110, 6) + r('w', 40, 60, 34, 14, 2) + r('w', 96, 60, 34, 14, 2) + r('w', 152, 60, 30, 14, 2) + t(57, 96, '1', 'tm wt') + t(113, 96, '2', 'tm wt') + t(167, 96, '3', 'tm wt') +
      g(r('y', 230, 58, 40, 18, 3) + r('m', 270, 60, 40, 14), mv(-36, 0, 3)) + t(110, 160, 'HDMI ports on the TV', 'tm sm') + t(250, 110, 'Push in', 'tm') + t(250, 128, 'fully', 'tm'),
    router: r('w', 60, 90, 200, 40, 8) + p('s', 'M90 90L70 30M230 90L250 30') + g(o('led', 110, 110, 5), blink(0.8)) + g(o('led', 140, 110, 5), blink(1.1)) + g(o('led', 170, 110, 5), blink(0.6)) +
      p('cable', 'M260 110Q300 110 300 146') + g(r('m', 290, 146, 20, 16, 3), mv(0, 10, 3)) + t(10, 160, 'Unplug for 30 s, plug in,', 'sm') + t(10, 176, 'then wait 3 minutes', 'sm'),
    routerplace: r('m', 20, 60, 120, 100, 4) + r('w', 40, 124, 80, 24, 6) + no(130, 48) + t(80, 176, 'Shut in a cupboard', 'tm tr sm') +
      p('s', 'M180 64H300') + r('w', 200, 38, 80, 24, 6) + p('s', 'M215 38L208 12M265 38L272 12') +
      g(p('wave', 'M220 82q20 12 40 0'), seq(0, 3, 3)) + g(p('wave', 'M206 98q34 20 68 0'), seq(1, 3, 3)) + g(p('wave', 'M192 114q48 28 96 0'), seq(2, 3, 3)) + t(240, 176, 'High and in the open', 'tm tg sm'),

    // ---- air conditioner
    acfilter: r('w', 20, 50, 280, 80, 14) + p('m', 'M24 50L40 14H280L296 50z') + p('a', 'M160 30Q160 10 180 6') + r('k', 30, 118, 260, 8, 4) +
      g((function () { var s = r('y', 60, 136, 200, 30, 3), i; for (i = 70; i < 260; i += 12) s += p('s', 'M' + i + ' 136v30'); return s + p('s', 'M60 151h200'); })(), mv(0, 10, 3)) +
      p('a', 'M276 132v30') + t(24, 70, '1 Lift the cover', 'sm') + t(24, 104, '2 Slide the filters out', 'sm'),
    acremote: r('k', 110, 6, 100, 170, 16) + r('w', 122, 20, 76, 62, 4) + p('s', 'M134 31v14M127 38h14M129 33l10 10M139 33l-10 10') + t(174, 43, 'COOL', 'tm') + t(156, 74, '24°', 'tm big') +
      g(p('s', 'M184 74v-6M190 74v-10M196 74v-14'), blink(1.2)) + o('m', 140, 106, 10) + o('m', 180, 106, 10) + o('y', 160, 140, 12) +
      t(100, 40, 'Mode:', 'te sm') + t(100, 58, 'Cool', 'te') + t(220, 50, '24 °C') + t(220, 72, 'Fan: high', 'sm') + t(100, 150, 'Doors and', 'te sm') + t(100, 166, 'windows shut', 'te sm'),
    breaker: r('m', 80, 20, 160, 150, 6) + t(160, 52, 'ON', 'tm sm') + t(160, 148, 'OFF', 'tm sm') +
      (function () { var s = '', i; for (i = 0; i < 4; i++) s += r('w', 96 + i * 36, 60, 28, 70, 4) + (i === 2 ? '' : r('k', 102 + i * 36, 70, 16, 18, 3)); return s; })() +
      g(r('y', 174, 70, 16, 18, 3), at('translate', '0 0;0 34;0 34;0 0;0 0', '0;.2;.5;.7;1', 4)) +
      t(72, 90, 'Fully off,', 'te sm') + t(72, 106, 'then on.', 'te sm') + t(72, 122, 'Once only.', 'te tr sm') + t(248, 90, 'Trips again?', 'sm') + t(248, 106, 'Call an', 'sm') + t(248, 122, 'electrician', 'sm'),
    acbutton: r('w', 20, 60, 280, 80, 14) + p('m', 'M24 60L40 24H280L296 60z') + r('k', 30, 128, 260, 6, 3) + g(r('y', 250, 88, 26, 14, 4), blink(1.2)) +
      t(32, 90, 'Lift the cover. Press', 'sm') + t(32, 108, 'the small button once.', 'sm') + t(160, 170, 'Use it until you have a new remote', 'tm sm'),
    fins: r('w', 30, 40, 190, 100, 4) + (function () { var s = '', x; for (x = 40; x < 220; x += 8) s += p('keyline', 'M' + x + ' 46V134'); return s; })() +
      r('y', 256, 70, 34, 70, 6) + r('k', 262, 58, 22, 12, 3) + p('s', 'M262 64H240') +
      g(o('mist', 232, 66, 3), fly(-40, 10, 1.2)) + g(o('mist', 232, 62, 3), fly(-44, -4, 1.2, 0.4)) + g(o('mist', 232, 70, 3), fly(-36, 22, 1.2, 0.8)) +
      t(30, 24, 'Breaker off, then spray the fins', 'sm') + t(30, 164, 'Wait, then run the fan only', 'sm'),
    drainvac: r('wall', 0, 0, 28, 180) + p('pipe', 'M28 40H90Q120 40 140 70L176 124') + pa('suck', 'M300 170Q250 150 196 140', march(12, 0.6)) + r('y', 168, 118, 34, 28, 6) +
      p('a', 'M80 56Q104 62 116 82') + t(40, 108, 'Always downhill,', 'sm') + t(40, 124, 'no loops', 'sm') + t(310, 30, 'Cloth seals the gap', 'te') + p('a', 'M240 38Q214 70 200 110'),

    // ---- clock and watch
    battery: r('m', 50, 70, 220, 44, 6) + p('s', 'M60 76l8 8-8 8 8 8-8 8') + g(r('y', 78, 76, 164, 32, 6) + r('m', 242, 84, 8, 16, 2) + t(160, 98, 'AA', 'tm'), mv(0, -40, 4)) +
      t(70, 62, 'Spring = −', 'tm') + t(250, 62, '+ end here', 'tm') + t(160, 146, 'White or green crust? Clean it with', 'tm sm') + t(160, 164, 'a little vinegar on a cotton bud', 'tm sm'),
    hands: p('glass', 'M30 40H290') + t(300, 36, 'Glass', 'te sm') + r('w', 30, 150, 260, 12) + r('m', 154, 70, 12, 80) +
      p('hand', 'M160 132H60') + p('hand', 'M160 114H260') + p('hand2', 'M160 94H80') + p('a2', 'M200 46v30') + p('a2', 'M236 118v10') +
      t(60, 128, 'hour', 'sm') + t(212, 110, 'minute', 'sm') + t(84, 90, 'second', 'sm') + t(208, 66, 'gap', 'sm') + t(244, 130, 'gap', 'sm') + t(160, 178, 'Dial (side view)', 'tm sm'),
    movement: r('m', 220, 60, 80, 80, 6) + r('k', 120, 92, 100, 8) + r('wood', 190, 64, 8, 92) + hex(170, 96, 9, 'y') + p('hand', 'M134 60V132') +
      p('a2', 'M122 50H218') + t(170, 38, 'Shaft length', 'tm') + t(134, 158, 'Hands', 'tm sm') + t(170, 124, 'Nut', 'tm sm') + t(194, 176, 'Dial', 'tm sm') + t(260, 158, 'Movement', 'tm sm'),
    pendulum: g(p('s', 'M160 4V112') + o('y', 160, 112, 30) + p('s', 'M160 142v18') + hex(160, 162, 8, 'y'), swing(7, 160, 4, 2)) +
      p('a', 'M96 120V72') + t(96, 148, 'Slow?', 'tm') + t(96, 166, 'Raise it', 'tm sm') + p('a', 'M224 72V120') + t(224, 148, 'Fast?', 'tm') + t(224, 166, 'Lower it', 'tm sm'),
    forward: o('w', 100, 92, 72) + p('s', 'M100 26v10M166 92h-10M100 158v-10M34 92h10') + p('hand', 'M100 92H134') +
      g(p('hand', 'M100 92V36'), spin(360, 100, 92, 6)) + o('k', 100, 92, 5) +
      t(186, 50, 'Turn the minute hand', 'sm') + t(186, 68, 'forward only') + t(186, 102, 'Let each chime finish', 'sm') + t(186, 140, 'Never backward', 'tr'),
    springbar: o('m', 80, 90, 60) + o('w', 80, 90, 44) + r('m', 126, 44, 46, 14, 4) + r('m', 126, 122, 46, 14, 4) + r('strap', 150, 60, 170, 60) + p('bar', 'M160 54V126') +
      g(p('tool', 'M260 4L168 60'), mv(-6, 8, 2)) + p('a', 'M188 34Q178 50 172 64') + t(316, 144, 'Push the bar end in,', 'te') + t(316, 162, 'then slide the strap out', 'te sm'),
    lugwidth: o('m', 80, 90, 60) + o('w', 80, 90, 44) + r('m', 126, 44, 50, 14, 4) + r('m', 126, 122, 50, 14, 4) + p('a2', 'M160 62V118') +
      t(186, 86, 'Width between', 'sm') + t(186, 104, 'the lugs, in mm', 'sm') + t(186, 126, 'for example 20 mm', 'tg sm'),

    // ---- fridge
    temps: r('w', 80, 10, 160, 160, 6) + p('s', 'M80 64H240') + r('ice', 90, 18, 140, 38, 3) + p('s', 'M90 120H230') +
      t(160, 44, '−18 °C', 'tm') + t(160, 104, '4 °C', 'tm big') + r('w', 196, 76, 10, 34, 5) + g(r('rf', 199, 90, 4, 18, 2), at('translate', '0 6;0 0', '', 2)) + o('rf', 201, 112, 7) +
      t(70, 40, 'Freezer', 'te sm') + t(70, 100, 'Fridge', 'te sm') + t(250, 124, 'Wait 24 h,', 'sm') + t(250, 140, 'measure', 'sm') + t(250, 156, 'again', 'sm'),
    paper: r('w', 110, 10, 100, 160, 6) + p('s', 'M110 76H210') + r('k', 202, 18, 8, 152) + g(p('paperw', 'M196 96L270 88l6 32-80 6z'), mv(16, 0, 2.5)) + p('a', 'M282 104H312') +
      t(8, 34, 'Close the door', 'sm') + t(8, 50, 'on paper,', 'sm') + t(8, 66, 'then pull', 'sm') + ok(220, 150) + t(236, 148, 'Grips', 'tg') + no(220, 170) + t(236, 176, 'Slides out', 'tr'),
    coils: r('wall', 284, 0, 36, 180) + r('w', 120, 10, 120, 160, 6) + p('coil', 'M244 24h22v14h-22v14h22v14h-22v14h22v14h-22v14h22v14h-22v14h22') + p('a2', 'M244 160H284') +
      t(264, 178, '5–10 cm', 'tm') + t(112, 70, 'Brush and', 'te sm') + t(112, 86, 'vacuum the', 'te sm') + t(112, 102, 'coils', 'te sm') + p('a', 'M100 114Q170 140 240 110'),
    defrost: r('w', 40, 20, 200, 150, 8) + r('ice', 52, 32, 176, 126, 4) + r('w', 66, 46, 148, 98, 2) + p('w', 'M100 110H180L170 136H110Z') + p('q', 'M104 114H176L174 120H106Z') +
      g(p('steam', 'M126 104q-6-10 0-20t0-20M140 104q-6-10 0-20t0-20M154 104q-6-10 0-20t0-20'), at('translate', '0 4;0 -6', '', 2) + an('opacity', '1;.1', '', 2)) +
      p('k', 'M262 40L310 92l-6 6-48-52zM258 36l-6-6') + p('r', 'M250 38L310 98M310 38L250 98') + t(276, 124, 'No knife', 'tm tr'),
    tilt: p('s', 'M10 164H310') + '<g transform="rotate(-2 240 160)">' + r('w', 150, 20, 90, 140, 6) + p('s', 'M150 70H240') + p('door', 'M146 26V156') + '</g>' +
      g(r('y', 146, 154, 16, 10, 2), mv(0, 2, 2)) + r('m', 228, 156, 14, 8, 2) +
      t(10, 40, 'Raise the front', 'sm') + t(10, 56, 'feet a little', 'sm') + t(10, 90, 'The door then', 'sm') + t(10, 106, 'swings shut', 'sm') + t(10, 122, 'by itself', 'sm') + p('a', 'M100 140Q126 160 142 158'),
    drainhole: r('w', 30, 20, 260, 140, 6) + p('s', 'M60 120L160 140 260 120') + o('k', 160, 140, 5) + g(p('bud', 'M160 140L250 60') + r('w', 244, 50, 16, 14, 7), mv(10, -9, 2)) +
      p('a', 'M110 54Q146 70 156 126') + t(40, 44, 'Drain hole at the back', 'sm') + t(160, 176, 'Clear it gently', 'tm'),
    driptray: p('s', 'M10 164H310') + r('w', 140, 10, 160, 140, 6) + g(r('y', 160, 146, 120, 12, 3), mv(-110, 0, 4)) +
      t(10, 40, 'Slide out the tray,', 'sm') + t(10, 56, 'empty and wash it,', 'sm') + t(10, 72, 'check for cracks', 'sm') + t(10, 100, 'Unplugged', 'tr sm'),

    // ---- washing machine
    hose: r('w', 20, 40, 110, 130, 6) + o('m', 75, 105, 34) + o('w', 75, 105, 24) + p('s', 'M10 170H310') + r('m', 196, 40, 16, 130) + p('hose', 'M130 150Q186 150 186 90Q186 40 204 42') +
      p('a2', 'M286 170V52') + t(280, 112, '60–100', 'te') + t(280, 130, 'cm', 'te') + t(180, 24, 'No kinks', 'tm tg'),
    pumpfilter: r('w', 40, 6, 240, 130, 6) + o('m', 160, 60, 40) + o('w', 160, 60, 28) + r('m', 196, 100, 72, 30, 4) + g(o('y', 248, 115, 10) + p('s', 'M241 115h14'), spin(-360, 248, 115, 3)) +
      p('a', 'M234 96A18 18 0 0 0 232 132') + p('hose', 'M212 115Q196 140 186 150') + r('w', 150, 150, 140, 14, 4) + n(132, 157, 1) + n(184, 116, 2) + n(292, 110, 3) +
      t(8, 152, 'Tray, then hose,', 'sm') + t(8, 168, 'then the filter', 'sm'),
    load: g(o('w', 80, 86, 60) + o('m', 80, 86, 48) + g(p('clothb', 'M50 116q20-24 44-6q10 20-10 24q-24 6-34-18z'), spin(360, 80, 86, 1.2)), at('translate', '0 0;3 0;-3 0;0 0', '', 0.3)) + t(80, 170, 'Bunched: shakes', 'tm tr') +
      o('w', 240, 86, 60) + o('m', 240, 86, 48) + '<circle class="clothring" cx="240" cy="86" r="38">' + at('rotate', '0 240 86;360 240 86', '', 1.2) + '</circle>' + t(240, 170, 'Spread out: smooth', 'tm tg'),
    feet: r('w', 30, 26, 250, 90, 4) + r('w', 100, 6, 110, 18, 9) + o('y', 155, 15, 5) + r('m', 236, 116, 8, 36) + g(hex(240, 126, 14, 'y'), turn(60, 240, 126, 2)) + r('m', 220, 150, 40, 10, 3) +
      p('a', 'M206 136A40 18 0 0 0 274 136') + t(160, 150, 'Turn the foot,', 'te') + t(160, 168, 'then lock the nut', 'te sm') + t(220, 18, 'Level', 'sm'),
    transport: r('w', 30, 10, 260, 150, 6) +
      g(hex(60, 40, 13, 'y') + o('k', 60, 40, 4), spin(-360, 60, 40, 2)) + g(hex(260, 40, 13, 'y') + o('k', 260, 40, 4), spin(-360, 260, 40, 2)) + g(hex(56, 136, 13, 'y') + o('k', 56, 136, 4), spin(-360, 56, 136, 2)) +
      t(170, 90, 'Take out the transport bolts', 'tm') + t(170, 108, 'before the first wash', 'tm sm') + t(170, 140, 'Keep them for moving it later', 'tm sm') + t(160, 178, 'Back of the machine', 'tm sm'),
    washer: p('hose', 'M10 80H60') + r('m', 60, 54, 70, 52, 6) + p('s', 'M84 54v52M106 54v52') + p('a', 'M138 80H168') +
      '<ellipse class="k" cx="196" cy="80" rx="12" ry="32"/><ellipse class="w" cx="196" cy="80" rx="5" ry="16"/>' + t(196, 136, 'Soft, round', 'tm tg') +
      '<ellipse class="k" cx="270" cy="80" rx="7" ry="32"/>' + p('r', 'M262 64l10 8-6 6 8 6') + t(270, 136, 'Flat or', 'tm tr') + t(270, 154, 'cracked', 'tm tr') + t(94, 136, 'Hose end', 'tm sm'),
    seal: r('w', 40, 6, 240, 168, 8) + o('k', 160, 86, 66) + o('m', 160, 86, 48) +
      g(p('fold', 'M110 132Q160 170 210 132') + o('y', 150, 142, 7) + p('hair', 'M170 138q6 6 12 0t12 0'), mv(0, 8, 3)) + p('a', 'M268 140Q240 160 210 150') + t(48, 150, 'Pull the', 'sm') + t(48, 166, 'fold open', 'sm'),
    drawer: r('w', 120, 30, 180, 140, 6) + r('k', 120, 40, 84, 26, 3) + g(r('y', 120, 40, 80, 24, 3) + r('m', 114, 46, 8, 12, 2), mv(-70, 0, 4)) + p('s', 'M10 170H310') +
      t(10, 110, 'Pull it out,', 'sm') + t(10, 126, 'wash it, brush', 'sm') + t(10, 142, 'the space behind', 'sm') + t(210, 120, 'Side view', 'tm sm'),
    catch: o('m', 80, 90, 70) + o('w', 80, 90, 50) + r('w', 170, 10, 140, 160, 6) + r('k', 184, 80, 12, 24, 3) +
      g(p('y', 'M140 86H196V96H188V104H140Z'), at('translate', '0 0;-34 0;-34 0;0 0;0 0', '0;.1;.45;.6;1', 3)) + g(t(250, 96, 'Click!', 'tm tg'), seq(0, 1, 3)) +
      t(10, 176, 'Push until it clicks. Clean the catch and its hole.', 'sm'),
    childlock: r('w', 20, 56, 280, 74, 8) + o('m', 70, 93, 26) + r('m', 120, 84, 30, 20, 4) + r('m', 160, 84, 30, 20, 4) +
      r('y', 220, 84, 40, 20, 4) + p('s', 'M234 92v-3a6 6 0 0 1 12 0v3') + r('k', 232, 92, 16, 9, 2) + ring(240, 30, 20, '3 s', 4) +
      t(10, 156, 'Hold the child-lock button 3 to 5 s', 'sm') + t(10, 174, 'The symbol differs by model', 'sm'),
    net: r('m', 20, 60, 70, 60, 6) + p('hose', 'M0 90H20') + g(p('y', 'M90 70L160 90L90 110z') + p('s', 'M104 74v32M118 78v24M132 82v16M146 86v8'), mv(26, 0, 3)) +
      p('a', 'M176 90H220') + t(230, 84, 'Pull out and') + t(230, 102, 'rinse the net', 'sm') + t(20, 150, 'Inside the hose end at the machine', 'sm')
  };
})();
function picture(f) {
  return f && PICS[f.id] ? '<figure class="pic"><svg viewBox="0 0 320 180" aria-hidden="true">' + PICS[f.id] + '</svg><figcaption>' + f.cap.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }) + '</figcaption></figure>' : '';
}
