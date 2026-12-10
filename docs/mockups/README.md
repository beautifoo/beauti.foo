# Mockups

Throwaway mockups from the design rounds of 2026-12-08 and 2026-12-09. They are the visual reference for the build, not part of the site.

- `manual-landing.html` and `manual-projects.html`: the landing and projects pages in the "Manual" look, kept as the fallback. Each page is set as a man page on fanfold listing paper. `manual.css` holds the styles for both.
- `manual-404.html`: the 404 page in the same look. It says "No manual entry for this page" and links to the projects page and the landing page.
- `blueprint-landing.html` and `blueprint-projects.html`: the "Blueprint" look, kept for reference but not picked. Each page is a drawing sheet, a cyanotype in dark and a whiteprint in light. It lost because it drops Tyrian purple and comes close to the common blue look of developer sites.
- `brand.html`: the favicon and share image ideas. The picked favicon is the "bf" monogram. The share images here are in the earlier test colours, not in Tyrian purple.

Open them through a local web server, because CSS masks don't load from `file://`. For example, run `python3 -m http.server` in this folder.

The pages follow the system colour scheme. Add `?scheme=dark` or `?scheme=light` to force one. Reload a page to see its load motion again. It plays only when the system allows motion. The pages load their fonts from Google Fonts. The real site hosts its fonts itself.
