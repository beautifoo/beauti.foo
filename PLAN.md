# beauti.foo plan

## Context

I own beauti.foo and want a website for the beautifoo GitHub org. Cloudflare runs the domain's DNS. The domain has no A, AAAA or MX records, and it serves nothing today. Research on 2026-12-08 covered the six public org repos, Cloudflare's current docs, two reference sites, SSG options and public-domain art.

The site has a real dependency: angerona's `Cargo.toml` sets `homepage = "https://beauti.foo/projects/angerona"`. Its Homebrew formula will use that link, and its release waits until the link loads.

## Decisions

- **Goal:** a visitor finds and installs a project. One page of project cards, plus `/projects/<name>`. No about section, no blog.
- **Repo:** `beautifoo/beauti.foo`, a plain name with no codename.
- **Build:** a static site generator (SSG).
- **Look:** in the spirit of nousresearch.com and hermesagent.com, with a nod to Roman gods. Each project gets a god, plus carved-style type. angerona gets Angerona herself, and skills gets Genius.
  - The gods are decoration. The copy doesn't say that the projects are named after them.
- **Wordmark:** "beauti" in italics and "foo" in monospace.
- **Mockups:** two or three look directions, served locally and compared in a browser.

## Defaults (open to change)

- **SSG: Astro 7** (7.4.x), built with plain `astro build` and no Cloudflare adapter. Cloudflare's Astro guide says a static site doesn't need one.
  - Eleventy was the lighter runner-up, but it needs hand-wired TypeScript, an image plugin and manual font setup.
  - Bun is the package manager, as in pomodoro and skills. Node 26.5 and Bun 1.3.14 meet Astro's `node >=22.23.4`.
- **Hosting:** an assets-only Cloudflare Worker named `beauti-foo` (no script), deployed by Workers Builds on each push to `main`, on the Free plan.
  - The apex is a Custom Domain.
  - `www` gets a proxied AAAA `100::` record and a Redirect Rule `http*://www.*` → `https://${2}` (301).
- **`/projects/<name>`:** one `_redirects` rule, `/projects/:name https://github.com/beautifoo/:name 302`.
- **Card ids:** the repo name is the id, so one value gives the URL, the redirect and the art file. The ids: `angerona`, `jsonresume-theme-quill`, `marp-theme-aurora`, `pomodoro`, `skills`.
- **Cards don't over-claim.** No versions, no badges. A card with no `install` shows "Not released yet" (angerona). homebrew-tap gets no card.
- **Footer:** the LICENSE copyright line plus the woodcut credit. No analytics in v1.
- **License:** MIT for the code only. The README says so.
- **No tests.** There's no logic beyond a sort and one condition. The schema is checked at build, and one redirect rule can't drift.

## Cost

$0 on Cloudflare's Free plan. The yearly domain renewal is the only bill.

- Requests to static assets are free and unlimited, and asset storage is free. The 100,000 requests/day Free limit applies only to Worker script runs, and this Worker has no script.
- Free limits, all far above what this site needs: 20,000 files per version, 25 MiB per file, 2,000 static and 100 dynamic `_redirects`, 100 `_headers` rules, 10 Redirect Rules per zone.
- Workers Builds on Free: 3,000 build minutes per month, 1 build at a time, 20-minute timeout.
- Cloudflare's terms let it limit sites that serve video or "a disproportionate percentage" of large files, or put "an undue burden" on its network. A few small PNGs are not that.

## Design

**Repo layout**
```
.gitignore LICENSE README.md PLAN.md biome.json bun.lock package.json tsconfig.json wrangler.jsonc
scripts/art.sh
public/_redirects
public/gods/<id>.png            # 5 files, 1-bit ink on transparent
src/content.config.ts           # file() loader + Zod schema: { god, line, install?: string[] }
src/content/projects.json
src/layouts/Layout.astro        # head, font imports, styles.css, footer
src/pages/index.astro           # wordmark + <ol> of cards, sorted by id, numerals via counter(list-item, upper-roman)
src/pages/404.astro
src/styles.css                  # light-dark() tokens, color-scheme: light dark, no JS
```

**Packages and config**
- Dependencies: `astro`, plus `@fontsource-variable/*` for the fonts the spike picks. The fonts are bundled and self-hosted, and the OFL licence ships inside each package.
- Dev dependencies: `@astrojs/check`, `typescript@6` (`@astrojs/check` needs ^5 or ^6), `@biomejs/biome`, `@lrnz09/biome-config` (as in pomodoro), `wrangler`.
- Pin exact versions, and set `packageManager: bun@1.3.14`.
- Scripts: `check` runs `biome check && astro check`; `build` runs `astro build`.
- tsconfig extends `astro/tsconfigs/strictest`.

**Card data** (`projects.json`)

| id | install |
|---|---|
| jsonresume-theme-quill | `npm install jsonresume-theme-quill` |
| pomodoro | `claude plugin install pomodoro --marketplace beautifoo/pomodoro` and `pi install npm:@beautifoo/pi-pomodoro` |
| skills | `claude plugin marketplace add beautifoo/skills` then `claude plugin install genius-skills@genius-skills` |
| marp-theme-aurora | the raw `main` theme URL, with a line saying where it goes |
| angerona | none |

- Write the card copy from the published READMEs, not from local checkouts that are ahead of them.
- No `#` comment lines inside snippets: zsh errors when they're pasted.

**Card markup**
- The project id is the `<h2>` and links to `/projects/<id>`.
- The art and the god's name sit in one `aria-hidden` element, so they read as decoration.

**Art**
- **Source:** woodcuts from Vincenzo Cartari, *Le vere e nove imagini de gli dei delli antichi* (Padua, Tozzi, 1615). Use the Biblioteca Nazionale Centrale di Roma copy, scanned by Google, on Internet Archive as `bub_gb_Hoi_2urekcAC`, under Public Domain Mark 1.0.
- **Plates:**

  | God | Page | Scan leaf |
  |---|---|---|
  | Saturn | 22 | 61 |
  | Aurora | 89 | 132 |
  | Mercury & Minerva | 318 | 367 |
  | Minerva spinning | 327 | 376 |
  | Angerona | 335 | 384 |
  | Genius | 398 | ~449 |

  - The leaf numbers need checking by eye.
  - Use the Getty copy (`levereenoveimagi00cart`, "not in copyright") only for a damaged plate, and credit it separately.
- **`scripts/art.sh`:** one row per god (`id leaf x,y,w,h rotation`). The scan's image server crops and rotates via the URL. Then: `magick - -channel R -separate +channel -threshold 55% -trim +repage -transparent white PNG8:public/gods/<id>.png`.
  - Run it once and commit the outputs. Nothing runs at build time.
  - The Angerona figure is small (about 300 px wide), so show each image at no more than half its pixel width.
- **CSS:** the art is used as a mask, so it takes the text colour and dark mode works for free:
  `@supports (mask-image: none) { .art { background: currentColor; mask: var(--art) center / contain no-repeat } }`
- **Credit** in the footer and the README: "Woodcuts from Vincenzo Cartari, *Le vere e nove imagini de gli dei delli antichi*, Padua: P. P. Tozzi, 1615. Biblioteca Nazionale Centrale di Roma copy, digitized by Google, via Internet Archive (bub_gb_Hoi_2urekcAC), Public Domain Mark 1.0."

**Wordmark**
- Markup: `<h1 class="wordmark"><span>beauti</span><span>foo</span></h1>`. Screen readers still hear "beautifoo".
- "beauti" is set in EB Garamond italic, or whatever serif italic the spike picks. "foo" is set in mono at about 0.86em.

**Reference traits to borrow:** paper and ink with one signal colour, a light display face, a quiet body face, hairline rules, an editorial column, Roman numerals as small labels, and a real dark mode.

**Do not copy:** their wing mark, their artwork or brand names, their `#0000f2`-on-`#f2f2f2` signature, or their exact font pairing. Never use their "Aeonik Fono Pro TRIAL" font.

## Steps

1. **Mockup spike** (throwaway, outside the repo).
   - Run `art.sh` into a throwaway `mock/art/` folder, then write `a.html`, `b.html`, `c.html` and an index page that links them. Each shows the five real cards in light and dark side by side, and must also work at 390 px wide.
   - Serve it over HTTP with `python3 -m http.server 4321 --bind 127.0.0.1` (masks don't load from `file://`), and open it in a browser.
   - The three directions:

     | | A "Lapis" | B "Signal band" | C "Plate" |
     |---|---|---|---|
     | Palette | paper and ink, Pompeian red signal | `#fdfdfd`/`#1a1a1a`, one non-blue signal | warm paper, sepia ink, oxblood |
     | Display font | Cinzel | Forum or Marcellus, light and tightly tracked | Cormorant SC |
     | Art | small, beside the text | in paper colour on a signal band | large, framed, with an italic plate caption |
     | Layout | ~720px column, hairline rules | 2-column grid at 1080px, mono numerals, faint dither | grid of plates |

   - Pick a direction, or mix parts of them. Also pick the Minerva plate (318 or 327) by which one crops cleanly.
2. **Update this plan** with the picks: hex values, fonts and art size.
3. **Build in signed commits.** Each one must pass `bun run check && bun run build`.
   1. `build:` the scaffold: package.json, bun.lock, tsconfig, biome.json, .gitignore, Layout, tokens, fonts, and the wordmark.
   2. `feat:` the project cards: collection, data, markup, CSS, and the footer copyright line.
   3. `feat:` the woodcut art: `scripts/art.sh`, `public/gods/*.png`, the art CSS, and the credits.
   4. `feat:` serving from a Cloudflare Worker: `public/_redirects` and `wrangler.jsonc` (`name: beauti-foo`, `assets.directory: ./dist`, `routes: [{ pattern: "beauti.foo", custom_domain: true }]`, `workers_dev: false`, `preview_urls: false`).
   5. `feat:` the 404 page: `404.astro` and `assets.not_found_handling: "404-page"`.
4. **Publish:** create the public `beautifoo/beauti.foo` repo and push.
5. **Cloudflare and GitHub setup,** in the dashboards:
   - Install the Cloudflare GitHub app on the beautifoo org, limited to this one repo.
   - Create the Worker from the repo with the name exactly `beauti-foo`. Build command: `bun run check && bun run build`. Deploy command: `bunx wrangler deploy`. Turn off builds for other branches.
   - If the deploy can't create the Custom Domain from `routes`, add it in the dashboard.
   - Add the `www` record and the redirect rule.
   - Wait until the edge certificate shows Active.

## Verification

- **Locally**, after a build, run `bunx wrangler dev` (`astro dev` ignores `_redirects` and 404 handling):
  - `/` returns 200.
  - `/projects/angerona` returns 302 to GitHub.
  - `/nope` returns 404 with the 404 page.
- **Live:**
  - `curl -sI https://beauti.foo/` returns 200.
  - `curl -sI https://beauti.foo/projects/angerona` returns 302.
  - `curl -sI https://www.beauti.foo/` returns 301 to the apex.
- **Content:** check every install line against its repo's published README.
- **Accessibility:**
  - Contrast is at least 4.5:1 for every text style in both schemes, including "Not released yet".
  - Links are underlined, with a visible focus outline.
  - No motion, or only inside `prefers-reduced-motion: no-preference`.
  - One axe run in both schemes.

## Risks

- `.foo` is HTTPS-only for every domain. Don't turn on Cloudflare's HSTS setting, which isn't needed, and launch only once the certificate is Active.
- `/projects/<anything>` redirects to GitHub, so unknown names land on GitHub's 404. When a project gets its own page, replace the single rule with one line per project.
- The scan is a Google Books scan. Google asks for non-commercial use and for the attribution to stay. This site is non-commercial, and the credit keeps "digitized by Google".
- Biome only partly supports `.astro` files. If it flags imports that are only used in templates, add Biome's documented `*.astro` override.
- Not confirmed: the Fontsource variable family names, and whether the `file()` loader keeps JSON order. Sorting by id covers the order either way.
- Not confirmed: whether a `_redirects` match counts as a Worker request. If it does, it comes out of the 100,000/day allowance.
- angerona's card needs a `brew install` line once its formula ships.

## Not in v1

A favicon, an Open Graph image, `_headers` caching, analytics, GitHub Actions, a copy button.
