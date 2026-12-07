# GlitchOut Co. — Preservation-First Code Cleanup

**Scope:** Original GitHub Pages HTML/CSS website. No redesign or rewriting of case-study lore.

## Changes made

1. **Fixed navigation:** Repaired `Contact_us.html` → `index.html` (case-sensitive path), and switched internal site navigation on case-study pages from absolute `naequarwe.github.io` URLs to relative paths. This makes the site easier to preview or migrate.
2. **Fixed stylesheet loading:** Repaired `fel="stylesheet"` on the contact page, and moved every stylesheet link into the document `<head>` in the same cascading order.
3. **Preserved the loading animation:** Extracted the repeated 3-second JavaScript loader into one shared, simple `JS/page-loader.js`. Each page references that script with the correct relative path. Added a `<noscript>` fallback so the content remains visible if visitors disable JavaScript.
4. **Repaired HTML markup:** Corrected invalid paragraph/list/table nesting, one broken italic tag, and duplicate HTML IDs on profile table rows. The table styles now use reusable CSS classes.
5. **Improved document setup:** Added UTF-8 declarations, mobile viewport settings, and language metadata.
6. **Mobile improvements:** Added targeted CSS safeguards for narrow screens: responsive layout columns, wide fixed-width panels, long headers, image scaling, and mobile navigation.
7. **CSS fixes:** Replaced a local Windows `C:` image reference with the already-present site asset; corrected specific selectors and syntax, and enabled keyboard focus for the case-study dropdown.
8. **Small robustness changes:** Fixed `noopener` spelling for external new-tab links and corrected intended custom font references where the font name was wrong.

## Explicitly preserved

- **All eight original HTML pages** and their case-study prose (visible text verified unchanged).
- **All 25 image and font assets** (byte-for-byte unchanged, including duplicates and large images).
- Existing HTML paths and folder names, styling palette, illustrations, glitch animations, custom fonts, and the three-second loading screen.
- Existing external URLs, the third-party Jotform contact form, GitHub project metadata and workflow files.

## Checks performed

- 8 of 8 pages parsed without HTML parser warnings.
- 0 broken local HTML links, image links, stylesheet links, or script links.
- CSS asset path check: all 16 local `url(...)` references were verified.
- JavaScript syntax validation: passed.
- No missing language or viewport declarations.
- No remaining `<link>` stylesheet elements in the body.
- No external new-tab link missing both `noopener` and `noreferrer` protections.
- Visible text matched the original on all eight pages after script/style text was excluded.
- All 25 original image and font files preserved byte-for-byte.

## What still needs your browser test

This environment prevented a Chromium browser preview, so **visual parity and live functionality have not been fully tested**. Please preview both desktop and mobile layouts, scroll through each case-study page, open the dropdown navigation, and check that the loader disappears after approximately three seconds.

The **Jotform** form, YouTube, Instagram, Discord, and other external services were not network-verified. They may need updated links or credentials if they have changed since the site was written.

A legacy 42Crunch GitHub Actions workflow was deliberately left untouched to preserve repository automation. Review it separately if you plan to redeploy.

## How to use

Unzip the package, open `index.html` in a browser or serve the folder locally, and compare it against your original site. When satisfied, copy the cleaned project to a separate Git branch or repository commit before publishing.

If the site is hosted using the existing GitHub Pages repository, keep the exact folder/file names (including lowercase `index.html` and the `Case studies` directory). **Do not delete the new `JS` directory**, because each page now uses it for the loader.
