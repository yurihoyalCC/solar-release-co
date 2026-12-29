// Runs on the build machine from the exported workspace root: node apply-header.js <dir with the header files>
// Adds the SiteScrollHeader component to site code and makes it the only content of the site header.
const fs = require('fs');
const path = require('path');
const src = process.argv[2];
const rd = (f) => fs.readFileSync(f, 'utf8');
const wr = (f, s) => fs.writeFileSync(f, s);

// ---- 1. component files
const comp = 'packages/site-code/src/extensions/site/components/site-scroll-header';
for (const f of ['site-scroll-header.props.ts', 'site-scroll-header.tsx', 'site-scroll-header.module.css', 'component.preview.tsx']) wr(path.join(comp, f), rd(path.join(src, f)));
const pkgFile = 'packages/site-code/package.json';
const pkg = JSON.parse(rd(pkgFile));
pkg.exports = pkg.exports || {};
pkg.exports['./SiteScrollHeader'] = './src/extensions/site/components/site-scroll-header/component.tsx';
wr(pkgFile, JSON.stringify(pkg, null, 2) + '\n');

// ---- 2. header bundle
const globals = 'packages/site-app/src/global/components';
const hdrDir = fs.readdirSync(globals).find((d) => d.startsWith('Header_'));
const H = path.join(globals, hdrDir);
const structure = rd(`${H}/structure.jsx`);
const pick = (re, what) => { const m = structure.match(re); if (!m) throw new Error('header: ' + what + ' not found'); return m[1]; };
const section = pick(/<HeaderSection id="([^"]+)"/, 'section id');
const inner = pick(/<InternalContainer\s+id="([^"]+)"/, 'container id');
const bg = pick(/backgroundLayer=\{\[<Background id="([^"]+)"/, 'background id');
// keep one copy of the header as the editor left it (never overwritten by a second run)
if (!fs.existsSync('/tmp/hdr-backup/structure.jsx')) {
  fs.mkdirSync('/tmp/hdr-backup/servicesConfigs', { recursive: true });
  for (const f of ['structure.jsx', 'layout.css', 'style.css', 'unmapped.json', 'servicesConfigs/index.ts', 'servicesConfigs/interactions.ts']) if (fs.existsSync(`${H}/${f}`)) fs.copyFileSync(`${H}/${f}`, `/tmp/hdr-backup/${f}`);
}
// the old header's animations name elements that are being replaced
if (fs.existsSync(`${H}/servicesConfigs/interactions.ts`)) wr(`${H}/servicesConfigs/interactions.ts`, "import type {IInteractionsServiceConfig} from '@wix/site-service-interactions'\n\nexport const interactions: IInteractionsServiceConfig = {\n    effects: {},\n    interactions: []\n}\n");

wr(`${H}/structure.jsx`, `import { Header } from '@wix/origami-system-components/Header'
import { HeaderSection } from '@wix/origami-system-components/HeaderSection'
import { Background } from '@origami-wrappers/wixSystemElements/background'
import InternalContainer from '@wix/origami-system-components/InternalContainer'
import SiteScrollHeader from '@site/site-code/SiteScrollHeader'

export const Structure = ({ id, className }) => (
    <Header id={id} className={className}>
        {/** @name "Header" */}
        <HeaderSection id="${section}" className="${section}">
            <InternalContainer
                id="${inner}"
                className="${inner}"
                backgroundLayer={[<Background id="${bg}" className="${bg}" />]}
            >
                <SiteScrollHeader id="site-hdr" className="site-hdr" />
            </InternalContainer>
        </HeaderSection>
    </Header>
)
`);

// keep only the rules of elements that are still in the header
const keep = new Set([section, inner, bg]);
function split(css) {
  // top-level statements: [prelude, body] pairs
  const out = []; let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    let depth = 1, j = open + 1;
    while (j < css.length && depth) { if (css[j] === '{') depth++; else if (css[j] === '}') depth--; j++; }
    out.push([css.slice(i, open).trim(), css.slice(open + 1, j - 1)]);
    i = j;
  }
  return out;
}
function filter(css, indent) {
  const kept = [];
  for (const [prelude, body] of split(css)) {
    if (prelude.startsWith('@media')) { const innerCss = filter(body, indent + '    '); kept.push(`${indent}${prelude} {\n${innerCss}${indent}}\n`); continue; }
    const m = prelude.match(/^\.([A-Za-z0-9_-]+)$/);
    if (m && keep.has(m[1])) kept.push(`${indent}${prelude} {${body}}\n`);
  }
  return kept.join('');
}
const rule = (ref, indent) => `${indent}.site-hdr {
${indent}    --spx-ref-width: ${ref};
${indent}    --spx-resolver-type: scale;
${indent}    width: 100%;
${indent}    height: auto;
${indent}    min-width: 0px;
${indent}    grid-row: 1 / 2;
${indent}    grid-column: 1 / 2;
${indent}    align-self: start;
${indent}    justify-self: start;
${indent}    margin-top: --spx(0);
${indent}    margin-bottom: --spx(0);
${indent}    margin-left: --spx(0);
${indent}    margin-right: --spx(0)
${indent}}
`;
let layout = filter(rd(`${H}/layout.css`), '');
const mediaAt = layout.indexOf('@media');
if (mediaAt < 0) throw new Error('header layout: no mobile block');
layout = layout.slice(0, mediaAt) + rule(1280, '') + layout.slice(mediaAt).replace(/\}\n$/, rule(390, '    ') + '}\n');
// the bar spans the full width on phones too
layout = layout.replace(/padding-left: --spx\(24\)/g, 'padding-left: --spx(0)').replace(/padding-right: --spx\(24\)/g, 'padding-right: --spx(0)');
wr(`${H}/layout.css`, layout);
let style = filter(rd(`${H}/style.css`), '');
style = style.replace(/--backgroundColor: [^;\n]+/, '--backgroundColor: transparent');
wr(`${H}/style.css`, style);
const um = JSON.parse(rd(`${H}/unmapped.json`));
for (const k of Object.keys(um.components || {})) if (!keep.has(k)) delete um.components[k];
wr(`${H}/unmapped.json`, JSON.stringify(um, null, 4) + '\n');
console.log('header applied:', hdrDir, 'kept', [...keep].join(', '));
