# Wix Studio Two build scripts

These scripts re-create this site's five pages as an unpublished Wix Studio Two site.
They run on the Wix build machine for that site, not in the browser, and are not part of the deployed website.

- `pages.js`: the content of each page (sections, text, images, buttons).
- `gen.js`: turns `pages.js` into the page files Wix Studio Two imports.
- `apply.js`: applies the theme, header, footer and menu, and writes the pages into the exported Wix workspace.
