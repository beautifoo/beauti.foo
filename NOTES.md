# Notes on PLAN.md

Review of PLAN.md on 2026-12-09. Based on PLAN.md only: the mockups were not reopened, and the external facts (Cloudflare limits, Bun versions, Fontsource packages) were not checked again.

## Build and setup

The plan's biggest weakness is that it sets up a lot of build machinery for three static pages, and angerona's release has to wait for all of it.

1. **Two unsupported tools stacked together.** The plan uses Eleventy 4, which is still an alpha. It runs it on Bun, which Eleventy doesn't officially support. And the version of Bun on Cloudflare's build servers hasn't been tested. The first deploy is the test, and angerona's Homebrew release waits on that deploy. The mockups are already finished HTML. Plain HTML, or Eleventy 3 on Node, would remove most of the Risks section.
2. **The plan contradicts itself about Node.** Build says "There is no fallback to Node for now". Risks says "dropping `--bun` runs the same build on Node". One of them is wrong.
3. **React is heavy for this.** The pages ship no JavaScript, yet the plan brings in React only to render HTML. That also needs a transform to add the doctype, a workaround for the compile hook, and an open question about the `tsx` loader. Eleventy's own template languages would avoid all three.
4. **The work isn't ordered by what blocks angerona.** angerona needs only `/projects/angerona` to load. In the plan, that redirect comes in step 3.5, after the landing page. If the projects page and `_redirects` shipped first, angerona could be released sooner.
5. **The Worker exists only to keep the security.txt `Expires` date fresh.** That code also runs on every 404 and costs from the daily free quota. A static file with a scheduled rebuild could be an alternative, but GitHub Actions is out of v1 and Workers Builds only builds on push. So the Worker may still be the simplest way. Keep it, but know that it's the only reason the site has code that runs.
6. **The dither fix for phones isn't settled.** If the dots blur or show stripes at 390 px, the fix needs extra image sizes and `image-set()`. That's real work, and no step covers it.
7. **Small gaps:**
   - Mistyped `/projects/<name>` links land at the top of the page with no message.
   - The Google scan asks for non-commercial use, and the site has a Liberapay sponsor link. Asking for donations probably doesn't make the site commercial, but check that before launch.

Top pick: item 1, because it causes most of items 2 and 3 and the release blocker.

## Design and UX

1. **People arriving from a project link get no sign of which card they came for.** angerona's Homebrew link jumps to `#angerona` on a long page. The plan doesn't style the target card (for example with `:target`). Visitors who land mid-page have to find the card themselves. A mistyped name lands at the top with no message.
2. **The two pages look like two different sites.** The landing page uses Bricolage Grotesque, dithered woodcuts and a full-width Tyrian band. The projects page uses IM Fell, 1-bit plates and paper. Only the wordmark and the accent colour connect them. That may be on purpose, but it's the first thing a visitor feels when they click "See the projects".
3. **The landing page doesn't say what the projects are.** It has the about note and a link, but no project names. Visitors have to click through to learn what the org makes.
4. **Install lines are hard to copy.** There's no copy button in v1, and lines wrap across several spans. The skills block has two commands, so it's easy to select only part of it. Most visitors come to copy one command, and this is that moment.
5. **IM Fell is hard to read at small sizes.** It ships only weight 400 (normal and italic), so there's no bold for emphasis or for the hierarchy inside a card. Descriptions in IM Fell on textured paper may feel dim.
6. **The woodcuts raise questions the page never answers.** Each card has a god and an Italian caption. Both are `aria-hidden`, so screen-reader users get nothing. Sighted visitors see a god next to each project but no explanation. The plan says no copy may link the god to the project, so the art looks meaningful but isn't explained.
7. **Fonts and art add weight on the first visit.** That's four or five web fonts plus the large mask PNGs. On a slow phone, text appears in a fallback font first, and the woodcuts appear late. The plan doesn't mention preloading or `font-display`.
8. **The 404 page has no content yet.** The plan only says it exists. At minimum it needs the wordmark and links to `/` and `/projects/`.

Items 1 and 4 cost little to fix and help most visitors. Items 2 and 3 are taste calls.
