# beauti.foo plan

## Context

I own beauti.foo and want a website for the beautifoo GitHub org. Cloudflare runs the domain's DNS. The domain serves nothing yet. It sends and receives no mail: it has SPF `-all`, DMARC `p=reject`, an empty wildcard DKIM key and a null MX. Research on 2026-12-08 covered the six public org repos, Cloudflare's current docs, two reference sites, five site generators and public-domain art.

The site has a real dependency: angerona's `Cargo.toml` sets `homepage = "https://beauti.foo/projects/angerona"`. Its Homebrew formula will use that link, and its release waits until the link loads.

## Decisions

**Pages**
- **Landing page (`/`):** the wordmark, then man page sections. Name holds the one line. Synopsis holds the link to the projects page. Description holds the about note. Projects lists each project's name and one-line summary, and each name links to its card. See also holds the profile links, Support the sponsor link, and Bugs the contact line. A dithered woodcut prints faintly under the text.
- **Projects page (`/projects/`):** a Name line, a Synopsis line that links to each card, then one card per project with its description, its install lines and its plate.
- **`/projects/<name>`** redirects (302) to that project's card on the projects page.
- **404 page:** a man page that says "No manual entry for this page", with links to the projects page and to `/`.
- **Footer on every page:** Copyright, Legal notice (my name and the GitHub org) and Colophon (the woodcut credit and the woodcut note) sections, then `(END)` and the man page footer line.
- **Page titles:** each page has its own `<title>`: `beautifoo` on the landing page, `Projects – beautifoo` and `Page not found – beautifoo`.

**Look**
- **"Manual", on every page.** Each page is set as a man page on fanfold listing paper. Reference: `docs/mockups/manual-landing.html`, `manual-projects.html`, `manual-404.html` and `manual.css`.
  - A running head (`BEAUTIFOO(7)`, `PROJECTS(7)` on the projects page) and a footer line frame each page. Section names hang in their own column.
  - The paper has bands three lines tall in a Tyrian tint, and tractor-feed holes and a perforation at both edges. A dashed fold separates the cards.
  - Dark is the pager, on Tyrian ink. Light is the printout, on paper.
  - Picked over "Blueprint" (`docs/mockups/blueprint-*.html`), which drops Tyrian and comes close to the common blue look of developer sites. It replaces the earlier "Paper" landing page and "Plate" projects page. Those read as a template, didn't look like developer tools, leaned light, and looked like two different sites.
  - It answers the design review in NOTES.md. The build review waits for its own round.
- **Type:** Courier Prime for the text, with bold for project names. IM Fell English SC for section names. IM Fell English italic for "See the projects" and the Italian captions. No other faces.
- **Accent: Tyrian purple, for the whole site.** Light `#6f2563`. Dark `#fabfec`. Full family under Build.
  - Picked over ultramarine (lapis) with a scorecard: both read equally well and keep their hue in dark mode, Tyrian is slightly better for colour-blind readers, and it sits more than twice as far (CIEDE2000 19 against 8) from the stock indigo and purple that many developer sites use.
- **Woodcuts on the landing page are dithered:** a 1 px Bayer pattern, the variant closest to the original engraving. The page crops the woodcut and never scales it, so each dot stays one CSS pixel on every screen. The projects page keeps the 1-bit woodcuts, unframed.
- **Install lines** start with a `$` prompt. It comes from `::before` with empty alt text, so it is never copied or read out. Each command has `user-select: all`, so one click selects exactly one command.
- **Arriving at a card:** the `:target` card shows its project name in reverse video, like a search hit in `less`.
- **Motion:** CSS only, and only inside `prefers-reduced-motion: no-preference`. On load, the wordmark types itself (`steps(9)`) and a block cursor blinks twice. The sections print line by line (`clip-path` with `steps()`). All text is in place within 1 s. The landing woodcut prints like a line printer. The `:target` card prints once on arrival. Nothing else moves.
- **Favicon:** the "bf" monogram, with "b" in IM Fell English italic and "f" in Courier Prime, in paper on a Tyrian tile. Reference: `docs/mockups/brand.html`.
- **Share image:** 1200x630, the wordmark, the line and the dithered Saturn, on Tyrian.
- **Each project gets a god,** shown with a woodcut from Cartari's 1615 book. The gods are decoration. No copy says or implies that a project is named after its god.
- **Wordmark:** "beauti" in IM Fell English italic and "foo" in Courier Prime at about 0.86em. The same on every page. On the projects page and the 404 page, it links to `/`. Visitors from a project link (angerona's Homebrew homepage) land on the projects page and need a way to the rest of the site.

**Content**
- **About note:** two or three sentences in my voice. Draft: "I build these for my own work and share them. Two are themes for writing (résumés and slides), two help when you work with coding agents, and one keeps your name out of what you push with git." The Bugs section says: "Bug reports and ideas are welcome on GitHub."
- **Project summaries** on the landing page: one line each, from the published READMEs. angerona's line ends with "Not released yet".
- **Woodcut note** in the Colophon: "Each project gets a woodcut of a god from this book. They're decoration: the projects aren't named after them."
- **Contact:** GitHub only (the org and each repo's issues). There is no email, because the domain takes no mail.
- **Profiles:** X, Mastodon (with `rel="me"`), Bluesky and GitHub. The Bluesky link goes to a new org account whose handle is `@beauti.foo`.
- **Sponsor link:** Liberapay, once the account exists.
- **News and its feed are not in v1.** When they come: hand-written news items in the repo, the newest five on the landing page, all of them in an Atom feed.

**Fixed files**
- `robots.txt` allows all crawlers, search and AI alike.
- `/.well-known/security.txt` points to the org's SECURITY.md. The site's Worker writes it on each request, with `Expires` about 11 months ahead, so it stays valid even when nobody pushes for a year.
- No `mta-sts.txt`: the domain has no mail servers to protect.

**Security reports**
- A new public `beautifoo/.github` repo with one SECURITY.md. GitHub shows it on every repo in the org.
- GitHub private vulnerability reporting on for all six repos.

## Defaults (open to change)

- **Card ids** are the repo names: `angerona`, `jsonresume-theme-quill`, `marp-theme-aurora`, `pomodoro`, `skills`. One value gives the anchor, the redirect and the art file.
- **Cards don't over-claim.** No versions, no badges. A project with no install line shows "Not released yet" (angerona). homebrew-tap gets no card.
- **quill's god** is Mercury & Minerva (p. 318).
- **No analytics, no tests.** The data is checked at build, and tsc checks the code.

## Cost

$0 on Cloudflare's Free plan. The yearly domain renewal is the only bill.

- Requests to static assets are free and unlimited, and asset storage is free. The Free plan's 100,000 requests/day limit applies only to Worker script runs. This Worker's script runs only for security.txt and for paths with no file (404s).
- Free limits, all far above what this site needs: 20,000 files per version, 25 MiB per file, 2,000 static and 100 dynamic `_redirects`, 100 `_headers` rules, 10 Redirect Rules and 1 rate-limiting rule per zone.
- Workers Builds on Free: 3,000 build minutes per month, 1 build at a time, 20-minute timeout.
- Cloudflare's terms let it limit sites that serve video or "a disproportionate percentage" of large files, or put "an undue burden" on its network. A few small PNGs are not that.

## Build

**Generator:** Eleventy 4, published as `@awesome.me/buildawesome`, pinned to `4.0.0-alpha.12`. It runs on Bun (`--bun`), and Bun is also the package manager.
- Eleventy doesn't officially support Bun. Test builds with Bun 1.3.14 worked. Workers Builds has Bun 1.4.4, which is untested; the first deploy is the test. There is no fallback to Node for now.
- v4 finds `buildawesome.config.ts` and ships its own types.

**Templates:** `.11ty.tsx`, rendered to static HTML with React's `renderToStaticMarkup`, as in Eleventy's TypeScript docs (https://www.11ty.dev/docs/languages/typescript/). No JavaScript reaches the browser.
- React's renderer emits no doctype, so a transform adds `<!doctype html>` to each HTML page.
- The docs' compile hook uses `function` for `this`. Write it as an arrow function that imports the template module itself.
- Check at scaffold whether the `tsx` loader is needed: under Bun, the test build loaded `.tsx` without it.

**Project data:** `src/_data/projects.ts`, checked with Valibot at build. A bad entry stops the build. The schema's `InferOutput` type is the type the templates use.
- Eleventy needs `addDataExtension("ts", …)` to read `.ts` data. With Eleventy 3, the dev server kept showing old data after an edit when it ran on Bun. Check this on v4.

**Repo layout**
```
.gitignore LICENSE README.md PLAN.md GLOSSARY.md
biome.json bun.lock package.json tsconfig.json wrangler.jsonc buildawesome.config.ts
scripts/art.sh
public/_redirects public/robots.txt
public/art/<id>.png public/art/<id>-plate.png public/art/bg-<god>.png
src/lib/project.ts              # Valibot schema and its InferOutput type
src/_data/projects.ts           # the five projects, parsed with the schema
src/_components/*.tsx           # Layout, Wordmark, Plate, Footer
src/index.11ty.tsx              # landing page
src/projects.11ty.tsx           # projects page, /projects/
src/404.11ty.tsx                # /404.html
src/worker.ts                   # writes /.well-known/security.txt, hands everything else to the assets
src/styles/*.css                # light-dark() tokens, color-scheme: light dark
```

**Packages:** pin exact versions, and set `packageManager: bun@1.3.14`.
- `@awesome.me/buildawesome`, `react`, `react-dom`, `valibot`.
- Fonts from Fontsource: `@fontsource/im-fell-english`, `@fontsource/im-fell-english-sc`, `@fontsource/courier-prime`. None of them is variable. IM Fell English ships Latin 400 only, normal and italic. Courier Prime needs 400, 700 and 400 italic. Copy the woff2 files with `addPassthroughCopy` and write our own `@font-face` rules with `font-display: swap`. Preload Courier Prime 400 and IM Fell English italic, which the first screen needs.
- Dev: `typescript`, `@types/react`, `@types/react-dom`, `@biomejs/biome`, `@lrnz09/biome-config` (as in pomodoro), `wrangler`. The Worker's types come from `wrangler types`.
- Scripts: `check` runs `biome check` and `tsc --noEmit`. `build` and `dev` run Build Awesome on Bun. Biome covers all TS, TSX and JSON files.

**Card data** (the five projects)

| id | install |
|---|---|
| angerona | none: "Not released yet" |
| jsonresume-theme-quill | `npm install jsonresume-theme-quill` |
| marp-theme-aurora | a line saying where it goes, then the raw `main` theme URL |
| pomodoro | Claude Code: `claude plugin install pomodoro --marketplace beautifoo/pomodoro`. Pi: `pi install npm:@beautifoo/pi-pomodoro` |
| skills | `claude plugin marketplace add beautifoo/skills` then `claude plugin install genius-skills@genius-skills` |

- Write the card copy from the published READMEs, not from local checkouts that are ahead of them.
- No `#` comment lines inside install blocks: zsh errors when they're pasted.
- Install lines wrap only at spaces and after a `/` (not inside `//`). No word breaks. Reference: `docs/mockups/manual-projects.html`.
  - Each command is one `<code>` with `display: block` and a 2ch hanging indent.
  - Each word is a `white-space: nowrap` span, because browsers also break after `-`. A `<wbr>` follows each `/`. The copied text stays the exact command.
  - The box scrolls sideways only when one word is wider than the box. For that case, the box gets `tabindex="0"` so keyboard users can scroll it. The card's text column gets `min-width: 0`, or the long word widens the grid and the page.
  - Sideways scrolling alone was rejected: at 1280 px, the three-column grid cut four of the five lines mid-word, with no scroll cue on a Mac.
- Commands that run in sequence go in one install block, one per line (skills). Alternatives get one block each, with a label (pomodoro). Two separate blocks look like a choice.

**Art**
- **Source:** Vincenzo Cartari, *Le vere e nove imagini de gli dei delli antichi* (Padua, Tozzi, 1615). The Biblioteca Nazionale Centrale di Roma copy, scanned by Google, on Internet Archive as `bub_gb_Hoi_2urekcAC`, under Public Domain Mark 1.0.
- **`scripts/art.sh`** downloads each full leaf from the Internet Archive image server (`https://iiif.archive.org/image/iiif/3/bub_gb_Hoi_2urekcAC%2fbub_gb_Hoi_2urekcAC_jp2.zip%2fbub_gb_Hoi_2urekcAC_jp2%2fbub_gb_Hoi_2urekcAC_<leaf>.jp2/full/max/0/default.jpg`), then crops locally. Run it once and commit the PNGs. Nothing runs at build time.
  - Card masks, 1-bit: `magick <leaf> -rotate <r> -crop <geo> +repage [white-out boxes] -channel R -separate +channel -threshold 55% -trim +repage -transparent white PNG8:<out>`.
  - Background masks, smooth 8-bit alpha: `… -channel R -separate +channel -level 35%,82% -negate -alpha copy -fill black -colorize 100`.
- **Plates and crops** (full-size leaf pixels, after rotation; checked by eye):

  | God | Project | Page | Leaf | Rotate | Card crop | Whole plate |
  |---|---|---|---|---|---|---|
  | Angerona | angerona | 335 | 0384 | 90 | 375x911+1181+389, white out 0,216-48,911 and 295,0-375,346 | 1300x945+790+392 |
  | Mercury & Minerva | jsonresume-theme-quill | 318 | 0367 | 0 | 900x1260+450+440 | same |
  | Aurora | marp-theme-aurora | 89 | 0132 | 0 | 956x1355+392+396 | same |
  | Saturn | pomodoro | 28 | 0067 | 0 | 883x1221+409+499 | 980x1353+412+372 |
  | Genius | skills | 398 | 0449 | 90 | 508x833+1145+556, white out 0,0-60,60 and 380,0-508,45 and 430,560-508,833 | 1300x940+748+440 |

  - Saturn is on p. 28 (Saturn of Time and of the Year, walking under the stars with the snake ring). p. 22 is text, and p. 24 shows him eating his children.
  - Aurora looks upside down, but that's how the book prints it: Pegasus dives head first.
- **CSS:** the art is a mask, so it takes the text colour and dark mode works by itself: `.art { display: none } @supports (mask-image: none) { .art { display: block; background: currentColor; mask: var(--art) center / contain no-repeat } }`. Show a 1-bit mask at no more than half its pixel width. Background masks may go up to about 1.5x.
- **The art is decoration:** the image and the god's name sit together in one `aria-hidden="true"` element.
- **Credit** in the footer and the README: "Woodcuts from Vincenzo Cartari, *Le vere e nove imagini de gli dei delli antichi*, Padua: P. P. Tozzi, 1615. Biblioteca Nazionale Centrale di Roma copy, digitized by Google, via Internet Archive (bub_gb_Hoi_2urekcAC), Public Domain Mark 1.0."

**Dithered woodcuts (landing page):** made at their display width, so each dot is one CSS pixel. Show them with `mask-size` in px at exactly that width.
- `magick <leaf> -crop <whole plate> +repage -channel R -separate +channel -resize <display width>x -level 35%,82% -ordered-dither o8x8,4 -negate -alpha copy -fill black -colorize 100`
- Aurora at 800 px wide, for the landing page. Saturn at 736 px, for the share image. The page crops Aurora to the screen and never scales it, so the browser never blends neighbouring dots.
- Chosen by measuring each variant, lightly blurred, against the smooth woodcut: four tones and no extra softening came closest.

**Tokens** (from `docs/mockups/manual.css`). Audited on 2026-12-09 with culori and apca-w3. Every text pair passes WCAG 4.5:1, and every reading pair reaches APCA Lc 75 for text or Lc 60 for headings, including text on the bands, the woodcut and the install box. The dark grounds share the accent's hue (OKLCH h 332).

| Token | Light | Dark |
|---|---|---|
| ground (the paper) | `#efeee8` | `#291526` |
| bar (the bands) | `#e8e1e6` | `#30192d` |
| ink (all text) | `#25212b` | `#eee7dc` |
| accent (section names, god names, "See the projects", "Not released yet", hover, focus) | `#6f2563` | `#fabfec` |
| dim (decoration only: the `$` prompt, synopsis brackets; too faint for text by APCA) | `#5c4f45` | `#c8bbaf` |
| print (dithered woodcut under the text) | `#dccbd7` | `#42273e` |
| plate (1-bit woodcuts) | `#2e2733` | `#ddd2cc` |
| slip (install block) | `#e2dce0` | `#3b2037` |
| hole (tractor-feed holes) | `#cdc8c0` | `#160914` |
| edge (perforation, folds) | `#cfc6cc` | `#4c2f48` |
| tile (favicon and share image, fixed files) | `#6f2563` | `#6f2563` |

**Do not copy** from the reference sites: their wing mark, artwork or brand names, their `#0000f2` on `#f2f2f2`, their `#1 Verb` numbering or `// comment` captions, or the "Aeonik Fono" font.

## Hosting

- A Cloudflare Worker named `beauti-foo` that serves the built files, deployed by Workers Builds on each push to `main`.
- Its only code is `src/worker.ts`. Requests that match a file never reach it. It answers `/.well-known/security.txt` (Contact: the org's SECURITY.md, `Expires` about 11 months from now) and passes every other request to `env.ASSETS.fetch()`, which serves the 404 page.
- `wrangler.jsonc`: `name: beauti-foo`, `main: src/worker.ts`, `assets.directory: ./_site`, `assets.binding: "ASSETS"`, `assets.not_found_handling: "404-page"`, `routes: [{ pattern: "beauti.foo", custom_domain: true }]`, `workers_dev: false`, `preview_urls: false`. Committing it means Workers Builds never runs its automatic configuration.
- Build command: `bun run check && bun run build`. Deploy command: `bunx wrangler deploy`.
- `public/_redirects`: `/projects/:name /projects/#:name 302`.
- `www` gets a proxied AAAA `100::` record and a Redirect Rule `http*://www.*` to `https://${2}` (301).
- One rate-limiting rule: block an IP that sends more than about 50 requests in 10 seconds.
- Bluesky: a TXT record `_atproto` with the org account's `did=…` value.

## Steps

1. **Mockup rounds (done 2026-12-09).** The "Manual" look, Tyrian purple, the 1 px Bayer dither, the "bf" favicon. The picked mockups are in `docs/mockups/` as a reference for the build.
2. **This plan holds the picks (done).** The favicon SVG must use outlined glyphs, because a favicon can't load web fonts.
3. **Build in signed commits.** Each one passes `bun run check && bun run build`.
   1. `build:` the scaffold: package.json, bun.lock, tsconfig, biome.json, .gitignore, the Build Awesome config with TSX rendering, Layout, Wordmark, tokens and fonts.
   2. `feat:` the projects page: schema, data, Plate, CSS, footer.
   3. `feat:` the woodcuts: `scripts/art.sh`, `public/art/*.png`, the art CSS and the credit.
   4. `feat:` the landing page.
   5. `feat:` the 404 page, robots.txt and `_redirects`.
   6. `feat:` serving from a Cloudflare Worker: `wrangler.jsonc`, and `src/worker.ts` for security.txt.
4. **Outside this repo,** each with my go first: the `beautifoo/.github` repo with SECURITY.md, and private vulnerability reporting on for the six repos.
5. **Publish,** with my go: create the public `beautifoo/beauti.foo` repo and push.
6. **My steps in Cloudflare and elsewhere:**
   - Install the Cloudflare GitHub app on the beautifoo org, limited to this repo.
   - Create the Worker from the repo with the name exactly `beauti-foo`, with the build and deploy commands above. Turn off builds for other branches.
   - If the deploy can't create the Custom Domain from `routes`, add it in the dashboard.
   - Add the `www` record and Redirect Rule, and the rate-limiting rule.
   - Wait until the edge certificate shows Active.
   - Create the Liberapay account and the Bluesky org account, add the `_atproto` record, and send the X, Mastodon and GitHub handles.

## Verification

- **Build:** `bun run check && bun run build` passes. One broken entry in `projects.ts` stops the build with an error that names it.
- **Locally,** after a build, run `bunx wrangler dev` (the Eleventy dev server ignores `_redirects`):
  - `/` and `/projects/` return 200.
  - `/projects/angerona` returns 302 to `/projects/#angerona`.
  - `/nope` returns 404 with the 404 page.
  - `/.well-known/security.txt` returns 200 as `text/plain`, with an `Expires` about 11 months ahead.
  - `/robots.txt` returns 200.
  - `_site` has no `<script>` tags, and every page starts with `<!doctype html>`.
- **Live:**
  - `curl -sI https://beauti.foo/` returns 200.
  - `curl -sI https://beauti.foo/projects/angerona` returns 302.
  - `curl -sI https://www.beauti.foo/` returns 301 to the apex.
- **Content:** check every install line against its repo's published README.
- **Accessibility:**
  - Contrast is at least 4.5:1 for every text style in both schemes, including "Not released yet" and the footer.
  - Links are underlined, with a visible focus outline.
  - No motion, or only inside `prefers-reduced-motion: no-preference`.
  - It works at 390 px wide with no sideways page scroll.
- **Dithered woodcuts on phones:** check them at 390 px and on a real phone. The woodcut must be cropped, not scaled. Look for faint wavy stripes (moiré) on phones whose pixel ratio isn't a whole number.
- **Install lines:** one click on a command selects exactly that command, without the `$`.
  - One axe run in both schemes.

## Risks

- **Alpha generator.** v4 may still break before it's stable. Pin the exact version and read the release notes before each bump. Its riskiest change so far (an async Nunjucks engine) doesn't touch TSX templates.
- **Bun is not officially supported by Eleventy,** and Workers Builds' Bun 1.4.4 is untested. If the first deploy fails there, dropping `--bun` runs the same build on Node.
- **`.ts` data reload in the dev server** may need a cache-busting import, or a restart.
- **`.foo` is HTTPS-only** for every domain. Don't turn on Cloudflare's HSTS setting, which isn't needed, and launch only once the certificate is Active.
- **Unknown `/projects/<name>` values** land at the top of the projects page.
- **The 1 px dither may show moiré on some phones.** The page never scales the woodcut, but a pixel ratio such as 2.625 can still show faint stripes. If it does, make extra dithered copies for those ratios and pick them with `image-set()`.
- **The Worker's code also runs for every 404.** Keep it to the one path check and the pass-through, so it can't break the rest of the site.
- **The scan is a Google Books scan.** Google asks for non-commercial use and for the attribution to stay. This site is non-commercial, and the credit keeps "digitized by Google".
- **angerona's card needs a `brew install` line** once its formula ships.

## Not in v1

News and its Atom feed, analytics, GitHub Actions, a copy button, `_headers` caching, a page per project, a sitemap.
