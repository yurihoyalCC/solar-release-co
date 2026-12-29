// Run on the build machine: fixes the scaffolded extension file in place (keeps its generated id).
const fs = require('fs');
const f = process.argv[2];
let s = fs.readFileSync(f, 'utf8');
s = s.replace("import { deepmerge } from 'deepmerge-ts';\n", '');
s = s.replace(/editorElement: deepmerge\(\s*editorElementWithDefaults,\s*\{\s*layout: \{[^}]*\},\s*\}\s*\),/, `editorElement: {
    ...editorElementWithDefaults,
    layout: {
      resizeDirection: LAYOUT.RESIZE_DIRECTION.horizontal,
      contentResizeDirection: LAYOUT.CONTENT_RESIZE_DIRECTION.vertical,
    },
  },`);
s = s.replace('displayName: "site-scroll-header"', 'displayName: "Site Scroll Header"');
s = s.replace('pixels: 250,', 'pixels: 1200,');
if (s.includes('deepmerge') || !s.includes('RESIZE_DIRECTION.horizontal,') || !s.includes('pixels: 1200')) throw new Error('extension patch did not apply');
fs.writeFileSync(f, s);
console.log('extension patched');
