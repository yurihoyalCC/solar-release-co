// Runs on the build machine from the exported workspace root.
// On phones the pinned 64px header bar sits over the home hero, so give the hero's first section room at the top.
const fs = require('fs');
const dir = 'packages/site-app/src/pages/(home)';
const jsx = fs.readFileSync(`${dir}/structure.jsx`, 'utf8');
const at = jsx.indexOf('<Section');
const m = jsx.slice(at).match(/<InternalContainer\s+(?:id="[^"]+"\s+)?className="([^"]+)"/);
if (at < 0 || !m) throw new Error('home hero container not found');
const cls = m[1];
let css = fs.readFileSync(`${dir}/layout.css`, 'utf8');
const media = css.indexOf('@media');
const start = css.indexOf(`.${cls} {`, media);
if (media < 0 || start < 0) throw new Error('home hero mobile rule not found');
const end = css.indexOf('\n    }\n', css.indexOf('@origami-target', start));
const block = css.slice(start, end);
const next = block.replace(/padding-top: [^;\n]+/, 'padding-top: 96px');
if (next === block && !/padding-top: 96px/.test(block)) throw new Error('home hero mobile padding-top not found');
fs.writeFileSync(`${dir}/layout.css`, css.slice(0, start) + next + css.slice(end));
console.log('home hero mobile top padding ->', (next.match(/padding-top: [^;\n]+/) || [])[0], 'on', cls);
