# Mockups

Throwaway mockups from the design rounds of 2026-12-08 to 2026-12-10. They are the visual reference for the build, not part of the site.

- `landing.html`, `projects.html` and `404.html`: the picked "Plate" look. Pastel paper, a Tyrian accent, and gods from Cartari's book. `plate.css` holds the styles for all three.
  - The landing page opens with Saturn and his stars on the right. Then come a pastel band with Aurora, three picture-and-text pairs, and a seal that turns as you scroll.
  - The projects page sets one project per row. Each god sits in a plate with a lilac double rule.
  - The 404 page has the landing page's layout, with Iris in place of Saturn.
  - The second pair on the landing page (Vulcan) has placeholder text in a dashed box. Its text is still to come.
- `art/brand/favicon.png` and `favicon-512.png`: the "bf" favicon, in paper on a Tyrian tile, with no circle. `art/brand/share-felicity.png`: the share image, with Felicity.
- `manual-landing.html` and `manual-projects.html`: the landing and projects pages in the "Manual" look, kept as the fallback. Each page is set as a man page on fanfold listing paper. `manual.css` holds the styles for both.
- `manual-404.html`: the 404 page in the same look. It says "No manual entry for this page" and links to the projects page and the landing page.
- `blueprint-landing.html` and `blueprint-projects.html`: the "Blueprint" look, kept for reference but not picked. Each page is a drawing sheet, a cyanotype in dark and a whiteprint in light. It lost because it drops Tyrian purple and comes close to the common blue look of developer sites.
- `brand.html`: earlier favicon and share image ideas, in the earlier test colours.

Open them through a local web server, because CSS masks don't load from `file://`. For example, run `python3 -m http.server` in this folder.

The pages follow the system colour scheme. Add `?scheme=dark` or `?scheme=light` to force one. Reload a page to see its load motion again. Motion plays only when the system allows it. The Plate pages host their fonts in `fonts/` (from Fontsource, under the SIL Open Font License), so they contact no other domain. The Manual and Blueprint pages still load their fonts from Google Fonts.
