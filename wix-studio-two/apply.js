// Runs on the site's machine from the workspace root: node /tmp/gen/apply.js <base|pages> [slugs]
const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const A = 'packages/site-app/src';
const G = '/tmp/gen/out';
const mode = process.argv[2];
const rd = (f) => fs.readFileSync(f, 'utf8');
const wr = (f, s) => fs.writeFileSync(f, s);

if (mode === 'base') {
  // ---- theme
  const T = `${A}/global/themes/theme.css`;
  let t = rd(T);
  const set = (name, val, nth = 0) => {
    const re = new RegExp(`(^[ \\t]*--wst-${name}:[ \\t]*)[^;\\n]*`, 'gm');
    let i = -1, hit = false;
    t = t.replace(re, (m, p) => { i++; if (i === nth) { hit = true; return p + val; } return m; });
    if (!hit) throw new Error('theme token not found: ' + name + ' #' + nth);
  };
  set('base-2-color', '#0B1A3E'); set('shade-1-color', '#F4F6FA'); set('shade-3-color', '#6B7280'); set('accent-1-color', '#2EC3E5');
  const type = { 'heading-1': [700, 72, '0.95em', 40, '1em', 'space grotesk'], 'heading-2': [700, 52, '1em', 32, '1.05em', 'space grotesk'], 'heading-3': [700, 36, '1.1em', 28, '1.1em', 'space grotesk'], 'heading-4': [700, 28, '1.2em', 24, '1.2em', 'space grotesk'], 'heading-5': [700, 24, '1.2em', 21, '1.2em', 'space grotesk'], 'heading-6': [700, 20, '1.3em', 18, '1.3em', 'space grotesk'], 'paragraph-1': [400, 18, '1.55em', 16, '1.55em', 'inter'], 'paragraph-2': [400, 16, '1.5em', 15, '1.5em', 'inter'], 'paragraph-3': [400, 14, '1.45em', 13, '1.45em', 'inter'] };
  for (const [k, [w, d, lh, m, lhm, fam]] of Object.entries(type)) {
    set(`${k}-font`, `normal normal ${w} --spx(${d})/${lh} ${fam}`, 0);
    set(`${k}-font`, `normal normal ${w} --spx(${m})/${lhm} ${fam}`, 1);
  }
  set('heading-1-letter-spacing', '-0.02em'); set('heading-2-letter-spacing', '-0.02em');
  for (const n of [1, 2, 3]) set(`paragraph-${n}-color`, 'var(--wst-shade-3-color)');
  for (const slot of ['primary', 'secondary']) {
    for (const s of ['top', 'bottom']) set(`button-${slot}-padding-${s}`, '--spx(14)');
    for (const s of ['left', 'right']) set(`button-${slot}-padding-${s}`, '--spx(28)');
    for (const c of ['top-left', 'top-right', 'bottom-left', 'bottom-right']) set(`button-${slot}-border-${c}-radius`, '--spx(14)');
    set(`button-${slot}-color`, 'var(--wst-base-2-color)');
  }
  for (const s of ['left', 'right', 'top', 'bottom']) { set(`button-secondary-border-${s}-color`, 'var(--wst-accent-1-color)'); set(`button-secondary-border-${s}-width`, '2px'); }
  wr(T, t);

  // ---- menu
  const page = (label, href) => ({ label, link: { target: '_self', href } });
  wr(`${A}/global/menus/CUSTOM_MAIN_MENU.json`, JSON.stringify({ name: 'Custom Main Menu', items: [page('Home', '/'), page('About', '/about'), page('Services', '/services'), page('Payment', '/payment'), page('Portal', '/portal')] }));

  // ---- header: text wordmark instead of the placeholder logo
  const H = `${A}/global/components/Header_mb7ogqqn`;
  let hs = rd(`${H}/structure.jsx`);
  const a = hs.indexOf('<SiteLogo');
  const b = hs.indexOf('<Menu');
  if (a < 0 || b < 0) throw new Error('header logo/menu not found');
  hs = hs.slice(0, a) + `<WRichText className="hdr-logo" richText={{ html: '<p>Solar Release Co.</p>', id: 'dataItem-hdr-logo', type: 'Builder.RichText' }} />\n                ` + hs.slice(b);
  hs = hs.replace("import { SiteLogo } from '@origami-wrappers/wixEditorElements/sitelogo'", "import { WRichText } from '@origami-wrappers/wixEditorElements/wrichtext'");
  wr(`${H}/structure.jsx`, hs);
  const dropLogo = (s) => s.replace(/[ \t]*\.comp-mvjn9k3a \{[^}]*\}\n/g, '');
  let hl = dropLogo(rd(`${H}/layout.css`));
  const logoD = `.hdr-logo {\n    --spx-ref-width: 1280;\n    --spx-resolver-type: scale;\n    width: 30%;\n    height: auto;\n    min-width: 0px;\n    grid-row: 1 / 2;\n    grid-column: 1 / 2;\n    align-self: start;\n    justify-self: start;\n    margin-top: --spx(26);\n    margin-bottom: --spx(26);\n    margin-left: --spx(102);\n    margin-right: --spx(0)\n}\n`;
  const logoM = `    .hdr-logo {\n        --spx-ref-width: 390;\n        --spx-resolver-type: scale;\n        width: 70%;\n        height: auto;\n        min-width: 0px;\n        grid-row: 1 / 2;\n        grid-column: 1 / 2;\n        align-self: start;\n        justify-self: start;\n        margin-top: --spx(22);\n        margin-bottom: --spx(22);\n        margin-left: --spx(0);\n        margin-right: --spx(0)\n    }\n`;
  let n = 0;
  hl = hl.replace(/^([ \t]*)\.comp-mu1byz6d \{/gm, (m) => { n++; return (n === 1 ? logoD : logoM) + m; });
  if (n !== 2) throw new Error('header layout menu rules: ' + n);
  hl = hl.replace('width: --spx(280);', 'width: --spx(470);').replace('margin-right: --spx(14.984)', 'margin-right: --spx(102)');
  wr(`${H}/layout.css`, hl);
  let hst = dropLogo(rd(`${H}/style.css`));
  const q = (s) => `font: var(--wst-${s}-font);\n    color: var(--wst-${s}-color);\n    letter-spacing: var(--wst-${s}-letter-spacing);\n    text-decoration-line: var(--wst-${s}-text-decoration)`;
  hst = `.hdr-logo {\n    --spx-ref-width: 1280;\n    --spx-resolver-type: scale;\n    ${q('heading-6')}\n}\n` + hst;
  wr(`${H}/style.css`, hst);

  // ---- footer: navy band with the site's own lines
  const F = `${A}/global/components/Footer_kbgakgyt`;
  let fsx = rd(`${F}/structure.jsx`);
  const legal = JSON.parse(rd('/tmp/gen/legal.json'));
  const e = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const fhtml = legal.footerDisclosure.split('\n').map((l) => `<p>${e(l)}</p>`).join('')
    + '<p>&nbsp;</p><p><a href="/terms-of-service">Terms of Service</a> &middot; <a href="/privacy-policy">Privacy Policy</a> &middot; <a href="/refund-policy">Refund Policy</a> &middot; <a href="/accessibility-statement">Accessibility Statement</a></p>'
    + '<p>Phone: (855) 396-5090 &middot; Email: clientcare@solarreleaseco.com</p><p>Office Address: 1724 S Luster Ave, Springfield, MO 65804</p>'
    + '<p>&copy; 2026 Solar Release Co. All rights reserved.</p>';
  fsx = fsx.replace(/html: '[^\n]*',\n/, () => `html: ${JSON.stringify(fhtml)},\n`);
  if (!fsx.includes('SERVICE SCOPE DISCLOSURE')) throw new Error('footer text not replaced');
  wr(`${F}/structure.jsx`, fsx);
  let fst = rd(`${F}/style.css`);
  fst = fst.replace('color: var(--wst-paragraph-3-color);', 'color: var(--wst-base-1-color);').replace('text-align: center;', 'text-align: start;').replace('--backgroundColor: var(--wst-base-1-color);', '--backgroundColor: var(--wst-base-2-color);');
  wr(`${F}/style.css`, fst);
  let fl = rd(`${F}/layout.css`);
  fl = fl.replace('width: 36.57%;', 'width: 80%;');
  wr(`${F}/layout.css`, fl);
  console.log('base applied');
}

if (mode === 'pages') {
  const slugs = process.argv[3].split(',');
  const home = `${A}/pages/(home)`;
  for (const slug of slugs) {
    const meta = JSON.parse(rd(`${G}/${slug}/meta.json`));
    const dir = `${A}/pages/${slug}`;
    if (slug !== '(home)' && !fs.existsSync(dir)) {
      cp.execFileSync('cp', ['-R', home, dir]);
      const g = `${dir}/_generated`;
      fs.renameSync(`${g}/Home.jsx`, `${g}/${meta.name}.jsx`);
      fs.renameSync(`${g}/Home.css`, `${g}/${meta.name}.css`);
      wr(`${g}/${meta.name}.jsx`, rd(`${g}/${meta.name}.jsx`).replace('function Home()', `function ${meta.name}()`).replace("'./Home.css'", `'./${meta.name}.css'`));
      wr(`${g}/index.jsx`, rd(`${g}/index.jsx`).replace('./Home.jsx', `./${meta.name}.jsx`));
    }
    // keep media already uploaded to this site: reuse its ids instead of the source image addresses
    const media = {};
    if (fs.existsSync(`${dir}/structure.jsx`)) for (const m of rd(`${dir}/structure.jsx`).matchAll(/name: '([^']+)'[^}]*?uri: '([^']+)'/g)) if (!m[2].startsWith('http')) media[m[1]] = m[2];
    for (const f of ['layout.css', 'style.css']) wr(`${dir}/${f}`, rd(`${G}/${slug}/${f}`));
    wr(`${dir}/structure.jsx`, rd(`${G}/${slug}/structure.jsx`).replace(/name: '([^']+)', uri: '(https:[^']+)'/g, (all, n) => (media[n] ? `name: '${n}', uri: '${media[n]}'` : all)));
    if (fs.existsSync(`${G}/${slug}/interactions.ts`)) {
      wr(`${dir}/servicesConfigs/interactions.ts`, rd(`${G}/${slug}/interactions.ts`));
      wr(`${dir}/servicesConfigs/index.ts`, "import {interactions} from './interactions'\n\nexport default {\n    '@wix/site-service-interactions': interactions\n}\n");
    }
    const add = JSON.parse(rd(`${G}/${slug}/unmapped.add.json`));
    const um = JSON.parse(rd(`${dir}/unmapped.json`));
    if (slug === '(home)') delete um.components['comp-mv6f7ikg'];
    else um.components = {};
    Object.assign(um.components, add);
    wr(`${dir}/unmapped.json`, JSON.stringify(um, null, 4) + '\n');
    console.log('page written', slug);
  }
}
