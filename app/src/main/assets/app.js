// FixWise screens. On a phone "Native" is the Android side (MainActivity.kt); in a browser it is missing and that is fine.
(function () {
  var N = window.Native || null;
  var items = Core.parse(GUIDES), byItem = {}, byProb = {};
  items.forEach(function (i) { byItem[i.id] = i; i.problems.forEach(function (p) { byProb[p.id] = p; }); });
  var $ = function (id) { return document.getElementById(id); };
  var LEVEL = { 1: 'Do it yourself', 2: 'Needs tools and care', 3: 'Call a technician' };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var today = function () { return Core.iso(new Date()); };
  var nice = function (d) { return Core.date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); };
  var money = function (n) { return (Math.round(n * 100) / 100).toLocaleString(); };
  var mins = function (m) { return m >= 1440 ? 'About a day' : m >= 120 ? 'About ' + Math.round(m / 60) + ' hours' : m + ' minutes'; };

  // ---- saved data
  var db = { things: [], ticks: {} };
  try { var old = JSON.parse((N ? N.load() : localStorage.getItem('fixwise')) || 'null'); if (old && old.things) db = old; } catch (e) { }
  function save() { var s = JSON.stringify(db); try { if (N) N.save(s); else localStorage.setItem('fixwise', s); } catch (e) { } }

  // ---- settings: theme, accent colour, background and sound
  var set = db.settings = db.settings || {};
  if (!set.theme) set.theme = 'system';
  if (!set.accent) set.accent = 'yellow';
  if (!set.bg) set.bg = 'teal';
  if (set.sound === undefined) set.sound = true;
  var ACCENTS = { yellow: ['#ffc933', 'Yellow'], orange: ['#ff9f43', 'Orange'], green: ['#5fd39b', 'Green'], blue: ['#6cc4ff', 'Blue'], pink: ['#ff8fb1', 'Pink'] };
  // Backgrounds: the dotted tool board behind headers, the home screen and the status bar.
  // Each is [name, light board, board shade, dots, dark board, board shade, dots]. All keep white text readable.
  var BGS = {
    teal: ['Teal', '#123c46', '#0c2f38', '#09262d', '#0f3038', '#0a242b', '#082025'],
    navy: ['Navy', '#1d2f5a', '#14224a', '#101c3d', '#172648', '#101b3a', '#0c1630'],
    plum: ['Plum', '#47224f', '#371a3e', '#2c1432', '#391b40', '#2b1431', '#221028'],
    forest: ['Forest', '#1f4a32', '#153a26', '#11301f', '#183b28', '#112e1e', '#0d2618'],
    charcoal: ['Charcoal', '#2f3438', '#23272b', '#1b1f22', '#25292c', '#1b1e21', '#141719']
  };
  var THEMES = [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']];
  function sysDark() {
    try { return N && N.isDark ? N.isDark() : !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); } catch (e) { return false; }
  }
  function applyTheme() {
    var html = document.documentElement, dark = set.theme === 'dark' || (set.theme === 'system' && sysDark());
    html.dataset.theme = dark ? 'dark' : 'light';
    html.style.setProperty('--yellow', (ACCENTS[set.accent] || ACCENTS.yellow)[0]);
    var b = BGS[set.bg] || BGS.teal, o = dark ? 3 : 0;
    html.style.setProperty('--board', b[1 + o]); html.style.setProperty('--board2', b[2 + o]); html.style.setProperty('--hole', b[3 + o]);
    if (N && N.bars) N.bars(getComputedStyle(html).getPropertyValue('--board').trim());
  }
  window.appTheme = applyTheme;
  if (!N && window.matchMedia) try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme); } catch (e) { }
  applyTheme();

  // ---- sound: short tones made on the phone, so nothing needs downloading
  var Sound = (function () {
    var ctx = null;
    function play(notes) {
      if (!set.sound) return;
      try {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === 'suspended') ctx.resume();
        var t0 = ctx.currentTime + 0.01;
        notes.forEach(function (k) { // [pitch, start, length, loudness, wave]
          var o = ctx.createOscillator(), g = ctx.createGain(), a = t0 + k[1];
          o.type = k[4] || 'sine'; o.frequency.value = k[0];
          g.gain.setValueAtTime(0.0001, a); g.gain.exponentialRampToValueAtTime(k[3] || 0.12, a + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, a + k[2]);
          o.connect(g); g.connect(ctx.destination); o.start(a); o.stop(a + k[2] + 0.03);
        });
      } catch (e) { }
    }
    return {
      tap: function () { play([[620, 0, 0.05, 0.05, 'triangle']]); },
      tick: function () { play([[660, 0, 0.1], [990, 0.07, 0.14]]); },
      untick: function () { play([[540, 0, 0.09], [400, 0.06, 0.12]]); },
      done: function () { play([[523, 0, 0.16], [659, 0.1, 0.16], [784, 0.2, 0.16], [1047, 0.3, 0.4, 0.14]]); },
      bye: function () { play([[784, 0, 0.14], [523, 0.1, 0.25]]); }
    };
  })();

  // ---- moving between screens
  var stack = [{ s: 'home' }];
  function cur() { return stack[stack.length - 1]; }
  function keep() { cur().y = $('app').scrollTop; }
  function go(s, o) { keep(); var r = o || {}; r.s = s; stack.push(r); render(); }
  function back() {
    if ($('sheet').className) { A.exitno(); return true; }
    if (stack.length < 2) { if (cur().s === 'home') return false; stack = [{ s: 'home' }]; render(); return true; } stack.pop(); render(true); return true; }
  function tab(s) { stack = s === 'home' ? [{ s: 'home' }] : [{ s: 'home' }, { s: s }]; render(); }
  window.appBack = back;

  function head(title, sub, ic) {
    return '<header class="board head"><div><button class="back" data-a="back">← Back</button><div class="t">' + (ic ? icon(ic) : '') +
      '<div><h1>' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div></div></div></header>';
  }
  function row(a, v, title, sub, ic) {
    return '<button class="row" data-a="' + a + '" data-v="' + esc(v) + '">' + (ic ? icon(ic) : '') + '<span><b>' + esc(title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span></button>';
  }
  function tile(a, v, ic, title, sub) {
    return '<button class="tile" data-a="' + a + '" data-v="' + esc(v) + '"><i>' + icon(ic) + '</i><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></button>';
  }
  var POPULAR = ['phone_charge', 'car_start', 'wa_drain', 'ac_cool', 'lap_slow', 'cycle_flat', 'fr_cool', 'tv_wifi'];
  function toast(t) { var el = $('toast'); el.textContent = t; el.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(function () { el.className = ''; }, 2200); }
  function thing(id) { return db.things.filter(function (t) { return t.id === id; })[0]; }
  function val(id) { return $(id).value.trim(); }
  function num(id) { var v = val(id).replace(/,/g, ''); return v === '' ? NaN : Number(v); }

  function results(q) {
    if (!q.trim()) return '<div class="hooks">' + items.map(function (i) {
      return '<button class="hook" data-a="item" data-v="' + i.id + '">' + icon(i.id) + esc(i.name) + '</button>'; }).join('') + '</div>';
    var r = Core.search(items, q);
    if (!r.length) return '<p>Nothing found for “' + esc(q) + '”. Try the item and the problem, for example “TV no sound”, or clear the search to see every item.</p>';
    return '<div class="rows" style="color:var(--ink)">' + r.map(function (p) { return row('prob', p.id, p.title, p.item.name, p.item.id); }).join('') + '</div>';
  }

  // ---- screens
  var S = {
    home: function () {
      var h = new Date().getHours(), t = today(), due = [];
      db.things.forEach(function (x) { Core.careFor(x, byItem[x.type], t).forEach(function (c) { if (c.inDays <= 0) due.push({ x: x, c: c }); }); });
      var all = []; items.forEach(function (i) { i.care.forEach(function (c) { all.push({ i: i, c: c }); }); });
      var tip = all[Math.floor(Date.now() / 864e5) % all.length];
      return '<header class="hero board"><div><div class="top"><div class="logo">' + icon('wrench') + 'FixWise</div>' +
        '<button class="icon-btn" data-a="settings" aria-label="Settings">' + icon('gear') + '</button><button class="icon-btn" data-a="exit" aria-label="Exit FixWise">' + icon('power') + '</button></div>' +
        '<p class="hello">' + (h < 5 ? 'Working late?' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening') + '</p><h1>What shall we fix today?</h1>' +
        '<input class="find" id="hfind" type="search" enterkeyhint="search" autocomplete="off" aria-label="Search problems" placeholder="For example: phone not charging"></div></header>' +
        '<div class="page"><div class="tiles" style="margin-top:0">' +
        tile('tab', 'browse', 'wrench', 'Find a fix', items.length + ' things, step by step') + tile('tab', 'decide', 'scale', 'Repair or replace?', 'Is it worth the money') +
        tile('tab', 'things', 'box', 'My things', db.things.length ? db.things.length + ' saved' + (due.length ? ', ' + due.length + ' due' : '') : 'Track upkeep') + tile('about', '', 'shield', 'Safety first', 'When to stop and call') + '</div>' +
        (due.length ? '<h2>Upkeep due</h2><div class="rows">' + due.slice(0, 3).map(function (d) { return row('thing', d.x.id, d.c.job, d.x.name, d.x.type); }).join('') + '</div>' : '') +
        '<h2>Popular fixes</h2><div class="pop">' + POPULAR.map(function (id) { var p = byProb[id]; return '<button class="popc" data-a="prob" data-v="' + id + '" aria-label="' + esc(p.item.name + ': ' + p.title) + '">' + icon(p.item.id) + '<small>' + esc(p.item.name) + '</small><b>' + esc(p.title) + '</b></button>'; }).join('') + '</div>' +
        '<h2>Tip of the day</h2><div class="tip">' + icon('bulb') + '<span><b>' + esc(tip.i.name) + '</b>' + esc(tip.c.job) + '. ' + every(tip.c.months) + '.</span></div>' +
        '<p class="version">FixWise 1.0 · Works without internet</p></div>';
    },
    browse: function (r) {
      return '<div class="home board"><div class="page"><h1>What needs fixing?</h1><input class="find" id="find" type="search" enterkeyhint="search" autocomplete="off" aria-label="Search problems" placeholder="For example: phone not charging" value="' + esc(r.q || '') + '">' +
        '<div id="res">' + results(r.q || '') + '</div><div class="foot"><button data-a="about">Safety and privacy</button></div></div></div>';
    },
    settings: function () {
      return head('Settings', 'Look, sound and more', 'gear') + '<div class="page"><h2 style="margin-top:0">Theme</h2><div class="seg" role="radiogroup" aria-label="Theme">' +
        THEMES.map(function (t) { var on = set.theme === t[0]; return '<button role="radio" aria-checked="' + on + '"' + (on ? ' class="on"' : '') + ' data-a="theme" data-v="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
        '<p class="soft gap">System follows your phone’s dark mode.</p><h2>Accent colour</h2><div class="swatches" role="radiogroup" aria-label="Accent colour">' +
        Object.keys(ACCENTS).map(function (k) { var on = set.accent === k; return '<button class="swatch' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" aria-label="' + ACCENTS[k][1] + '" style="background:' + ACCENTS[k][0] + '" data-a="accent" data-v="' + k + '">' + (on ? '✓' : '') + '</button>'; }).join('') + '</div>' +
        '<h2>Background</h2><div class="swatches" role="radiogroup" aria-label="Background">' +
        Object.keys(BGS).map(function (k) { var on = set.bg === k, b = BGS[k]; return '<button class="swatch bg' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" aria-label="' + b[0] + '" style="--b1:' + b[1] + ';--b2:' + b[2] + ';--b3:' + b[3] + '" data-a="bg" data-v="' + k + '">' + (on ? '✓' : '') + '</button>'; }).join('') + '</div>' +
        '<p class="soft gap">' + (BGS[set.bg] || BGS.teal)[0] + '. Used behind the headers and the home screen.</p>' +
        '<h2>Sound</h2><div class="rows"><button class="row nochev" data-a="sound" role="switch" aria-checked="' + set.sound + '" style="padding-right:14px">' + icon('sound') + '<span><b>Sounds</b><small>Taps, ticks and a cheer when it is fixed</small></span><i class="switch" aria-checked="' + set.sound + '"></i></button></div>' +
        '<h2>About</h2><div class="rows">' + row('about', '', 'Safety and privacy', 'How to use the guides safely', 'info') + '</div>' +
        '<button class="btn stop" data-a="exit" style="margin-top:28px">Exit FixWise</button><p class="version">FixWise 1.0</p></div>';
    },
    item: function (r) {
      var i = byItem[r.id];
      return head(i.name, 'Choose the problem', i.id) + '<div class="page"><div class="rows">' +
        i.problems.map(function (p) { return row('prob', p.id, p.title); }).join('') + '</div>' +
        '<h2>Stop problems before they start</h2><div class="rows">' + i.care.map(function (c) {
          return '<div class="row"><span><b>' + esc(c.job) + '</b><small>' + every(c.months) + '</small></span></div>'; }).join('') + '</div>' +
        '<button class="btn" data-a="addthing" data-v="' + i.id + '">Track this in My things</button>' +
        '<button class="btn" data-a="decide" data-v="' + i.id + '">Repair or replace it?</button></div>';
    },
    prob: function (r) {
      var p = byProb[r.id], n = r.trail.length, c = p.checks[n];
      var h = head(p.title, p.item.name, p.item.id) + '<div class="page">' + (p.danger ? '<div class="danger"><b>Safety first</b>' + esc(p.danger) + '</div>' : '');
      if (c) h += '<div class="qcard"><div class="qtop"><p class="count">Check ' + (n + 1) + ' of ' + p.checks.length + '</p><span class="dots" aria-hidden="true">' +
        p.checks.map(function (k, i) { return '<i' + (i < n ? ' class="was"' : i === n ? ' class="now"' : '') + '></i>'; }).join('') + '</span></div>' +
        '<p class="q">' + esc(c.q) + '</p><div class="two"><button class="btn main" data-a="yes">Yes</button><button class="btn" data-a="no">No</button></div></div>';
      else h += '<p class="q">You have done every check that is safe at home.</p><p>The next step is a technician. Send them what you already tested, so they do not charge you to test it again.</p><button class="btn main" data-a="note">Write a note for the technician</button><button class="btn" data-a="decide" data-v="' + p.item.id + '">Repair or replace it?</button>';
      if (n) h += '<ul class="trail">' + r.trail.map(function (t, i) { return '<li>' + esc(p.checks[i].q) + ' <b>' + (t === 'no' ? 'No' : 'Yes, did not help') + '</b></li>'; }).join('') + '</ul><button class="link" data-a="undo">Change my last answer</button>';
      return h + '<h2>Or open a fix directly</h2><div class="rows">' + p.checks.map(function (k, i) { return row('fix', i, k.fix.title, LEVEL[k.fix.level]); }).join('') + '</div></div>';
    },
    fix: function (r) {
      var p = byProb[r.id], f = p.checks[r.i].fix, on = db.ticks[f.id] || [];
      return head(f.title, p.item.name + ': ' + p.title, p.item.id) + '<div class="page"><span class="level l' + f.level + '">' + LEVEL[f.level] + '</span><dl><dt>Time</dt><dd>' + mins(f.min) + '</dd>' +
        (f.tools ? '<dt>Tools</dt><dd>' + esc(f.tools) + '</dd>' : '') + (f.parts ? '<dt>May need</dt><dd>' + esc(f.parts) + '</dd>' : '') + '</dl>' +
        (p.danger ? '<div class="danger"><b>Safety first</b>' + esc(p.danger) + '</div>' : '') + (f.warn ? '<div class="warn"><b>Be careful</b>' + esc(f.warn) + '</div>' : '') +
        '<div class="prog" aria-hidden="true"><div><u style="width:' + Math.round(on.length / f.steps.length * 100) + '%"></u></div>' + on.length + ' of ' + f.steps.length + ' done</div>' +
        '<div class="rows">' + f.steps.map(function (s, i) { var d = on.indexOf(i) >= 0;
          return '<button class="step' + (d ? ' on' : '') + '" data-a="tick" data-v="' + i + '" aria-pressed="' + d + '"><i>' + (d ? '✓' : i + 1) + '</i><span>' + esc(s) + '</span></button>' + picture(f.pics[i]); }).join('') + '</div><div class="gap">' +
        (f.level === 3 ? '<button class="btn main" data-a="note">Write a note for the technician</button><button class="btn" data-a="decide" data-v="' + p.item.id + '">Repair or replace it?</button>' : '') +
        '<button class="btn' + (f.level === 3 ? '' : ' main') + '" data-a="fixed">It is fixed</button><button class="btn" data-a="still">It did not help</button></div></div>';
    },
    note: function (r) {
      return head('Note for the technician', 'You can change the text') + '<div class="page"><label for="model">Brand and model <small>(optional)</small></label><input class="in" id="model" autocomplete="off" placeholder="On the sticker or in Settings" value="' + esc(r.model || '') + '"><label for="txt">Message</label><textarea class="in" id="txt">' +
        esc(r.text || Core.note(byProb[r.id], r.trail, r.model)) + '</textarea><button class="btn main" data-a="share">Share</button></div>';
    },
    decide: function (r) {
      return head('Repair or replace?', 'See if the repair is worth the money') + '<div class="page"><label for="d-item" style="margin-top:0">Item</label><select class="in" id="d-item">' + opts(r.item) + '</select>' +
        '<div class="two"><div><label for="d-cost">Repair price</label><input class="in" id="d-cost" inputmode="decimal" autocomplete="off" value="' + esc(r.cost || '') + '"></div><div><label for="d-new">Price of a new one</label><input class="in" id="d-new" inputmode="decimal" autocomplete="off" value="' + esc(r.price || '') + '"></div></div>' +
        '<label for="d-age">Age in years</label><input class="in" id="d-age" inputmode="decimal" autocomplete="off" value="' + esc(r.age === undefined ? '' : r.age) + '"><div id="d-out">' + verdict(r) + '</div></div>';
    },
    things: function () {
      var t = today();
      return head('My things', 'Repairs, costs and upkeep') + '<div class="page">' + (db.things.length ? '<div class="rows">' + db.things.map(function (x) {
        var c = Core.careFor(x, byItem[x.type], t), late = c.filter(function (k) { return k.inDays <= 0; }).length, sum = total(x);
        return row('thing', x.id, x.name, (late ? late + (late > 1 ? ' jobs' : ' job') + ' to do' : 'Next job in ' + span(c[0].inDays)) + (sum ? ' · ' + money(sum) + ' spent' : ''), x.type); }).join('') + '</div>' :
        '<div class="empty">' + icon('box') + '<p>Add your car, phone or fridge. FixWise keeps its repair history and shows when upkeep is due.</p></div>') + '<button class="btn main" data-a="addthing" data-v="">Add a thing</button></div>';
    },
    thing: function (r) {
      var x = thing(r.id), it = byItem[x.type], sum = total(x);
      return head(x.name, it.name + (x.bought ? ', ' + Core.age(x.bought, today()) + ' years old' : ''), x.type) + '<div class="page"><h2 style="margin-top:0">Upkeep</h2><div class="rows">' +
        Core.careFor(x, it, today()).map(function (c) {
          return '<div class="row"><span><b>' + esc(c.job) + '</b><small class="' + (c.last && c.inDays < 0 ? 'late' : '') + '">' + (!c.last ? 'Not done yet. ' + every(c.months) : c.inDays < 0 ? 'Late by ' + span(-c.inDays) : c.inDays === 0 ? 'Due today' : 'Due in ' + span(c.inDays)) + '</small></span>' +
            (c.last === today() ? '<small>Done ✓</small>' : '<button class="done" data-a="care" data-v="' + esc(c.job) + '" aria-label="Done: ' + esc(c.job) + '">Done</button>') + '</div>'; }).join('') + '</div>' +
        '<h2>Repairs' + (sum ? ': ' + money(sum) + ' spent' : '') + '</h2>' + (x.log.length ? '<div class="rows">' + x.log.map(function (l, i) {
          return '<div class="row"><span><b>' + esc(l.what) + '</b><small>' + nice(l.date) + (l.cost ? ' · ' + money(l.cost) : '') + '</small></span><button class="done" data-a="dellog" data-v="' + i + '" aria-label="Remove ' + esc(l.what) + '">Remove</button></div>'; }).join('') + '</div>' : '<p class="soft">No repairs yet.</p>') +
        '<button class="btn main" data-a="addlog" data-v="">Add a repair</button><button class="btn" data-a="item" data-v="' + x.type + '">Fix a problem</button><button class="btn" data-a="decidething">Repair or replace it?</button>' +
        (r.sure ? '<p class="gap late">Delete ' + esc(x.name) + ' and its history? This cannot be undone.</p><div class="two"><button class="btn" data-a="delno">Keep</button><button class="btn" data-a="delyes">Delete</button></div>' : '<button class="link gap" data-a="del">Delete this thing</button>') + '</div>';
    },
    addthing: function (r) {
      return head('Add a thing') + '<div class="page"><label for="t-type" style="margin-top:0">What is it?</label><select class="in" id="t-type">' + opts(r.type) + '</select><label for="t-name">Name <small>(for example “Dad’s Corolla”)</small></label><input class="in" id="t-name" maxlength="60" autocomplete="off"><label for="t-date">Bought on <small>(optional)</small></label><input class="in" id="t-date" type="date" max="' + today() + '"><button class="btn main" data-a="savething">Save</button></div>';
    },
    addlog: function (r) {
      var mine = r.type ? db.things.filter(function (t) { return t.type === r.type; }) : [];
      return head(r.type ? 'Well done!' : 'Add a repair', r.type ? 'Save it, so you know what was done and when' : '') + '<div class="page">' +
        (r.type ? (mine.length ? '<label for="l-thing">Which one?</label><select class="in" id="l-thing">' + mine.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '<option value="">Another ' + esc(byItem[r.type].name.toLowerCase()) + '</option></select>' : '') : '') +
        '<label for="l-what">What was done?</label><input class="in" id="l-what" maxlength="120" autocomplete="off" value="' + esc(r.what || '') + '"><label for="l-cost">Cost <small>(parts and labour, optional)</small></label><input class="in" id="l-cost" inputmode="decimal" autocomplete="off"><label for="l-date">Date</label><input class="in" id="l-date" type="date" max="' + today() + '" value="' + today() + '">' +
        '<button class="btn main" data-a="savelog">Save</button>' + (r.type ? '<button class="btn" data-a="home">Skip</button>' : '') + '</div>';
    },
    about: function () {
      return head('Safety and privacy') + '<div class="page"><p>FixWise gives general advice. Models differ, so your owner’s manual always comes first. If you smell gas or burning, see sparks, or feel unsure, stop and call a professional.</p>' +
        '<h2>What the labels mean</h2><p><span class="level l1">Do it yourself</span><br>Basic care and simple tools.</p><p class="gap"><span class="level l2">Needs tools and care</span><br>Read every step before you start.</p><p class="gap"><span class="level l3">Call a technician</span><br>Risky or special work. The steps help you explain the fault and get a fair price.</p>' +
        '<h2>Your data</h2><p>My things and your ticks are stored on your phone. FixWise has no account and never sends them to us. If you use Android backup, your phone keeps a copy in your own Google account.' + (N ? ' The ads come from Google, which may use device data as described in the privacy policy.' : '') + '</p>' +
        (N ? '<button class="btn" data-a="policy">Privacy policy</button>' + (N.adChoices() ? '<button class="btn" data-a="adchoices">Ad choices</button>' : '') : '') + '</div>';
    }
  };
  function every(m) { return m === 1 ? 'Every month' : m === 12 ? 'Every year' : m % 12 === 0 ? 'Every ' + m / 12 + ' years' : 'Every ' + m + ' months'; }
  function span(d) { return d < 1 ? 'today' : d === 1 ? '1 day' : d < 60 ? d + ' days' : Math.round(d / 30.4) + ' months'; }
  function total(x) { return x.log.reduce(function (n, l) { return n + (l.cost || 0); }, 0); }
  function opts(sel) { return items.map(function (i) { return '<option value="' + i.id + '"' + (i.id === sel ? ' selected' : '') + '>' + esc(i.name) + '</option>'; }).join(''); }
  function verdict(r) {
    var n = function (s) { s = String(s === undefined ? '' : s).replace(/,/g, ''); return s.trim() === '' ? NaN : Number(s); };
    var it = byItem[r.item] || items[0], d = Core.decide(n(r.cost), n(r.price), n(r.age), it.life);
    if (!d) return '<p class="soft gap">Fill in the three numbers to see the answer. Use the same currency for both prices.</p>';
    var T = { repair: 'Repair it', close: 'It is a close call', replace: 'Replace it' };
    var why = { repair: 'The repair price is fair for an item of this age.', close: 'Ask for a second price, and ask if the repair has a warranty.', replace: 'You would pay too much for the life it has left.' };
    return '<div class="verdict ' + d.verdict + '"><strong>' + T[d.verdict] + '</strong><p>' + why[d.verdict] + '</p><div class="bar" role="img" aria-label="Repair price compared with the limit"><u style="width:' + Math.min(100, d.share * 100) + '%"></u><em style="left:' + d.limit / n(r.price) * 100 + '%"></em></div>' +
      '<p>The repair is ' + Math.round(d.share * 100) + '% of the price of a new one. For this age, try not to pay more than <b>' + money(d.limit) + '</b> (the black line).</p>' +
      '<p class="soft gap">' + (d.yearsLeft > 0 ? 'A ' + esc(it.name.toLowerCase()) + ' often lasts about ' + it.life + ' years.' : 'It is past the ' + it.life + ' years this item often lasts.') + ' This is a rule of thumb. Do not keep anything that is unsafe, at any price.</p></div>';
  }

  // ---- taps
  var A = {
    back: back, home: function () { tab('home'); }, about: function () { go('about'); }, tab: function (v) { tab(v); },
    item: function (v) { go('item', { id: v }); },
    prob: function (v) { go('prob', { id: v, trail: [] }); },
    no: function () { cur().trail.push('no'); render(); },
    undo: function () { cur().trail.pop(); render(); },
    yes: function () { A.fix(cur().trail.length); },
    fix: function (v) { var r = cur(); go('fix', { id: r.id, i: +v, asked: r.trail.length === +v }); },
    tick: function (v) {
      var r = cur(), id = byProb[r.id].checks[r.i].fix.id, on = db.ticks[id] || (db.ticks[id] = []), at = on.indexOf(+v);
      if (at < 0) on.push(+v); else on.splice(at, 1);
      var all = on.length === byProb[r.id].checks[r.i].fix.steps.length;
      if (at >= 0) Sound.untick(); else if (all) { Sound.done(); toast('Every step done. Is it fixed?'); } else Sound.tick();
      save(); render(true, true);
    },
    still: function () {
      var r = cur(), before = stack[stack.length - 2]; delete db.ticks[byProb[r.id].checks[r.i].fix.id]; save();
      stack.pop(); if (r.asked) before.trail.push('tried'); render();
      if (!r.asked) toast('Answer the checks to find the cause');
    },
    fixed: function () { Sound.done(); var r = cur(), p = byProb[r.id], f = p.checks[r.i].fix; delete db.ticks[f.id]; save(); go('addlog', { type: p.item.id, what: f.title }); },
    note: function () {
      var r = cur(), t = r.trail;
      if (r.s === 'fix') { var b = stack[stack.length - 2]; t = r.asked ? b.trail.concat('pro') : []; }
      go('note', { id: r.id, trail: t });
    },
    share: function () {
      var t = $('txt').value;
      if (N) N.share(t);
      else if (navigator.share) navigator.share({ text: t }).catch(function () { });
      else if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast('Copied'); }, function () { $('txt').select(); });
    },
    decide: function (v) { go('decide', { item: v }); },
    decidething: function () { var x = thing(cur().id); go('decide', { item: x.type, age: x.bought ? Core.age(x.bought, today()) : '' }); },
    thing: function (v) { go('thing', { id: v }); },
    addthing: function (v) { go('addthing', { type: v }); },
    savething: function () {
      var type = val('t-type'), x = { id: 't' + Date.now(), type: type, name: val('t-name') || byItem[type].name, bought: val('t-date'), added: today(), care: {}, log: [] };
      if (x.bought > today()) x.bought = '';
      db.things.push(x); save(); stack = [{ s: 'home' }, { s: 'things' }, { s: 'thing', id: x.id }]; render(); toast('Saved');
    },
    care: function (v) { thing(cur().id).care[v] = today(); save(); render(true, true); },
    addlog: function () { go('addlog', { id: cur().id }); },
    savelog: function () {
      var r = cur(), what = val('l-what'), cost = num('l-cost'), x;
      if (!what) { toast('Write what was done'); $('l-what').focus(); return; }
      if (val('l-cost') && !(cost >= 0)) { toast('Write the cost as a number'); $('l-cost').focus(); return; }
      if (r.type) {
        x = $('l-thing') && val('l-thing') ? thing(val('l-thing')) : null;
        if (!x) { x = { id: 't' + Date.now(), type: r.type, name: byItem[r.type].name, bought: '', added: today(), care: {}, log: [] }; db.things.push(x); }
      } else x = thing(r.id);
      x.log.push({ date: val('l-date') || today(), what: what, cost: cost || 0 });
      x.log.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
      save(); stack = [{ s: 'home' }, { s: 'things' }, { s: 'thing', id: x.id }]; render(); toast('Saved');
    },
    dellog: function (v) {
      var r = cur(); if (r.del !== v) { r.del = v; toast('Tap Remove again to delete it'); return; }
      r.del = null; thing(r.id).log.splice(+v, 1); save(); render(true, true);
    },
    del: function () { cur().sure = true; render(true, true); $('app').scrollTop = 1e6; },
    delno: function () { cur().sure = false; render(true, true); },
    delyes: function () { var id = cur().id; db.things = db.things.filter(function (t) { return t.id !== id; }); save(); tab('things'); },
    policy: function () { N.policy(); }, adchoices: function () { N.showAdChoices(); },
    settings: function () { go('settings'); },
    theme: function (v) { set.theme = v; save(); applyTheme(); render(true, true); },
    accent: function (v) { set.accent = v; save(); applyTheme(); render(true, true); },
    bg: function (v) { if (BGS[v]) { set.bg = v; save(); applyTheme(); render(true, true); } },
    sound: function () { set.sound = !set.sound; save(); Sound.tick(); render(true, true); },
    exit: function () {
      var el = $('sheet');
      el.innerHTML = '<div><h2 id="sheet-t">Close FixWise?</h2><p class="soft">Your things and ticks are saved.</p>' +
        '<div class="two gap"><button class="btn" data-a="exitno">Stay</button><button class="btn stop" data-a="exityes">Close app</button></div></div>';
      el.className = 'on'; el.querySelector('[data-a="exitno"]').focus();
    },
    exitno: function () { $('sheet').className = ''; },
    exityes: function () {
      $('sheet').className = ''; Sound.bye();
      setTimeout(function () { if (N && N.exit) N.exit(); else { window.close(); toast('Close this browser tab to exit'); } }, 250);
    }
  };
  // Tapping the dark area around the exit question closes it, like the Back button does.
  $('sheet').addEventListener('click', function (e) { if (e.target === this) A.exitno(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    var a = b.dataset.a;
    if (a !== 'tick' && a !== 'fixed' && a !== 'sound' && a !== 'exityes') Sound.tap();
    A[a](b.dataset.v);
  });
  document.addEventListener('input', function (e) {
    var r = cur(), id = e.target.id;
    if (id === 'hfind') { var q = e.target.value; stack = [{ s: 'home' }, { s: 'browse', q: q }]; render(); var f = $('find'); f.focus(); f.setSelectionRange(q.length, q.length); }
    else if (id === 'find') { r.q = e.target.value; $('res').innerHTML = results(r.q); }
    else if (id === 'model') { r.model = e.target.value; r.text = ''; $('txt').value = Core.note(byProb[r.id], r.trail, r.model.trim()); }
    else if (id === 'txt') r.text = e.target.value;
    else if (/^d-/.test(id)) { r.item = val('d-item'); r.cost = val('d-cost'); r.price = val('d-new'); r.age = val('d-age'); $('d-out').innerHTML = verdict(r); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.target.blur(); });

  var TABS = [['home', 'house', 'Home'], ['browse', 'wrench', 'Fix'], ['decide', 'scale', 'Repair or replace'], ['things', 'box', 'My things']];
  function render(stay, same) {
    var r = cur(), el = $('app'), y = same ? el.scrollTop : stay ? r.y || 0 : 0;
    var f = same && document.activeElement && document.activeElement.dataset ? document.activeElement.dataset : null;
    el.className = same ? '' : 'enter';
    el.innerHTML = S[r.s](r); el.scrollTop = y;
    // Moving pictures stand still on their first frame when the phone asks for less motion.
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)
      Array.prototype.forEach.call(el.querySelectorAll('.pic svg'), function (s) { s.pauseAnimations(); s.setCurrentTime(0); });
    if (f && f.a) { var again = Array.prototype.filter.call(el.querySelectorAll('[data-a="' + f.a + '"]'), function (b) { return b.dataset.v === f.v; })[0]; if (again) again.focus({ preventScroll: true }); }
    var on = { home: 'home', settings: 'home', about: 'home', decide: 'decide', things: 'things', thing: 'things', addthing: 'things' }[r.s] || 'browse';
    $('tabs').innerHTML = TABS.map(function (t) { return '<button data-a="tab" data-v="' + t[0] + '"' + (t[0] === on ? ' class="on" aria-current="page"' : '') + '>' + icon(t[1]) + t[2] + '</button>'; }).join('');
    // The banner shows on list screens only, never while someone is working on a repair.
    if (N) N.screen(r.s === 'home' || r.s === 'browse' || r.s === 'item' || r.s === 'things', r.s === 'fix');
    // A full-screen ad may follow a finished repair, once the "Well done!" screen is left. Never during one.
    if (N && N.repairDone && wellDone && r !== wellDone && r.s !== 'fix') N.repairDone();
    wellDone = r.s === 'addlog' && r.type ? r : null;
  }
  var wellDone = null;
  render();
})();
