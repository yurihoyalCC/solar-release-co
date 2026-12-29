// Runs on the build machine from the exported workspace root.
// Stores the header's page links on the site the way the footer's links are stored (as Wix page links),
// instead of leaving them as fallback values inside the component's code.
const fs = require('fs');
const path = require('path');
const globals = 'packages/site-app/src/global/components';
const dir = fs.readdirSync(globals).find((d) => d.startsWith('Header_'));
const file = path.join(globals, dir, 'structure.jsx');
const src = fs.readFileSync(file, 'utf8');
const m = src.match(/<SiteScrollHeader id="([^"]+)" className="([^"]+)" \/>/);
if (!m) throw new Error('header: the plain SiteScrollHeader tag was not found (already has links, or the header changed)');
const page = (href) => `{ target: '_self', href: '${href}' }`;
const pad = ' '.repeat(20);
const tag = `<SiteScrollHeader
${pad}id="${m[1]}"
${pad}className="${m[2]}"
${pad}brandLink={${page('/')}}
${pad}links={[
${pad}    { label: 'Home', link: ${page('/')} },
${pad}    { label: 'About', link: ${page('/about')} },
${pad}    { label: 'Services', link: ${page('/services')} },
${pad}    { label: 'Payment', link: ${page('/payment')} },
${pad}]}
${pad}portalLink={${page('/portal')}}
${' '.repeat(16)}/>`;
fs.writeFileSync(file, src.replace(m[0], tag));
console.log('header links stored on', m[1]);
