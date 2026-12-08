# Mockups

Throwaway mockups from the design rounds of 2026-12-08 and 2026-12-09. They are the visual reference for the build, not part of the site.

- `landing.html`: the landing page, layout L4 "Paper", with the dithered woodcuts.
- `projects.html`: the projects page, mockup C "Plate".
- `brand.html`: the favicon and share image ideas. The picked favicon is the "bf" monogram. The share images here are in the earlier test colours, not in Tyrian purple.

Open them through a local web server, because CSS masks don't load from `file://`. For example, run `python3 -m http.server` in this folder.

The landing and projects pages open in Tyrian purple. Add `?scheme=dark` or `?scheme=light` to force a colour scheme, or `?accent=lapis` (landing page) to compare another accent. They load their fonts from Google Fonts. The real site hosts its fonts itself.
