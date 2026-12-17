// FixWise rules: reading the guides, search, repair-or-replace, maintenance dates. No screen code here.
var Core = (function () {
  function parse(text) {
    var items = [], item, prob, fix, check;
    text.split('\n').forEach(function (raw, i) {
      var line = raw.trim();
      if (!line || line[0] === '#') return;
      var bad = function (why) { throw new Error('guides.js line ' + i + ': ' + why + ' -> ' + line); };
      var cut = function (s) { return s.split('|').map(function (x) { return x.trim(); }); };
      var rest, p;
      if (line.indexOf('@item ') === 0) {
        p = cut(line.slice(6)); if (p.length !== 3 || !(+p[2] > 0)) bad('item needs id | name | years');
        item = { id: p[0], name: p[1], life: +p[2], care: [], problems: [] }; items.push(item); prob = null;
      } else if (line.indexOf('@care ') === 0) {
        p = cut(line.slice(6)); if (!item || p.length !== 2 || !(+p[0] > 0)) bad('care needs months | job');
        item.care.push({ months: +p[0], job: p[1] });
      } else if (line.indexOf('@problem ') === 0) {
        p = cut(line.slice(9)); if (!item || p.length < 2) bad('problem needs id | title');
        prob = { id: p[0], title: p[1], words: p[2] || '', danger: '', checks: [], item: item }; item.problems.push(prob); check = null;
      } else if (line.indexOf('!! ') === 0) {
        if (!prob) bad('danger without a problem'); prob.danger = line.slice(3);
      } else if (line.indexOf('? ') === 0) {
        if (!prob) bad('question without a problem'); check = { q: line.slice(2), fix: null }; prob.checks.push(check);
      } else if (line.indexOf('> ') === 0) {
        p = cut(line.slice(2)); if (!check || check.fix || p.length !== 5) bad('fix needs title | level | minutes | tools | parts');
        if ([1, 2, 3].indexOf(+p[1]) < 0 || !(+p[2] > 0)) bad('wrong level or minutes');
        fix = check.fix = { id: prob.id + '.' + (prob.checks.length - 1), title: p[0], level: +p[1], min: +p[2],
          tools: p[3] === 'None' ? '' : p[3], parts: p[4] === 'None' ? '' : p[4], warn: '', steps: [], pics: {} };
      } else if (line.indexOf('! ') === 0) {
        if (!fix) bad('warning without a fix'); fix.warn = line.slice(2);
      } else if (line.indexOf('- ') === 0) {
        if (!fix) bad('step without a fix'); fix.steps.push(line.slice(2));
      } else if (line.indexOf('~ ') === 0) {
        p = cut(line.slice(2)); if (!fix || !fix.steps.length || p.length !== 2 || !p[1]) bad('picture needs id | caption, under a step');
        if (fix.pics[fix.steps.length - 1]) bad('one picture per step');
        fix.pics[fix.steps.length - 1] = { id: p[0], cap: p[1] };
      } else bad('line not understood');
    });
    return items;
  }

  var SKIP = 'a an the my is are it its not no wont won t cant can doesnt does dont do to of in on and or with i have has very me how fix repair broken problem when for'.split(' ');
  function words(s) {
    return s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
  }
  function same(q, w) {
    if (q === w) return true;
    if (q.length < 3 || w.length < 3) return false;
    var root = function (x) { return x.length > 5 ? x.replace(/(ing|ed|es|s)$/, '') : x.replace(/s$/, ''); };
    return w.indexOf(q) === 0 || root(q) === root(w) || (root(w).length > 3 && root(q).indexOf(root(w)) === 0);
  }
  function search(items, query) {
    var q = words(query), keep = q.filter(function (w) { return SKIP.indexOf(w) < 0; });
    if (keep.length) q = keep;
    if (!q.length) return [];
    var out = [];
    items.forEach(function (it) {
      it.problems.forEach(function (p) {
        var name = words(it.name + (it.id === 'phone' ? ' cell smartphone' : it.id === 'ac' ? ' ac aircon' : it.id === 'tv' ? ' television' : it.id === 'cycle' ? ' cycle bike' : it.id === 'bike' ? ' bike motorcycle scooter' : it.id === 'fridge' ? ' refrigerator freezer' : it.id === 'washer' ? ' washer laundry' : it.id === 'laptop' ? ' computer pc' : ''));
        var title = words(p.title), main = words(p.words);
        var deep = words(p.checks.map(function (c) { return c.q + ' ' + c.fix.title; }).join(' '));
        var hit = 0, score = 0;
        q.forEach(function (w) {
          var m = function (list) { return list.some(function (x) { return same(w, x); }); };
          var s = m(title) ? 4 : m(main) ? 3 : m(name) ? 3 : m(deep) ? 1 : 0;
          if (s) { hit++; score += s; }
        });
        if (hit) out.push({ p: p, hit: hit, score: score });
      });
    });
    out.sort(function (a, b) { return b.hit - a.hit || b.score - a.score; });
    var best = out.length ? out[0].hit : 0;
    return out.filter(function (o) { return o.hit === best; }).slice(0, 12).map(function (o) { return o.p; });
  }

  // Rule of thumb: a new item is worth repairing up to 60% of the price of a replacement.
  // The limit falls with age to 15% at the end of its usual life.
  function decide(cost, price, age, life) {
    if (!(price > 0) || !(cost >= 0) || !(age >= 0) || !(life > 0)) return null;
    var left = Math.max(0, 1 - age / life);
    var limit = price * (0.15 + 0.45 * left);
    var verdict = cost <= limit * 0.8 ? 'repair' : cost <= limit * 1.2 ? 'close' : 'replace';
    return { verdict: verdict, limit: limit, share: cost / price, yearsLeft: Math.max(0, life - age) };
  }

  function iso(d) {
    var two = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
  }
  function date(s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
  function addMonths(s, n) {
    var d = date(s), day = d.getDate();
    d.setDate(1); d.setMonth(d.getMonth() + n);
    d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()));
    return iso(d);
  }
  function days(from, to) { return Math.round((date(to) - date(from)) / 864e5); }
  function age(bought, today) { return Math.max(0, Math.round(days(bought, today) / 36.525) / 10); }

  function careFor(thing, item, today) {
    return item.care.map(function (c, i) {
      var last = thing.care[c.job] || null;
      var due = addMonths(last || thing.added, last ? c.months : 0);
      return { job: c.job, months: c.months, last: last, due: due, inDays: days(today, due) };
    }).sort(function (a, b) { return a.inDays - b.inDays; });
  }

  function note(prob, trail, model) {
    var out = ['Repair request', 'Item: ' + prob.item.name + (model ? ' (' + model + ')' : ''), 'Problem: ' + prob.title];
    if (trail.length) {
      out.push('', 'Already checked:');
      trail.forEach(function (t, i) {
        var c = prob.checks[i];
        out.push(t === 'no' ? '- ' + c.q + ' No.' : t === 'pro' ? '- ' + c.q + ' Yes. Likely: ' + c.fix.title + '.' : '- Tried: ' + c.fix.title + '. It did not help.');
      });
    }
    out.push('', 'Please tell me the price, with parts, before you start.');
    return out.join('\n');
  }

  return { parse: parse, search: search, decide: decide, iso: iso, date: date, addMonths: addMonths, days: days, age: age, careFor: careFor, note: note };
})();
if (typeof module !== 'undefined') module.exports = Core;
