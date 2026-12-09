# Mockups

Throwaway mockups from the design rounds of 2026-12-08 and 2026-12-09. They are the visual reference for the build, not part of the site.

- `landing.html` and `projects.html`: the landing and projects pages in the "Manual" look. Each page is set as a man page on fanfold listing paper. `manual.css` holds the styles for both.
- `404.html`: the 404 page in the same look. It says "No manual entry for this page" and links to the projects page and the landing page.
- `brand.html`: the favicon and share image ideas. The picked favicon is the "bf" monogram. The share images here are in the earlier test colours, not in Tyrian purple.

Open them through a local web server, because CSS masks don't load from `file://`. For example, run `python3 -m http.server` in this folder.

The pages follow the system colour scheme. Add `?scheme=dark` or `?scheme=light` to force one. Reload a page to see its load motion again. It plays only when the system allows motion. The pages load their fonts from Google Fonts. The real site hosts its fonts itself.
