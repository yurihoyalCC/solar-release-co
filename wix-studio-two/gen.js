// Generates Studio Two page files (structure.jsx, layout.css, style.css, unmapped.json) from a compact spec.
const fs = require('fs');
const path = require('path');
const D = 1280, M = 375;
const RAW = 'https://raw.githubusercontent.com/yurihoyalCC/solar-release-co/545b57da9ba26da735fab83f63a7827e9e871c77/images/';
const IMG = {
  hero: ['hero_solar_rooftop.jpg', 864, 1184, 'Aerial view of a house with rooftop solar panels'],
  problem: ['problem_family_home.jpg', 864, 1184, 'Family reviewing paperwork at home'],
  process: ['process_consultation.jpg', 864, 1184, 'Consultation at a desk'],
  report: ['report_contract_v2.jpg', 864, 1184, 'Contract with highlighted clauses and a pen'],
  legal: ['legal_partner_meeting.jpg', 864, 1184, 'Two legal partners reviewing documents'],
  about: ['about_hero_office.jpg', 1344, 768, ''],
  services: ['services_hero.jpg', 1344, 768, ''],
  payment: ['payment_hero.jpg', 1344, 768, ''],
  portal: ['portal_hero.jpg', 1344, 768, ''],
};
const TEL = { type: 'PhoneLink', phoneNumber: '+18553965090' };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---- element constructors
const T = (st, text, o = {}) => ({ k: 'text', st, text, ...o });
const UL = (items, o = {}) => ({ k: 'text', st: o.st || 'p1', list: items, ...o });
const PIC = (key, o = {}) => ({ k: 'img', key, ...o });
const BTN = (label, kind, link, o = {}) => ({ k: 'btn', label, kind, link, ...o });
const ROW = (btns, o = {}) => ({ k: 'row', btns, ...o });
const V = (bg, els, o = {}) => ({ t: 'v', bg, els, ...o });
const C = (bg, cols, cells, o = {}) => ({ t: 'c', bg, cols, cells, ...o });

const STYLE = { h1: 'heading-1', h2: 'heading-2', h3: 'heading-3', h5: 'heading-5', h6: 'heading-6', p1: 'paragraph-1', p2: 'paragraph-2', p3: 'paragraph-3', eyebrow: 'paragraph-3' };
const TAG = { h1: 'h1', h2: 'h2', h3: 'h3', h5: 'h5', h6: 'h6', p1: 'p', p2: 'p', p3: 'p', eyebrow: 'p' };
const BG = { white: 'var(--wst-base-1-color)', navy: 'var(--wst-base-2-color)', cloud: 'var(--wst-shade-1-color)' };

function build(page) {
  const jsx = [], lay = [], layM = [], sty = [], styM = [];
  const used = new Set();
  const anim = [];
  const animate = (cls, pos, isImg) => { if (page.animate === false) return; anim.push({ cls, delay: Math.min((pos.row - 1) * 100, 600), duration: isImg ? 900 : 700, direction: (isImg && pos.side) || 'bottom', parallax: isImg && cls === 'hs1-c2-e1' }); };
  const unmappedAdd = {};
  const rule = (arr, sel, lines, target) => {
    let s = `${sel} {\n` + lines.map((l) => '    ' + l + ';').join('\n');
    if (target) s += `\n    @origami-target internal-container-content-wrapper {\n` + target.map((l) => '        ' + l + ';').join('\n') + '\n    }';
    arr.push(s + '\n}');
  };
  const ref = (w) => [`--spx-ref-width: ${w}`, '--spx-resolver-type: scale'];
  const sp = (n) => `--spx(${n})`;

  function leaf(el, cls, dark, pos, ind) {
    // pos: {row, last, alignC}
    const gap = el.mb !== undefined ? el.mb : (pos.last ? 0 : (el.k === 'text' && (el.st === 'eyebrow') ? 12 : el.k === 'text' && el.st[0] === 'h' ? 20 : 20));
    const js = el.center || pos.alignC ? 'center' : 'start';
    const place = (w) => [`grid-row: ${pos.row} / ${pos.row + 1}`, 'grid-column: 1 / 2', 'align-self: start', `justify-self: ${js}`];
    if (el.k === 'text') {
      used.add('WRichText');
      let html;
      if (el.list) html = '<ul>' + el.list.map((i) => `<li><p>${esc(i)}</p></li>`).join('') + '</ul>';
      else html = el.text.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => `<${TAG[el.st]}>${esc(l)}</${TAG[el.st]}>`).join('');
      animate(cls, pos, false);
      jsx.push(`${ind}<WRichText id="${cls}" className="${cls}" richText={{ html: ${JSON.stringify(html)}, id: 'dataItem-${cls}', type: 'Builder.RichText' }} />`);
      const w = el.w || 100;
      rule(lay, '.' + cls, [...ref(D), `width: ${w}%`, 'height: auto', 'min-width: 0px', ...place(), `margin-top: ${sp(0)}`, `margin-bottom: ${sp(gap)}`, `margin-left: ${sp(0)}`, `margin-right: ${sp(0)}`]);
      rule(layM, '.' + cls, [...ref(M), 'width: 100%', 'height: auto', 'min-width: 0px', ...place(), 'margin-top: 0px', `margin-bottom: ${Math.round(gap * 0.8)}px`, 'margin-left: 0px', 'margin-right: 0px']);
      const slot = STYLE[el.st];
      let color = `var(--wst-${slot}-color)`;
      if (el.st === 'eyebrow' || el.color === 'cyan') color = 'var(--wst-accent-1-color)';
      else if (dark) color = 'var(--wst-base-1-color)';
      else if (el.color === 'navy') color = 'var(--wst-base-2-color)';
      const ta = el.center || pos.alignC ? 'center' : 'start';
      const lines = [...ref(D), `font: var(--wst-${slot}-font)`, `color: ${color}`, `letter-spacing: var(--wst-${slot}-letter-spacing)`, `text-decoration-line: var(--wst-${slot}-text-decoration)`, `text-align: ${ta}`];
      if (el.st === 'eyebrow') lines.push('text-transform: uppercase');
      rule(sty, '.' + cls, lines);
      rule(styM, '.' + cls, [...ref(M), `text-align: ${ta}`]);
    } else if (el.k === 'img') {
      used.add('Image');
      const [f, w, h, alt] = IMG[el.key];
      animate(cls, pos, true);
      jsx.push(`${ind}<Image id="${cls}" className="${cls}" displayMode={'fill'} image={{ name: '${f}', uri: '${RAW + f}', width: ${w}, height: ${h}, alt: ${JSON.stringify(alt)}, type: 'Builder.Image' }} />`);
      const ar = el.ar || 1.15;
      rule(lay, '.' + cls, [...ref(D), 'width: 100%', `aspect-ratio: 1 / ${ar}`, 'max-width: 99999px', 'max-height: 99999px', ...place(), `margin-top: ${sp(0)}`, `margin-bottom: ${sp(gap)}`, `margin-left: ${sp(0)}`, `margin-right: ${sp(0)}`]);
      rule(layM, '.' + cls, [...ref(M), 'width: 100%', 'aspect-ratio: 1 / 0.9', 'max-width: 99999px', 'max-height: 99999px', ...place(), 'margin-top: 0px', `margin-bottom: ${gap}px`, 'margin-left: 0px', 'margin-right: 0px']);
      rule(sty, '.' + cls, [...ref(D), '--border-radius: 14px']);
    } else if (el.k === 'btn') {
      animate(cls, pos, false);
      button(el, cls, ind, true);
      const w = btnW(el.label);
      rule(lay, '.' + cls, [...ref(D), `width: ${sp(w)}`, 'height: auto', 'min-width: 0px', ...place(), `margin-top: ${sp(8)}`, `margin-bottom: ${sp(gap)}`, `margin-left: ${sp(0)}`, `margin-right: ${sp(0)}`]);
      rule(layM, '.' + cls, [...ref(M), 'width: 100%', 'height: auto', 'min-width: 0px', ...place(), 'margin-top: 6px', `margin-bottom: ${gap}px`, 'margin-left: 0px', 'margin-right: 0px']);
    } else if (el.k === 'row') {
      used.add('BoxContainer');
      animate(cls, pos, false);
      jsx.push(`${ind}<BoxContainer id="${cls}" className="${cls}" children={`);
      jsx.push(`${ind}    <InternalContainer className="${cls}-ic">`);
      el.btns.forEach((b, i) => {
        const bc = `${cls}-b${i + 1}`;
        button(b, bc, ind + '        ');
        const last = i === el.btns.length - 1;
        const l = [...ref(D), 'align-self: center', `order: ${i + 1}`, `width: ${sp(btnW(b.label))}`, 'height: auto'];
        if (!last) l.push(`margin-right: ${sp(16)}`);
        l.push('position: relative');
        rule(lay, '.' + bc, l);
        const m = [...ref(M), 'align-self: center', `order: ${i + 1}`, 'width: 100%', 'height: auto'];
        if (!last) m.push('margin-bottom: 12px');
        m.push('position: relative');
        rule(layM, '.' + bc, m);
      });
      jsx.push(`${ind}    </InternalContainer>`);
      jsx.push(`${ind}} />`);
      rule(lay, '.' + cls, [...ref(D), 'width: max-content', 'height: auto', 'min-height: 0px', ...place(), `margin-top: ${sp(8)}`, `margin-bottom: ${sp(gap)}`, `margin-left: ${sp(0)}`, `margin-right: ${sp(0)}`, 'position: relative']);
      rule(layM, '.' + cls, [...ref(M), 'width: 100%', 'height: auto', 'min-height: 0px', ...place(), 'margin-top: 6px', `margin-bottom: ${gap}px`, 'margin-left: 0px', 'margin-right: 0px', 'position: relative']);
      rule(lay, `.${cls}-ic`, [...ref(D), `min-width: ${sp(0)}`], ['display: flex', 'flex-direction: row', `padding-top: ${sp(0)}`, `padding-bottom: ${sp(0)}`, `padding-left: ${sp(0)}`, `padding-right: ${sp(0)}`]);
      rule(layM, `.${cls}-ic`, [...ref(M), `min-width: ${sp(0)}`], ['display: flex', 'flex-direction: column', 'padding-top: 0px', 'padding-bottom: 0px', 'padding-left: 0px', 'padding-right: 0px']);
    }
  }
  const btnW = (label) => Math.round(label.length * 9.2 + 64);
  function button(b, cls, ind, withId) {
    used.add('Button');
    const link = b.link.type ? { ...b.link, id: 'dataItem-' + cls + '-link' } : b.link;
    jsx.push(`${ind}<Button ${withId ? `id="${cls}" ` : ''}className="${cls}" label={${JSON.stringify(b.label)}} link={${JSON.stringify(link)}} />`);
    const slot = b.kind === 'secondary' ? 'secondary' : 'primary';
    sty.push(`.${cls} {\n    @apply --button-${slot};\n    --preset: baseButton;\n}`);
    sty.push(`.${cls} .label {\n    @apply --button-${slot}-label;\n}`);
  }
  function bgRules(cls, w1, w2) {
    const l = (w) => [...ref(w), 'width: auto', 'height: auto', 'align-self: stretch', 'justify-self: stretch', 'grid-row: 1 / -1', 'grid-column: 1 / -1'];
    rule(lay, '.' + cls, l(D));
    rule(layM, '.' + cls, l(M));
  }

  page.sections.forEach((s, si) => {
    const id = `${page.prefix}${si + 1}`;
    const dark = s.bg === 'navy';
    const row = si + 2;
    used.add('Section');
    let bgTag = `<Background className="${id}-bg" />`;
    if (s.photo) {
      const [f, w, h] = IMG[s.photo];
      bgTag = `<Background className="${id}-bg" fittingType="fill" focalPoint={{ x: 50, y: 50 }} image={{ name: '${f}', uri: '${RAW + f}', width: ${w}, height: ${h}, alt: '', type: 'Builder.Image' }} />`;
    }
    jsx.push(`        <Section id="${id}" className="${id}">`);
    jsx.push(`            <InternalContainer className="${id}-ic" backgroundLayer={[${bgTag}]}>`);
    if (s.anchor) unmappedAdd[id] = { anchors: { type: 'AnchorInfo', id: 'anchors-' + s.anchor.toLowerCase(), name: s.anchor } };
    rule(lay, '.' + id, [...ref(D), 'width: auto', 'height: auto', 'min-width: 0px', `min-height: ${sp(0)}`, 'max-width: 99999px', 'max-height: 99999px', `grid-row: ${row} / ${row + 1}`, 'grid-column: 1 / 2', 'align-self: stretch', 'justify-self: stretch', `margin-top: ${sp(0)}`, `margin-bottom: ${sp(0)}`, `margin-left: ${sp(0)}`, `margin-right: ${sp(0)}`]);
    rule(layM, '.' + id, [...ref(M), 'width: auto', 'height: auto', 'min-width: 0px', 'min-height: 0px', 'max-width: 99999px', 'max-height: 99999px', 'visibility: visible']);
    const py = s.py || 96, px = 102;
    const pad = [`padding-top: ${sp(py)}`, `padding-bottom: ${sp(py)}`, `padding-left: ${sp(px)}`, `padding-right: ${sp(px)}`, '--content-max-width: var(--contentMaxWidth, 99999999999px)'];
    const padM = ['padding-top: 48px', 'padding-bottom: 48px', 'padding-left: 24px', 'padding-right: 24px', '--content-max-width: var(--contentMaxWidth, 99999999999px)'];
    const ind = '                ';
    if (s.t === 'v') {
      const n = s.els.length;
      const rows = s.els.map((_, i) => (i === n - 1 ? '1fr' : 'min-content')).join(' ');
      rule(lay, `.${id}-ic`, [...ref(D), 'width: 100%', 'min-height: 0px'], ['position: relative', 'display: grid', 'grid-template-columns: minmax(0px, 1fr)', `grid-template-rows: ${rows}`, ...pad]);
      rule(layM, `.${id}-ic`, [...ref(M), 'width: 100%', 'min-height: 0px'], ['position: relative', 'display: grid', 'grid-template-columns: minmax(0px, 1fr)', `grid-template-rows: ${rows}`, ...padM]);
      s.els.forEach((el, i) => leaf(el, `${id}-e${i + 1}`, dark, { row: i + 1, last: i === n - 1, alignC: s.center }, ind));
    } else {
      const nRows = Math.max(...s.cells.map((c) => c.row));
      const cols = Array(s.cols).fill('minmax(0px, 1fr)').join(' ');
      rule(lay, `.${id}-ic`, [...ref(D), 'width: 100%', 'min-height: 0px'], ['position: relative', 'display: grid', `grid-template-columns: ${cols}`, `grid-template-rows: ${Array(nRows).fill('auto').join(' ')}`, `row-gap: ${sp(32)}`, `column-gap: ${sp(s.gap || 48)}`, ...pad]);
      rule(layM, `.${id}-ic`, [...ref(M), 'width: 100%', 'min-height: 0px'], ['position: relative', 'display: grid', 'grid-template-columns: minmax(0px, 1fr)', `grid-template-rows: ${Array(s.cells.length).fill('auto').join(' ')}`, 'row-gap: 24px', 'column-gap: 0px', ...padM]);
      s.cells.forEach((c, ci) => {
        const cc = `${id}-c${ci + 1}`;
        used.add('BoxContainer');
        const card = c.card;
        const cdark = card === 'navy' ? true : card ? false : dark;
        const bgAttr = card ? ` backgroundLayer={[<Background className="${cc}-bg" />]}` : '';
        jsx.push(`${ind}<BoxContainer className="${cc}" children={`);
        jsx.push(`${ind}    <InternalContainer className="${cc}-ic"${bgAttr}>`);
        const cell = (w, r, col) => [...ref(w), 'width: auto', 'height: auto', 'min-width: 0px', 'min-height: 0px', 'max-width: 99999px', 'max-height: 99999px', `grid-row: ${r} / ${r + 1}`, `grid-column: ${col}`, 'align-self: stretch', 'justify-self: stretch', 'position: relative'];
        const [a, b] = c.col;
        rule(lay, '.' + cc, cell(D, c.row, `${a} / ${b + 1}`));
        rule(layM, '.' + cc, cell(M, ci + 1, '1 / 2'));
        const n = c.els.length;
        const rws = Array(n).fill('auto').join(' ');
        const cp = card ? 28 : 0;
        rule(lay, `.${cc}-ic`, [...ref(D), `min-width: ${sp(0)}`], ['position: relative', 'display: grid', 'grid-template-columns: minmax(0px, 1fr)', `grid-template-rows: ${rws}`, `padding-top: ${sp(cp)}`, `padding-bottom: ${sp(cp)}`, `padding-left: ${sp(cp)}`, `padding-right: ${sp(cp)}`]);
        rule(layM, `.${cc}-ic`, [...ref(M), `min-width: ${sp(0)}`], ['position: relative', 'display: grid', 'grid-template-columns: minmax(0px, 1fr)', `grid-template-rows: ${rws}`, `padding-top: ${card ? 20 : 0}px`, `padding-bottom: ${card ? 20 : 0}px`, `padding-left: ${card ? 20 : 0}px`, `padding-right: ${card ? 20 : 0}px`]);
        if (card) {
          bgRules(`${cc}-bg`);
          rule(sty, `.${cc}-bg`, [...ref(D), `--backgroundColor: ${BG[card]}`, '--backgroundImage: none', '--backgroundColorOpacity: 1']);
          rule(sty, `.${cc}-ic`, [...ref(D), '--borderStartStartRadius: 14px', '--borderStartEndRadius: 14px', '--borderEndStartRadius: 14px', '--borderEndEndRadius: 14px']);
        }
        const side = s.cols === 2 && n === 1 && c.els[0].k === 'img' ? (a === 1 ? 'left' : 'right') : undefined;
        c.els.forEach((el, i) => leaf(el, `${cc}-e${i + 1}`, cdark, { row: i + 1, last: i === n - 1, alignC: c.center, side }, ind + '        '));
        jsx.push(`${ind}    </InternalContainer>`);
        jsx.push(`${ind}} />`);
      });
    }
    jsx.push('            </InternalContainer>');
    jsx.push('        </Section>');
    bgRules(`${id}-bg`);
    const b = [...ref(D), `--backgroundColor: ${BG[s.bg]}`, '--backgroundImage: none', '--backgroundColorOpacity: 1'];
    if (s.photo) b.push('--backgroundMediaOpacity: 0.28');
    rule(sty, `.${id}-bg`, b);
  });

  const imp = [
    "import Footer_kbgakgyt from '../../global/components/Footer_kbgakgyt'",
    "import Header_mb7ogqqn from '../../global/components/Header_mb7ogqqn'",
    "import { Page } from '@wix/origami-system-components/Page'",
    "import { Section } from '@wix/origami-system-components/Section'",
    "import { Background } from '@origami-wrappers/wixSystemElements/background'",
    "import InternalContainer from '@wix/origami-system-components/InternalContainer'",
  ];
  if (used.has('WRichText')) imp.push("import { WRichText } from '@origami-wrappers/wixEditorElements/wrichtext'");
  if (used.has('BoxContainer')) imp.push("import { BoxContainer } from '@origami-wrappers/wixEditorElements/boxcontainer'");
  if (used.has('Button')) imp.push("import { Button } from '@origami-wrappers/wixEditorElements/button'");
  if (used.has('Image')) imp.push("import { Image } from '@origami-wrappers/wixEditorElements/image'");
  const n = page.sections.length;
  const pid = page.id;
  const structure = `${imp.join('\n')}

export const Structure = () => (
    <Page
        id="${pid}"
        className="${pid}"
        data={{
            type: 'Page',
            id: '${pid}',
            title: '${page.title}',
            hideTitle: true,
            icon: '',
            descriptionSEO: '',
            metaKeywordsSEO: '',
            pageTitleSEO: '',
            hidePage: false,
            underConstruction: false,
            tpaApplicationId: 0,
            pageSecurity: { requireLogin: false },
            pageBackgrounds: {
                desktop: {
                    custom: true,
                    ref: {
                        type: 'BackgroundMedia',
                        color: '{color_11}',
                        alignType: 'top',
                        fittingType: 'fill',
                        scrollType: 'fixed',
                    },
                    isPreset: true,
                },
                mobile: {
                    custom: true,
                    ref: {
                        type: 'BackgroundMedia',
                        color: '{color_11}',
                        alignType: 'top',
                        fittingType: 'fill',
                        scrollType: 'fixed',
                        colorOverlay: '',
                        colorOverlayOpacity: 0,
                    },
                    isPreset: true,
                    mediaSizing: 'viewport',
                },
            },
            translationData: { uriSEOTranslated: false },
            ignoreBottomBottomAnchors: true,
            ogImage: '',
        }}
        header={<Header_mb7ogqqn id="comp-mb7ogqrp" className="comp-mb7ogqrp" />}
        footer={<Footer_kbgakgyt id="comp-kbgakxmn" className="comp-kbgakxmn" />}
        backgroundLayer={[<Background id="comp-muxt9fxx" className="comp-muxt9fxx" />]}
    >
${jsx.join('\n')}
    </Page>
)
`;
  const pageRules = `.${pid} {
    --spx-ref-width: 1265;
    --spx-resolver-type: scale;
    height: auto;
    display: grid;
    grid-template-columns: minmax(0px, 1fr);
    grid-template-rows: ${Array(n + 2).fill('auto').join(' ')};
    overflow-x: clip;
    overflow-y: clip;
    --spx-stopper-max: var(--scaling_stopper_max, 9999px)
}
.comp-mb7ogqrp {
    height: auto;
    min-width: 0px;
    min-height: --spx(0);
    max-width: 99999px;
    max-height: 99999px;
    grid-row: 1 / 2;
    grid-column: 1 / 2;
    align-self: stretch;
    justify-self: stretch;
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 1fr;
    padding-top: --spx(0);
    padding-bottom: --spx(0);
    padding-left: --spx(0);
    padding-right: --spx(0)
}
.comp-kbgakxmn {
    --spx-ref-width: 1265;
    --spx-resolver-type: scale;
    height: auto;
    min-width: 0px;
    min-height: --spx(0);
    max-width: 99999px;
    max-height: 99999px;
    grid-row: ${n + 2} / ${n + 3};
    grid-column: 1 / 2;
    align-self: stretch;
    justify-self: stretch;
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 1fr;
    padding-top: --spx(0);
    padding-bottom: --spx(0);
    padding-left: --spx(0);
    padding-right: --spx(0)
}
.comp-muxt9fxx {
    --spx-ref-width: 1280;
    --spx-resolver-type: scale;
    width: auto;
    height: auto;
    align-self: stretch;
    justify-self: stretch;
    grid-row: 1 / -1;
    grid-column: 1 / -1
}
`;
  const indent = (s) => s.split('\n').map((l) => '    ' + l).join('\n');
  const layout = pageRules + lay.join('\n') + '\n@media (--variants-mqxfr2bo1) {\n' + layM.map(indent).join('\n') + '\n}\n';
  const style = `.comp-muxt9fxx {
    --spx-ref-width: 1280;
    --spx-resolver-type: scale;
    --backgroundColor: var(--wst-base-1-color);
    --backgroundImage: none
}
` + sty.join('\n') + '\n@media (--variants-mqxfr2bo1) {\n' + styM.map(indent).join('\n') + '\n}\n';
  let interactions = null;
  if (anim.length) {
    const list = [];
    for (const a of anim) {
      const sel = '.' + a.cls;
      list.push({ trigger: 'viewEnter', key: a.cls, selector: sel, params: { threshold: 0.15 }, effects: [{ key: a.cls, selector: sel, effectId: `effects-${a.cls}-in`, fill: 'backwards', delay: a.delay, duration: a.duration, easing: 'cubicOut', namedEffect: { type: 'FloatIn', direction: a.direction } }] });
      if (a.parallax) list.push({ trigger: 'viewProgress', key: a.cls, selector: sel, effects: [{ key: a.cls, selector: sel, effectId: `effects-${a.cls}-parallax`, fill: 'both', rangeStart: { name: 'cover', offset: { value: 0, unit: 'percentage' } }, rangeEnd: { name: 'cover', offset: { value: 100, unit: 'percentage' } }, namedEffect: { type: 'ParallaxScroll', speed: 0.1 } }] });
    }
    interactions = "import type {IInteractionsServiceConfig} from '@wix/site-service-interactions'\n\nexport const interactions: IInteractionsServiceConfig = " + JSON.stringify({ effects: {}, interactions: list }, null, 4) + '\n';
  }
  return { structure, layout, style, unmappedAdd, interactions };
}

const pages = require('./pages.js')({ T, UL, PIC, BTN, ROW, V, C, TEL });
const out = path.join(__dirname, 'out');
fs.rmSync(out, { recursive: true, force: true });
const only = process.argv[2] ? process.argv[2].split(',') : null;
for (const p of pages) {
  if (only && !only.includes(p.slug)) continue;
  const r = build(p);
  const dir = path.join(out, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'structure.jsx'), r.structure);
  fs.writeFileSync(path.join(dir, 'layout.css'), r.layout);
  fs.writeFileSync(path.join(dir, 'style.css'), r.style);
  fs.writeFileSync(path.join(dir, 'unmapped.add.json'), JSON.stringify(r.unmappedAdd, null, 4));
  if (r.interactions) fs.writeFileSync(path.join(dir, 'interactions.ts'), r.interactions);
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ slug: p.slug, name: p.name, id: p.id }));
  console.log(p.slug, 'sections', p.sections.length, 'bytes', r.structure.length + r.layout.length + r.style.length);
}
