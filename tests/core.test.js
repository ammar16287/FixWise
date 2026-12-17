// Run: node tests/core.test.js
const assert = require('assert');
const A = '../app/src/main/assets/';
const Core = require(A + 'core.js');
const items = Core.parse(require(A + 'guides.js'));

const probs = items.flatMap(i => i.problems), fixes = probs.flatMap(p => p.checks.map(c => c.fix));
assert.equal(items.length, 10);
const ids = [...items, ...probs].map(x => x.id);
assert.equal(new Set(ids).size, ids.length, 'ids are unique');
items.forEach(i => assert(i.problems.length >= 4 && i.care.length >= 2, i.id));
probs.forEach(p => { assert(p.checks.length >= 3, p.id); p.checks.forEach(c => { assert(c.fix, c.q); assert(c.q.endsWith('?'), c.q); }); });
fixes.forEach(f => assert(f.steps.length >= 2 || f.id === 'clock_noise.0', f.id));

// Every picture named in the guides is drawn in pictures.js, and every drawing is used.
const vm = require('vm'), ctx = {};
vm.runInNewContext(require('fs').readFileSync(require.resolve(A + 'pictures.js'), 'utf8'), ctx);
const used = fixes.flatMap(f => Object.values(f.pics).map(p => p.id));
used.forEach(id => assert(ctx.PICS[id], 'picture missing: ' + id));
Object.keys(ctx.PICS).forEach(id => assert(used.includes(id), 'picture not used: ' + id));
assert.throws(() => Core.parse('@item x | X | 5\n@problem p | P\n? Q?\n> F | 1 | 5 | None | None\n~ a | no step yet'));

const top = q => (Core.search(items, q)[0] || {}).id;
const cases = {
  'phone not charging': 'phone_charge', 'my car wont start': 'car_start', 'AC not cooling': 'ac_cool', 'tv no sound': 'tv_sound',
  'laptop slow': 'lap_slow', 'clock stopped': 'clock_stop', 'puncture bicycle': 'cycle_flat', 'motorcycle chain loose': 'bike_chain',
  'washing machine not draining': 'wa_drain', 'fridge not cold': 'fr_cool', 'cracked screen': 'phone_screen', 'overheating car': 'car_hot',
  'cell phone battery': 'phone_battery', 'spilled water on laptop': 'lap_keys', 'brakes squealing': 'car_brake', 'computer wont turn on': 'lap_on'
};
for (const q in cases) assert.equal(top(q), cases[q], q + ' -> ' + top(q));
assert.deepEqual(Core.search(items, 'zzzz'), []);
assert.deepEqual(Core.search(items, '  '), []);

const v = (...a) => Core.decide(...a).verdict;
assert.equal(v(50, 500, 1, 8), 'repair');
assert.equal(v(400, 500, 1, 8), 'replace');
assert.equal(v(150, 500, 9, 8), 'replace');
assert.equal(v(40, 500, 20, 8), 'repair');
assert.equal(Core.decide(50, 0, 1, 8), null);
assert.equal(Core.decide(NaN, 100, 1, 8), null);
for (let a = 0; a < 20; a++) assert(Core.decide(1, 100, a, 8).limit >= Core.decide(1, 100, a + 1, 8).limit);

assert.equal(Core.addMonths('2026-01-31', 1), '2026-02-28');
assert.equal(Core.addMonths('2026-12-17', 12), '2027-12-17');
assert.equal(Core.days('2026-12-17', '2027-01-01'), 15);
assert.equal(Core.age('2024-12-17', '2026-12-17'), 2);
const t = { added: '2026-12-17', care: { [items[0].care[0].job]: '2026-12-01' } };
const care = Core.careFor(t, items[0], '2026-12-17');
assert.equal(care[0].inDays, 0); assert.equal(care[3].due, '2027-01-01');
assert(Core.note(probs[0], ['no', 'tried'], 'Corolla 2012').includes('Tried: Clean and tighten the terminals'));
console.log(`OK: ${items.length} items, ${probs.length} problems, ${fixes.length} fixes, ${fixes.reduce((n, f) => n + f.steps.length, 0)} steps`);
