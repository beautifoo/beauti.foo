# beauti.foo plan

## Context

I own beauti.foo and want a website for the beautifoo GitHub org. Cloudflare runs the domain's DNS. The site went live on 2026-12-25. When the plan started, the domain served nothing and had no mail: SPF `-all`, DMARC `p=reject`, an empty wildcard DKIM key and a null MX. The plan adds one address for the privacy contact, hosted by iCloud+ (see Contact). Research on 2026-12-08 covered the six public org repos, Cloudflare's current docs, two reference sites, five site generators and public-domain art.

The site has a real dependency: angerona's `Cargo.toml` sets `homepage = "https://beauti.foo/projects/angerona"`. Its Homebrew formula uses that link. angerona v0.1.0 shipped on 2026-12-14 (UTC), before the site was live, so the link did not load until 2026-12-25.

## Decisions

**Pages**
- **Top bar on every page:** Projects, GitHub and Support (once Liberapay exists), centred on a lilac double rule across the page, like a god's name on a plate frame. The links are in IM Fell English SC, in the accent colour. There's no mark and no home link. Picked on 2026-12-10 from a rendered comparison.
  - At rest the links have no underline: it would run just under the rule and read as a third line. On hover and focus, a 2 px underline appears 0.3em below the baseline, 7 px clear of the rule. Unlike a colour change or a sparkle, it still shows in Windows high-contrast mode. Picked on 2026-12-11 from a rendered comparison.
- **Landing page (`/`):** a hero, a band, three picture-and-text pairs, then the seal. It doesn't list the projects, because the projects page does.
  - Hero: the wordmark, the one line, "See the projects" and a GitHub link. The dithered Temple of the god of letters (second part, p. XXXVI) fills the right side. Picked on 2026-12-13 from a rendered comparison of woodcuts with a full background. Saturn was there before, but he is nude in front.
    - The wordmark can't wrap. With a large default font on a narrow screen, it shrinks to the text column, so the hero doesn't cut off its text. The 404 page shares this hero.
  - Band: "Made for my own work, shared for yours." on a pastel wash, with the dithered Aurora.
    - On phones Aurora takes the band's lower 13rem, and the line keeps 2rem clear of her. A larger default font pushes her down, so the line never runs onto her dots.
    - The line ends at most 0.5rem into Aurora's fade, where her dots are at most 1/8 strength. Laid out as in the mockup, it ran onto her raised arm, down to 1.3:1 at 1440 px in dark. The build caps its width with container units. From about 1290 to 1950 px it wraps to three lines, where the mockup has two. Its contrast is 10.9:1 or more from 1080 to 2100 px (measured 2026-12-25).
  - Pairs: "Open source" with Concord, "Made with care" with Vulcan, and "Ideas welcome" with Minerva. The pictures alternate sides, starting on the left.
  - Seal: a ring that reads "READ IT * FORK IT * CHANGE IT *", inside an orbit of thin rules, around a coin with the "bf" mark. The back of the coin is the Aurora medallion.
    - The stars are IM Fell DW Pica's italic asterisk, a six-arm star, at 1.5x and lowered to the middle of the letters with `dy="0.45em"`. Every engine supports `dy`; Firefox 162 ignores `baseline-shift` on these stars. The site's own font draws them, so every system shows the same star. ✦ is in none of the fonts. Picked on 2026-12-10 from a rendered comparison.
    - Each phrase and each star sits on its own `textPath`, centred at a measured offset, and each phrase keeps its measured `textLength`. With the whole ring as one stretched line, Safari drew the bottom star on the "R" of READ (seen in Safari on 2026-12-11). Each star also has its own `<text>`. WebKit 26 carries a star's `dy` into the textPaths after it, so in one shared `<text>` FORK IT crossed the inner circle and CHANGE IT sat on the coin (headless WebKit, 2026-12-27). Chromium and Firefox render the two forms the same.
- **Projects page (`/projects/`):** the wordmark and "Every project, and how to install it.", then one project per row, A to Z. Each row has the god's plate and the entry: the name (a link to the repo, except for camena), Description and Install. Plates alternate sides.
- **`/projects/<name>`** redirects (302) to that project's row on the projects page.
- **404 page:** the landing page's hero, with Saturn in place of the temple. It says "Page not found" and "Nothing lives at this address.", and links to the projects page and to `/` ("Go home").
- **Privacy page (`/privacy/`):** plain text in the projects page's layout, with a short summary at the top. Its contents are under Privacy below. No mockup yet.
  - The text column is at most 34em wide, like a project entry: about 57 characters of Courier Prime. At the full page width, one line would hold about 108.
- **Footer on every page:** Profiles and Support columns, then the mark, the copyright line ("Copyright (c) 2026 Lorenzo Pieri."), the Legal notice (my name and the GitHub org), a "Privacy" link and the Colophon (the woodcut credit and the woodcut note). It makes no licence claim, because camena has no licence yet. Each link in the columns shows once its account exists. The Support column shows once Liberapay exists.
  - The mark links to `/` on every page, the landing page too, as in the mockups. Only the wordmark skips the self-link. So the page shell doesn't need the current page (architecture review idea C, dropped 2026-12-17).
- **Page titles:** each page has its own `<title>`: `beautifoo` on the landing page, `Projects – beautifoo`, `Privacy – beautifoo` and `Page not found – beautifoo`.

**Look**
- **"Plate", on every page.** Pastel paper, one Tyrian accent, and gods from Cartari's book. Reference: `docs/mockups/landing.html`, `projects.html`, `404.html` and `plate.css`.
  - Where the plan and the mockups differ, the plan wins. The mockups still carry the bugs that the plan tells the build to avoid.
  - A light vaporwave layer: a pink, lilac and aqua wash, gods that turn to marble, and a soft print offset on the wordmark. No sun, grid, windows or tape effects.
  - Plates: the god on a mist fill, in a frame with a lilac double rule. The god's name sits on the top rule in small caps. A name that doesn't fit, as on a phone with a large default font, takes two lines. Picked on 2026-12-26 over a smaller name on one line. The Italian caption and "Cartari, 1615, p. N" go under the plate.
  - Picked on 2026-12-10 over a desktop look and a collage look, which read as retrowave and messy. "Manual" stays as the fallback (`docs/mockups/manual-*.html`). "Blueprint" (`docs/mockups/blueprint-*.html`) lost earlier, because it drops Tyrian and comes close to the common blue look of developer sites.
- **Type:** Courier Prime for the text, with bold for project names. IM Fell English SC for the top bar, section names, god names, the band line and the seal. IM Fell DW Pica italic for "beauti", the "b" of the mark, "See the projects", the Italian captions and the seal's stars. Of the Google Fonts faces, DW Pica italic comes closest to the book's own italic. No other faces.
- **Accent: Tyrian purple, for the whole site.** Light `#6f2563`. Dark `#fabfec`. Full family under Build.
  - Picked over ultramarine (lapis) with a scorecard: both read equally well and keep their hue in dark mode, Tyrian is slightly better for colour-blind readers, and it sits more than twice as far (CIEDE2000 19 against 8) from the stock indigo and purple that many developer sites use.
- **Dark scheme: night neon.** A deeper blue-black ground (`#090817`), with neon pink and cyan print offsets and neon tints on the hero woodcut. Neon never colours text. The light scheme stays pastel. Picked on 2026-12-10 from a rendered comparison, over the plum dark scheme in the mockups.
- **Woodcuts:** every woodcut is dithered: a 1 px Bayer pattern, the variant closest to the original engraving. Each file is made at the width it shows at, so each dot is one CSS pixel.
  - The heroes, the band and the pairs crop their woodcut and never scale it, also on phones.
  - Plates and the seal's medallion fit frames that change with the window, so they scale below the width they are made for. The four wide plates are exact from about 1196 to 1300 px windows, about 0.99x in wider ones, and scaled below. The three upright plates are exact from about 1013 px up. Scaled dots turn slightly irregular, which doesn't show at a normal distance.
  - Picked on 2026-12-13 from a rendered comparison of every woodcut in both kinds, at 390 to 1440 px. Until then the plates, Iris and the seal's medallion were 1-bit.
- **Install lines** start with a `$` prompt. It comes from `::before` with empty alt text, so it is never copied or read out. Each command has `user-select: all`, so one click selects exactly one command.
- **Hover on a project, or arriving at it (`:target`):** the plate lifts, the god turns to marble, and a sparkle shows on the frame's corner. Keyboard focus inside a row (`:focus-within`) does the same. The mockup's selectors match only `:hover` and `:target`.
- **Motion:** CSS only, and only inside `prefers-reduced-motion: no-preference`. Nothing loops. WCAG 2.2.2 asks for a pause button only for motion that starts by itself and runs over 5 seconds. The load motion ends in under 1 s, and scroll motion stops when scrolling stops, so the page needs no pause button. WCAG doesn't say how to time motion tied to scrolling, so that part is my reading.
  - Hover transitions count as motion too. The mockup's plate lift, sparkle and coin flip sit outside that block, so the build moves them in. With reduced motion, hover still changes the state, at once.
  - On load, the hero rises into place in under 1 s.
  - Tied to scrolling (`animation-timeline: view()`, inside `@supports`): plates and pictures drift up and shimmer into marble, the seal's ring and orbit turn, and the coin turns over halfway to show the Aurora medallion. Hover on the seal also turns the coin.
  - The hero's woodcut (the temple, and Saturn on the 404 page) sinks behind the text over the first 700 px of scroll, at 70% of the scroll's speed (`animation-timeline: scroll(root)`). The lag is a registered `<length>` rounded to whole px, so the dither dots stay crisp. Picked on 2026-12-11 from live variants on a phone.
  - The band's Aurora doesn't move. A slide put her dots between pixels, so they blurred, and opened a hard cut at the band's edge. Dropped on 2026-12-11 after live variants on a phone.
  - Only the plates and pictures drift, never text. The mockup drifts each whole project row from 20% opacity, so its text starts under 4.5:1.
  - Browsers without scroll timelines show the still page. Support: Chrome and Edge 115+, Safari 26+, Firefox 159+.
  - Between pages, a cross-fade: `@view-transition { navigation: auto; }` inside that block. No element gets a `view-transition-name`, so no woodcut gets scaled. Support: Chrome and Edge 126+, Safari 18.2+, Firefox 162+. Other browsers just load the page. Picked on 2026-12-10 from a recorded comparison.
- **Favicon:** "bf" with no circle, with "b" in IM Fell DW Pica italic and "f" in Courier Prime bold, in paper on a square Tyrian tile. The footer uses the same mark. It is soft at 16 px. Reference: `docs/mockups/art/brand/favicon-512.png`.
- **Share image:** 1200x630, the wordmark and the band line on a pastel wash, with Felicity (p. 435) in Tyrian. Saturn is nude, so he isn't on the share image. Reference: `docs/mockups/art/brand/share-felicity.png`.
- **Each project gets a god,** shown with a woodcut from Cartari's 1615 book. The gods are decoration. No copy says or implies that a project is named after its god.
- **Wordmark:** "beauti" in IM Fell DW Pica italic and "foo" in Courier Prime at about 0.86em, with a soft print offset in aqua and pink. The same on every page. On every page except the landing page, it links to `/`, the privacy page included. The top bar has no home link, so the wordmark is the way home. Like the top bar links, the wordmark and the footer's "bf" mark show a 2 px underline 0.3em below the baseline on hover and focus only. Picked on 2026-12-26 from a rendered comparison with no underline. Visitors from a project link (angerona's Homebrew homepage) land on the projects page and need a way to the rest of the site.

**Content**
- **Landing copy,** in my voice:
  - One line: "Small tools for coding, theming and writing."
  - Band: "Made for my own work, shared for yours."
  - "Open source": "Take it apart, learn from it, build on it."
  - "Made with care": "I build each tool for real work, and fix it when it breaks."
  - "Ideas welcome": "Spotted a bug or want something new? Tell me on GitHub."
- **Project descriptions** on the projects page: from the published READMEs. Reference: `docs/mockups/projects.html`.
- **Woodcut note** in the Colophon: "Each project gets a woodcut of a god from this book."
- **Contact:** `privacy@beauti.foo`, hosted by my iCloud+ plan (Custom Email Domain, see Mail under Hosting). New mail shows up with push on my iPhone, and I reply as `privacy@beauti.foo`. It is the privacy page's contact, because data protection law asks for a channel that works without an account. GitHub (the org and each repo's issues) stays the place for bug reports and ideas.
- **Profiles:** X, Mastodon (with `rel="me"`), Bluesky and GitHub. The Bluesky link goes to a new org account whose handle is `@beauti.foo`. Each one shows once its account exists.
- **Support link:** Liberapay, once the account exists. "Support" is its one name, in the top bar and the footer.
- **No placeholder links.** The profile and Support URLs live in one data file, and a link renders only when its URL is set.
- **News and its feed are not in v1.** When they come: hand-written news items in the repo, the newest five on the landing page, all of them in an Atom feed.

**Privacy** (researched on 2026-12-10 against Cloudflare's docs and contracts, the ePrivacy Directive, the GDPR, the Swiss FADP and Telecommunications Act, and the FDPIC and EDPB guidance; the Cloudflare features changed on 2026-12-25, after a second round of research; not legal advice)
- **The site's own code makes no request to another domain.** Fonts, art, the favicon and the share image all come from beauti.foo. No embeds, no analytics code, no CDN. The Cloudflare features below add Cloudflare's own scripts, cookies and reports. Links to GitHub, Mastodon, Bluesky, X and Liberapay load nothing until a visitor clicks them. Measured on the mockups: 0 requests to other domains, on load and after a full scroll. Cloudflare's features can add four other domains: `static.cloudflareinsights.com` (Web Analytics), `ajax.cloudflare.com` (Rocket Loader), `a.nel.cloudflare.com` (Network Error Logging) and `challenges.cloudflare.com` (a security check). The check page loads scripts from beauti.foo and `challenges.cloudflare.com`, which read signals from the browser to tell people from bots. Seen on another site's check page on 2026-12-12, not yet on beauti.foo. Accepted on 2026-12-13: the check page is Cloudflare's own, and Cloudflare already gets every request as the host. The check replaces the site for that visitor, so it adds no third party to the site. The privacy page names the scripts, their purpose and the right to refuse them (Telecommunications Act Art. 45c).
- **Self-hosted fonts:** the Fontsource woff2 files, served from the same origin. Google Fonts sends each visitor's IP address to Google; a German court (LG München I, 3 O 17493/20, 2022) found that unlawful when the fonts can be self-hosted.
- **No banner.** The site's code sets no cookies and stores nothing in the browser. Some Cloudflare features below add scripts or cookies. In Switzerland, the Telecommunications Act Art. 45c asks for information about the purpose and the right to refuse, not for consent (FDPIC cookie guidelines, 3.12). Consent is needed only for sensitive data or high-risk profiling, and none of these features does that. So the privacy page names every cookie and script, its purpose and how to refuse it. The FDPIC reads the duty to inform (FADP Art. 19(1), DPO Art. 13) as a duty to inform actively: a privacy page "somewhere in a remote corner of the website" is not enough (cookie guidelines, 3.3.1). It reads privacy by default (FADP Art. 7(3)) as: keep non-essential cookies to the minimum until visitors can read about them and object "by means of a corresponding button" (3.9). That is the FDPIC's reading, not binding law. The site has no such button, and Rocket Loader, Speed Brain, Network Error Logging, Email Address Obfuscation (on the privacy page) and, outside Europe, Web Analytics can act from the first page load. None of them sets a cookie. Network Error Logging stores a policy in Chromium browsers. Every page links the privacy page in its footer. In the EU, Web Analytics would likely need consent, and it skips EU visitors. Precursor, Bot Fight Mode and script monitoring stay off for the EU's sake (picked 2026-12-25). Network Error Logging stays on (picked 2026-12-25), although a strict EU reading would likely want consent for it. Cloudflare can't limit any of these four features by country, and a banner can't switch them on per visitor. The page claims no EU cookie-law compliance. Cloudflare sets cookies only when one of the features below is on. If a security challenge runs, it sets `cf_clearance`. A challenge can also run when there is no attack: Browser Integrity Check challenges browsers with a missing or unusual user agent. The challenge page can also set `cf_chl_rc_i`, `cf_chl_rc_ni` and `cf_chl_rc_m`, which Cloudflare uses to find problems with the challenge itself. `cf_clearance` is a security cookie. The FDPIC lists cookies that tell people from bots as technically necessary (cookie guidelines, 3.5.2). So a visitor can refuse it only indirectly, by not using the site, and it needs no opt-out of its own. The list is an example, not binding (footnote 31), and I must be able to show that the check is needed for security (FADP Art. 8(1)). In the EU it's less clear: the CNIL and WP29 Opinion 04/2012 exempt security cookies that protect a login, and neither names bot checks. The privacy page names these four cookies and Always Online's `cf_ob_info` and `cf_use_ob`.
- **Cloudflare features on** (picked 2026-12-25). The docs don't say whether several of them act on a Workers static-assets site with no origin server: the live check decides. The privacy page says "can" for each of them. At launch (2026-12-25), Speed Brain, Rocket Loader and Email Address Obfuscation did nothing for visitors: Cloudflare skips them on requests to a Worker, and static assets count. I keep all three on and on the privacy page (picked 2026-12-25), in case Cloudflare changes that.
  - Web Analytics, in the mode "Enable, excluding visitor data in the EU (EEA, GB, CH)". Its beacon loads from `static.cloudflareinsights.com` and sends its data to `/cdn-cgi/rum` on the same domain. It sets no cookies. It keeps unsampled data for 7 days, then a sample of about 10% (more for a site with little traffic), and shows 6 months. Visitors from the EEA, the UK and Switzerland get no beacon, so a check from Switzerland can't see it, and my own visits don't count. If Cloudflare can't inject it into Worker responses, it does nothing. The manual snippet would be a new decision: a script on every page, for every visitor. On Free it is on by default in this mode. Check it under Web Analytics > Manage site for beauti.foo. If there is no beauti.foo entry before the first deploy, check again after it. After a manual "Add a site", pick this mode under Manage site and Update.
  - Speed Brain (on by default on Free): a `Speculation-Rules` header points to `/cdn-cgi/speculation` on the same domain. Chrome then fetches a page as soon as a visitor presses on its link, before the click ends. Speed > Settings > Content Optimization. It doesn't prefetch routes that run a Worker, and static assets count: at launch every prefetch got a 503 with `cf-speculation-refused: prefetch refused: disabled for worker requests`. A prefetch also gets only what is in Cloudflare's cache and never reaches the origin, and Cloudflare doesn't cache HTML by default. So a prefetch can get a 503 and load nothing. Chrome's Preload pages setting turns it off, and so do some content blockers, such as uBlock Origin.
  - Crawler Hints: sends the address of a page that likely changed, without the query string, to IndexNow, which shares it with the search engines that take part. It needs a request with no Worker on it and a cache MISS from an origin, so it likely sends nothing here. Caching > Configuration.
  - Always Online: shares the hostname and the most visited paths with the Internet Archive, whose crawler copies them. It shows an archived copy only when Cloudflare can't reach the origin, which a Worker site may never have. It then sets `cf_ob_info` and `cf_use_ob` for 30 seconds. Caching > Configuration.
  - Rocket Loader: its script can load from beauti.foo or `ajax.cloudflare.com` (its CSP guidance names both). It delays the page's scripts, and the site has none of its own. Cloudflare's Workers docs list it as ignored for requests to a Worker. Speed > Settings > Content Optimization.
  - Email Address Obfuscation (on by default): it replaces each email address with `[email protected]`, a link to `/cdn-cgi/l/email-protection`, and adds a decode script (`email-decode.min.js`, from beauti.foo) that shows the address again. So `privacy@beauti.foo` on the privacy page is hidden from scrapers (picked 2026-12-25, without an `email_off` exemption). Visitors without JavaScript see `[email protected]` instead of the contact. At launch it changed nothing: Cloudflare's Workers docs list it as ignored for requests to a Worker, and the served `/privacy/` had plain `mailto:` links. The privacy page names the script. Its matcher isn't documented, and the projects page shows `genius-skills@genius-skills` in an install line. If the live check finds that line obfuscated, turn the feature off, or wrap the line in `<!--email_off-->` comments. Security > Settings.
  - AI Labyrinth: hidden links that only bots see lead crawlers that ignore the rules into generated pages. Cloudflare uses data about those crawlers for all its customers. Security > Settings.
  - Training crawlers are refused: see Fixed files.
  - Network Error Logging (already On when I looked on 2026-12-25, and kept on): a `NEL` and a `Report-To` header make Chromium browsers keep a policy and send failure reports to `a.nel.cloudflare.com`, plus a sample of successes when `success_fraction` is above 0. The docs don't state Cloudflare's value: on 2026-12-25 some Cloudflare-served sites sent 0.01 and others 0.0. beauti.foo sent 0.0 at launch (2026-12-25), so the privacy page names failure reports only. Chromium sends no reports for a site whose cookies the visitor blocks. A report holds the URL, the referrer, the method, the protocol, the server IP, the status code, the elapsed time and the error type. Cloudflare derives the client's network, country and metro area from the IP and keeps the IP only while it handles the report. Five Cloudflare-served sites sent `max_age` 604800 (7 days) on 2026-12-25. Firefox and Safari don't support it. Under a strict EU reading it likely needs consent, and Cloudflare can't limit it by country: I accept that risk (see Risks). Network > Network Error Logging Monitoring.
  - Keep off, for EU visitors (picked 2026-12-25): each adds something to every visit that EU law may want consent for, and none can be limited by country.
    - Continuous script monitoring: a report-only CSP header, on a sample of responses, makes the browser report the page's scripts and connections to `csp-reporting.cloudflare.com`. Security > Settings.
    - Bot Fight Mode: a detection script from `/cdn-cgi/challenge-platform/` on every page, and the `__cf_bm` and `cf_clearance` cookies. No rule can exempt a path. Security > Settings.
    - Precursor: a script that reads pointer, key timing, focus and visibility signals during the whole visit. Security > Settings, Status Off.
  - Also keep off: Under Attack mode, Zaraz, Turnstile, and Cloudflare's own security.txt (the Worker writes it and renews its `Expires`).
  - Keep on: Browser Integrity Check. DDoS protection is always on.
- **Share site and page insights stays on** (picked 2026-12-25). It is on by default, under Agent Readiness > Overview. Cloudflare shares metadata about the site with search and AI services, such as page addresses without the query string, request counts, counts by country and type of device, and a short hash of page content. It shares no page content, and its list of what it shares has no IP addresses. For each page, it leaves out the counts by country and device when fewer than 50 IP addresses made the requests. The site-wide counts by country have no such limit. Its `Cloudflare-Verifier` fetches pages and ignores wildcard robots.txt rules. The docs name no script or cookie for it. The privacy page names it under recipients.
- **Logs:** Worker logs stay on (`observability` in `wrangler.jsonc`). They cover only requests for security.txt, the one path the Worker answers. They keep each request's IP address and headers for up to 7 days. Cloudflare keeps its own security and network data under its own privacy policy. On Free, the dashboard keeps sampled request records and security events, with IP addresses, for 31 days.
- **Privacy page contents.** I live in Switzerland, so the FADP applies. The GDPR likely doesn't: a site that people in the EU can reach isn't enough (GDPR Recital 23, EDPB Guidelines 3/2018). The page still covers EU visitors as a courtesy, with "if the GDPR applies to you". So the plan names no EU representative. If the GDPR applies, Art. 27 likely asks for one, because processing every request isn't "occasional". In plain language:
  1. A short summary at the top: the site's own code sets no cookies and runs no scripts, Cloudflare hosts the site, Cloudflare sets cookies only during a security check or for an archived copy, Web Analytics measures visitors outside the EEA, the UK and Switzerland without cookies, a few other Cloudflare scripts can run, Chromium browsers can send Cloudflare reports about failed requests, no ads, and a link to the way to refuse.
  2. Who runs the site: my name, Switzerland, and `privacy@beauti.foo`.
  3. What is processed: IP address, date and time, the requested URL, method and status, the user agent and other request headers, and the referrer. No forms or accounts. Outside the EEA, the UK and Switzerland, what Web Analytics collects. What a Network Error Logging report holds. If someone writes to `privacy@beauti.foo`: their address, the message and its headers.
  4. Why: to deliver the pages and to keep the site secure and available (Cloudflare's DDoS protection and security checks). Also to find and fix errors (Worker logs) and to answer mail to `privacy@`. One purpose for each Cloudflare feature. If the GDPR applies, the legal basis is legitimate interest (GDPR Art. 6(1)(f)).
  5. Recipients: Cloudflare, Inc. (USA). It is my processor for hosting, delivery and security, and also a controller for its own security and network data, so link its privacy policy. It also uses the AI Labyrinth crawler data to protect its other customers. Cloudflare also shares page insights with search and AI services: say what they get, say that Cloudflare's list of them has no IP addresses, and link Cloudflare's page about them. IndexNow and its search engines get changed page addresses (Crawler Hints), and the Internet Archive gets the hostname and the most visited paths, and its copies are public (Always Online). Neither gets visitor data. Mail to `privacy@beauti.foo` is hosted by iCloud Mail. Apple's privacy policy says Apple Distribution International Limited (Ireland) controls personal data relating to people in the EEA, the UK and Switzerland. So name it as an independent recipient, not as my processor, and link that policy. iCloud Mail is encrypted in transit and on Apple's servers, but not end to end, even with Advanced Data Protection. Mail from the sender's provider reaches Apple encrypted only if that provider uses TLS.
  6. Transfers: the USA, the EEA and other countries in Cloudflare's network. Safeguards: the EU-US Data Privacy Framework (Decision (EU) 2023/1795), the Swiss-US Data Privacy Framework (Data Protection Ordinance, Annex 1), and the standard contractual clauses in Cloudflare's DPA as a fallback. Apple says it generally stores personal data with Apple Inc. in the USA, and that Apple companies and service providers around the world may receive or access it. Its policy says standard contractual clauses govern transfers from the EEA, the UK and Switzerland.
  7. Retention, with real periods. Worker logs: up to 7 days. The dashboard's sampled request records and security events: 31 days. Web Analytics: all data for 7 days, then about 10%, shown for 6 months. Cookies and the Network Error Logging policy: under Cookies and scripts. Mail: I delete it and my replies once I handle the request, at the latest 90 days after it arrives. Then I empty the Trash, because iCloud keeps deleted mail there for 30 days. Cloudflare's and Apple's own data: as their policies say.
  8. Rights: access, correction, erasure and restriction, and how to use them. The right to object in its own sentence. A link to the way to refuse Cloudflare's cookies and scripts. No portability: under both laws it covers only data processed with consent or for a contract, and nothing here is.
  9. Complaints: the FDPIC for Switzerland, and the visitor's own data protection authority for the EU (link the EDPB members list).
  10. Cookies and scripts (the heading keeps the `#cookies` anchor): none of the site's own. Name each cookie Cloudflare can set, what it is for and how long it lasts: `cf_clearance` and the `cf_chl_rc_*` cookies of a check, and Always Online's `cf_ob_info` and `cf_use_ob`. Name each script and where it loads from: Web Analytics from `static.cloudflareinsights.com`, Rocket Loader from beauti.foo or `ajax.cloudflare.com`, Email Address Obfuscation's decode script from beauti.foo on pages that show an address, and a check page's scripts from beauti.foo and `challenges.cloudflare.com`, which read browser signals to tell people from bots. Name the Network Error Logging policy that Chromium browsers keep for 7 days, and where its reports go. A check can also run for an unusual browser. Say how to refuse: block cookies and JavaScript for beauti.foo, or block the domains with a content blocker. Also say that a browser that blocks a check's cookies and scripts can't pass it. The Telecommunications Act Art. 45c asks for the purpose and for the right to refuse, for any processing of data on the visitor's device.
  11. Fonts and files load from this domain only. Speed Brain can start to load a page when a visitor presses on its link. Say how to refuse it: Chrome's Preload pages setting, which some content blockers also turn off.
  12. No automated decisions with a legal or similarly serious effect: Cloudflare's checks block or challenge requests automatically. A blocked visitor can write to `privacy@`. The browser sends the request data by itself, and the page can't load without it.
  13. A "last updated" date. A bigger change gets a notice on the site for a while, because a "check this page for changes" line is not enough (EDPB/WP29 transparency guidelines).

**Fixed files**
- The repo's `robots.txt` allows all crawlers. Since 2026-12-25 the zone refuses crawlers that collect data to train AI. In Security > Settings, filter by Bot traffic and open AI Crawler and Agent access policies (called "Configure AI bot policies" from 2026-07-01, and "Block AI bots" before that). Set Training to "Disallow", turn Enable Bot Preference Sync on, and leave Search, Agents and every Personal Agent on "Allow (do not block)". Disallow then blocks training crawlers at the edge, and Cloudflare puts its managed block above the repo's `robots.txt`: its Content Signals Policy, `Content-signal: search=yes, ai-train=no, use=reference` and a Disallow group per training crawler. Without sync, Disallow does nothing. "Block" would also refuse crawlers that do both search and training, which can cost search visibility. Googlebot, Bingbot and Applebot stay allowed. The repo's file doesn't change, so the list stays Cloudflare's to keep current. In AI Crawl Control, leave every crawler on Allow. Cloudflare's docs disagree on the defaults, so check the zone. The docs speak of an origin's robots.txt. At launch (2026-12-25) the served `/robots.txt` had only the repo's two lines, although AI Crawl Control > Directives said it was managed: Cloudflare skips its response features on requests to a Worker. The edge block doesn't depend on that file. No setting makes the managed block appear, and every way to copy it in a self-updating way needs new code or an unofficial source. So the repo's file stays as it is (picked 2026-12-26).
- `/.well-known/security.txt` points to the org's SECURITY.md. The site's Worker writes it on each request, with `Expires` about 11 months ahead, so it stays valid even when nobody pushes for a year.
- No `mta-sts.txt` in v1. The domain receives mail at one address only, on Apple's mail servers.

**Security reports**
- A new public `beautifoo/.github` repo with one SECURITY.md. GitHub shows it on every repo in the org.
- GitHub private vulnerability reporting on for every public repo in the org: seven on 2026-12-10 (angerona, homebrew-tap, jsonresume-theme-quill, marp-theme-aurora, pomodoro, quell, skills), and beauti.foo once it's public.

## Defaults (open to change)

- **Project ids** are the repo names: `angerona`, `camena`, `jsonresume-theme-quill`, `marp-theme-aurora`, `pomodoro`, `quell`, `skills`. One value gives the anchor, the redirect and the woodcut.
- **Entries don't over-claim.** No versions, no badges. A project with no install line shows "Not released yet" (camena, quell). camena's repo is private, so its name has no link. homebrew-tap gets no entry.
- **Gods in reserve** for new projects, from my favourites in the book: Aesculapius (p. 74), Salus (p. 81), Serapis (p. 70), Diana Cinthia (p. 100), Jupiter (p. 137), Juno Lucina (p. 161), the three Fates (p. 270), Peace (p. 286), Mars (p. 351), Discord (p. 357), Victory (p. 360), Typhon (p. 387), Fortune (p. 405), happy and sad Fortune (p. 407), Scythian Fortune (p. 425), two Victories (p. XX), Victory crowning (p. XXII), a haloed monk (p. XL) and a bodhisattva (p. LXII). Also the plates on pp. 55, 170, 203, 212, 264, 278, 369 and 481, and Iris (p. 165), who left the 404 page on 2026-12-13. Janus is kept for LRNZ09/janus.
- **No analytics code, no tests.** The data and every woodcut file are checked at build, and tsc checks the code. There is no after-build check over `_site` either (architecture review idea D, dropped 2026-12-17). The Woodcut module covers the art paths, and the greps under Verification cover the rest. They passed again after step 3.7, on 2026-12-25.
- **I delete privacy mail after 90 days at the latest,** by hand in iCloud Mail, and then empty the Trash, because iCloud keeps deleted mail there for 30 days. That leaves time to answer a request (one month under the GDPR, 30 days under the FADP) and to keep a record of it.

## Cost

$0 on Cloudflare's Free plan. The yearly domain renewal is the only bill.

- Requests to static assets are free and unlimited, and asset storage is free. The Free plan's 100,000 requests/day limit applies only to Worker script runs. This Worker's script runs only for security.txt.
- Free limits, all far above what this site needs: 20,000 files per version and 25 MiB per file. Also 2,000 static and 100 dynamic `_redirects`, 100 `_headers` rules, and 10 Redirect Rules per zone.
- Workers Builds on Free: 3,000 build minutes per month, 1 build at a time, 20-minute timeout.
- Cloudflare's terms let it limit sites that serve video or "a disproportionate percentage" of large files, or put "an undue burden" on its network. A few small PNGs are not that.

## Build

**Generator:** Eleventy 4, published as `@awesome.me/buildawesome`, pinned to `4.0.0-alpha.12`. It runs on Bun (`--bun`), and Bun is also the package manager.
- Install it by its exact version. The package's `latest` tag is 0.0.3, a placeholder that throws an error.
- Eleventy doesn't officially support Bun. Test builds with Bun 1.3.14 worked, the last one on 2026-12-10 with React 19.3.1. Workers Builds installs the Bun that `packageManager` names, so it builds with the same 1.3.14.
- There is no fallback to Node: Node can't load `.tsx` files.
- The `buildawesome` command starts Node unless it gets `--bun`, so the `build` and `dev` scripts pass `--bun`.
- v4 finds `buildawesome.config.ts` and ships its own types.

**Templates:** `.11ty.tsx`, rendered to static HTML with React's `renderToStaticMarkup`. No JavaScript reaches the browser.
- For TSX, the config only maps the extension: `addExtension("11ty.tsx", { key: "11ty.js" })` and `addTemplateFormats("11ty.tsx")`. There is no compile hook, no transform and no `tsx` loader. The 2026-12-10 test build passed this way.
- `addPassthroughCopy` copies the rest into `_site`: `public/` to the root, `src/styles/` and the fonts. v4 copies nothing by default.
- Each page returns one string: `<!doctype html>` and then `renderToStaticMarkup(...)`. React's renderer emits no doctype.
- The input folder is `src`, so PLAN.md and the mockups stay out of `_site`.
- Every CSS, font, art and icon URL starts with `/`, also inside `--art` values. The 404 page shows at any missing path. At `/a/b`, a relative `plate.css` loads `/a/plate.css`, and the page shows without styles. `og:image` is a full URL: `https://beauti.foo/…`.

**Project data:** `src/_data/projects.ts`, checked with Valibot at build. A bad entry stops the build. The schema's `InferOutput` type is the type the templates use. The schema also checks that each project id names a woodcut.
- v4 reads `.ts` data files by itself under Bun, with no `addDataExtension`. With Eleventy 3, the dev server kept showing old data after an edit when it ran on Bun. v4's server alone misses most edits there too (alpha.12, checked 2026-12-27): it never shows a changed component or data file, and it shows a page file or the stylesheet only if the editor saves in place. So `dev` runs it under `bun --watch`, which restarts it after each edit, and an open tab reloads by itself. Its `--port` flag crashes the server under Bun, so keep the default port 8080.

**Repo layout**
```
.gitignore LICENSE README.md PLAN.md GLOSSARY.md
biome.json bun.lock package.json tsconfig.json wrangler.jsonc buildawesome.config.ts
worker-configuration.d.ts       # from `wrangler types`; committed, because `check` runs tsc in Workers Builds
docs/mockups/                   # the picked look and the fallback: the reference for the build
public/_redirects public/robots.txt
public/favicon.svg public/favicon.png  # the bf tile; the SVG with outlined glyphs
public/share.png                # the 1200x630 share image, with Felicity
public/art/<name>.png           # every woodcut, dithered: one plate per project (named by its id), the two hero
                                # woodcuts, the band's Aurora, the three pair pictures and the seal's medallion
src/lib/woodcut.ts              # the list of woodcut names; gives each name its class and reads its PNG's size at
                                # build; a name with no PNG, or a PNG in public/art/ with no name, stops the build
src/woodcuts.11ty.tsx           # writes /styles/woodcuts.css: one class per woodcut
src/lib/project.ts              # Valibot schema and its InferOutput type
src/_data/projects.ts           # the seven projects, parsed with the schema
src/_data/links.ts              # profile and Support URLs; a link renders only when its URL is set
src/_components/*.tsx           # Layout, Wordmark, Plate, Footer, Hero
src/index.11ty.tsx              # landing page
src/projects.11ty.tsx           # projects page, /projects/
src/404.11ty.tsx                # /404.html
src/privacy.11ty.tsx            # privacy page, /privacy/
src/worker.ts                   # writes /.well-known/security.txt, hands everything else to the assets
src/styles/*.css                # light-dark() tokens, color-scheme: light dark
```

**Packages:** pin exact versions, and set `packageManager: bun@1.3.14` and `"type": "module"`. The generator needed `"type": "module"` while it read the data files. Since 2026-12-26 the pages import the data themselves, and `check`, `build` and `dev` also work without it (checked 2026-12-27).
- `@awesome.me/buildawesome`, `react`, `react-dom`, `valibot`. Give `bun add --exact` full versions, such as `react@19.3.1`: a bare `react@19` writes the range `"19"`.
- Fonts from Fontsource: `@fontsource/im-fell-dw-pica`, `@fontsource/im-fell-english-sc`, `@fontsource/courier-prime`. None of them is variable. The IM Fell faces ship Latin 400 only. The site needs DW Pica italic only. Courier Prime needs 400, 700 and 400 italic. Copy the woff2 files and each package's licence to `/fonts/` with `addPassthroughCopy`. Write our own `@font-face` rules with `font-display: swap`. Preload Courier Prime 400 and IM Fell DW Pica italic, which the first screen needs.
- Dev: `typescript`, `@types/react`, `@types/react-dom`, `@types/bun`, `@biomejs/biome`, `@lrnz09/biome-config` (as in pomodoro), `wrangler`. The Worker's types come from `wrangler types`.
- One tsconfig, with `"types": ["bun"]`, because the build reads each woodcut's size with `Bun.Image`. The Worker runs in Cloudflare's runtime, not in Bun, so a Biome override on `src/worker.ts` bans the `Bun`, `process`, `Buffer`, `__dirname`, `__filename` and `setImmediate` globals and `node:*` imports. It can't catch `globalThis.Bun` or `import.meta.dir`.
- Scripts: `check` runs `biome check` and `tsc --noEmit`. `build` runs `bun run --bun buildawesome --input=src`. `dev` runs the same program with `--serve`, under `bun --watch`.
- Biome covers all TS, TSX and JSON files. Set `files.includes` in biome.json to them, unless the shared config already does. By default Biome also checks CSS and Markdown. Without `files.includes`, PLAN.md and the mockups fail `check`.

**Project data** (the seven projects)

| id | install |
|---|---|
| angerona | `brew install beautifoo/tap/angerona`, labelled "With Homebrew, on an Apple silicon Mac or Linux:", as in its README. Not its cargo line: that names a version. |
| camena | none: "Not released yet". No repo link: the repo is private. |
| jsonresume-theme-quill | `npm install jsonresume-theme-quill` |
| marp-theme-aurora | a line saying where it goes, then the raw `main` theme URL |
| pomodoro | Claude Code: `claude plugin install pomodoro --marketplace beautifoo/pomodoro`. Pi: `pi install npm:@beautifoo/pi-pomodoro` |
| quell | none: "Not released yet" |
| skills | `claude plugin marketplace add beautifoo/skills` then `claude plugin install genius-skills@genius-skills` |

- Write the entry copy from the published READMEs, not from local checkouts that are ahead of them.
- No `#` comment lines inside install blocks: zsh errors when they're pasted.
- Install lines wrap only at spaces and after a `/` (not inside `//`). No word breaks. Reference: `docs/mockups/projects.html`.
  - Each command is one `<code>` with `display: block` and a 2ch hanging indent.
  - Each word is a `white-space: nowrap` span, because browsers also break after `-`. A `<wbr>` follows each `/`. The copied text stays the exact command.
  - The box scrolls sideways only when one word is wider than the box. For that case, the box gets `tabindex="0"` so keyboard users can scroll it. The entry's text column gets `min-width: 0`, or the long word widens the grid and the page.
  - Sideways scrolling alone was rejected: at 1280 px, the three-column grid cut four of the five lines mid-word, with no scroll cue on a Mac.
- Commands that run in sequence go in one install block, one per line (skills). Alternatives get one block each, with a label (pomodoro). Two separate blocks look like a choice.

**Art**
- **Source:** Vincenzo Cartari, *Le vere e nove imagini de gli dei delli antichi* (Padua, Tozzi, 1615). The Biblioteca Nazionale Centrale di Roma copy, scanned by Google, on Internet Archive as `bub_gb_Hoi_2urekcAC`, under Public Domain Mark 1.0.
- **The committed PNGs are final.** Each is made once from its leaf with the dither recipe under "Dithered woodcuts" and committed. The build reads only their size; it makes no image.
  - A project's plate gets the project id as its name. The other woodcuts are named after what they show: `saturn`, `temple-of-letters`, `aurora-band`, `concord`, `vulcan`, `minerva` and `medallion-aurora`.
  - No script rebuilds the PNGs. Vulcan's leaf changed, and Felicity's roundel white-out is traced by hand.
  - Each full leaf comes from the Internet Archive image server: `https://iiif.archive.org/image/iiif/3/bub_gb_Hoi_2urekcAC%2fbub_gb_Hoi_2urekcAC_jp2.zip%2fbub_gb_Hoi_2urekcAC_jp2%2fbub_gb_Hoi_2urekcAC_<leaf>.jp2/full/max/0/default.jpg`. The table and the dither recipe are the recipe for the next god. They don't rebuild Vulcan or Felicity exactly.
- **Plates and crops** (full-size leaf pixels, after rotation; checked by eye). "Plate crop" is the crop a project's plate uses. "Whole plate" is the woodcut's full frame on the page, which the other woodcuts use:

  | God | Project | Page | Leaf | Rotate | Plate crop | Whole plate |
  |---|---|---|---|---|---|---|
  | Angerona | angerona | 335 | 0384 | 90 | 1328x967+778+375 | 1300x945+790+392 |
  | the nine Muses | camena | 48 | 0089 | 90 | 1316x930+760+470 | same |
  | Mercury & Minerva | jsonresume-theme-quill | 318 | 0367 | 0 | 900x1260+450+440 | same |
  | Aurora | marp-theme-aurora, the band, the seal | 89 | 0132 | 0, then 90 at the end | 956x1355+392+396 | same |
  | the Hours | pomodoro | 493 | 0544 | 0 | 930x1282+401+425 | same |
  | Nemesis | quell | 409 | 0460 | 0 | 944x1376+392+412 | same |
  | Genius | skills | 398 | 0449 | 90 | 1325x964+736+431 | 1300x940+748+440 |
  | Saturn | the 404 hero | 28 | 0067 | 0 | none | 980x1353+412+372 |
  | the Temple of the god of letters | the landing hero | second part, XXXVI | 0662 | 0 | none | 933x1310+460+553 |
  | Iris | in reserve | 165 | 0210 | 0 | 945x1333+422+412 | none |
  | Concord | the "Open source" pair | 289 | 0338 | 90 | none | 1294x938+764+404 |
  | Vulcan and the Cyclopes | the second pair | 347 | 0396 | 90 | none | 1348x920+724+392 |
  | Minerva | the "Ideas welcome" pair | 327 | 0376 | 90 | none | 1324x926+742+418 |
  | Felicity | the share image | 435 | 0486 | 0 | none | 966x1107+398+606, white out the right frame line and the roundel |

  - Every new row except Felicity was checked by rebuilding the committed mask from the leaf, before Vulcan's leaf changed: 0 pixels differ.
  - Saturn is on p. 28 (Saturn of Time and of the Year, walking under the stars with the snake ring). p. 22 is text, and p. 24 shows him eating his children.
  - The temple comes from the book's second part, on the gods of the Indies. Its god of letters is the lizard on the ceiling; the seated figure is a worshipper. The Internet Archive page map has errors, so read the printed page number on the leaf.
  - The angerona and skills crops above replace their old crops with white-out boxes: they were found on 2026-12-13 by matching the committed plates against the leaf, 0 pixels apart.
  - Vulcan's leaf on the image server changed on 2026-12-10: today's download is darker than the one the mockup used. Keep the committed PNG.
  - The seal's medallion is the Pegasus roundel from the Aurora plate: leaf 0132, crop 256x212+424+1512, just inside the roundel's ring. It is squeezed to a 145 px square (the coin's largest size), dithered, cut to a circle without antialiasing, then turned 90° like Aurora. The mockup's 1-bit medallion has the same framing, but its exact recipe is lost.
  - The share image's Felicity has a traced roundel white-out, so its committed PNG is the only copy.
  - The book prints Aurora on her side. Turn her 90° clockwise to stand her up, in the plate, the band and the seal's medallion.
- **CSS:** the art is a mask, so it takes the accent colour and dark mode works by itself.
  - The build writes `/styles/woodcuts.css` with one class per woodcut: its URL (`--art`), its pixel width (`--w`) and its aspect ratio, all from the PNG. The markup carries only class names, never a `style` attribute.
  - A plate: `.art { display: none } @supports (mask-image: none) { .art { display: block; width: 100%; aspect-ratio: var(--ratio); background: var(--accent); mask: var(--art) center / contain no-repeat; image-rendering: pixelated } }`, in a frame with `max-width: calc(var(--w) + 2.5rem + 2px)`. So the plate is at most its file width, and smaller when the frame is narrower.
  - Two pseudo-elements on `.art` carry the marble: `::before` for the scroll shimmer and `::after` for hover, so the two never fight.
- **The art is decoration:** the image and the god's name sit together in one `aria-hidden="true"` element.
- **Credit** in the footer and the README: "Woodcuts from Vincenzo Cartari, *Le vere e nove imagini de gli dei delli antichi*, Padua: P. P. Tozzi, 1615. Biblioteca Nazionale Centrale di Roma copy, digitized by Google, via Internet Archive (bub_gb_Hoi_2urekcAC), Public Domain Mark 1.0."

**Dithered woodcuts:** made at their display width, so each dot is one CSS pixel. The heroes, the band and the pairs show them with `mask-size` in px at exactly that width, from `--w`. Plates and the medallion scale below it (see Woodcuts under Look).
- `magick <leaf> [-rotate <r>] -crop <crop> +repage -channel R -separate +channel -resize <display width>x -level 35%,82% -ordered-dither o8x8,4 -negate -alpha copy -fill black -colorize 100`. Aurora and her medallion are resized and dithered first, then turned 90°: turning first changes 4.5% of the pixels. For a woodcut turned at the end, resize by height (`-resize x<display width>`), because its height becomes its width.
- Widths:
  - The two hero woodcuts (the temple, Saturn) at 640 px. Picked on 2026-12-13 from 640, 736 and 832 px: 736 was left over from an earlier layout, a 46rem mask on a band (2026-12-09).
  - The plates: the four wide ones at 564 px, their box width in a 1280 px window (angerona, camena, marp-theme-aurora, skills). The three upright ones at their old 1-bit display width, half their crop: 450, 465 and 472 px.
  - The upright Aurora at 1134x800, for the band. The pair pictures at 480 px. The seal's medallion at 145 px. Felicity at 550 px, for the share image.
- Every dithered mask gets `image-rendering: pixelated`. Without it, a 2x or 3x screen blends neighbouring dots when it scales the mask up. Picked on 2026-12-10 from a rendered comparison in Chromium.
  - With `pixelated`, a woodcut edge inside the box, or a box on fractional pixels, makes the dots uneven. So the hero's box keeps every edge of its woodcut outside it, and sits on whole pixels: `width: round(min(var(--w) - 2rem, 56%), 1px)` and `height: round(100%, 1px)`. The rounded widths sit in an `@supports (width: round(1%, 1px))` block: a width with `var()` always wins the cascade, so a plain line before it is no fallback, and a browser without `round()` would draw the god 0 px wide. On phones the box, not the mask, moves down 5rem, so the top edge stays outside too. The caps come from `--w`, in px: with rem, a larger default font puts the edge back inside. For the same reason, the hero's height stops at 860 px, and its 24 px top crop and the pair pictures' 20 px padding are in px. Picked on 2026-12-26 from a rendered comparison with no limit and with a fixed 704 px; nothing changes at a 16 px font. The band has the same limits since 2026-12-27: its height stops at 770 px, and Aurora's box stops at her width in the phone layout too. The hero's crop on phones, 240 px, is in px for another reason: in rem, it left 280 px of the god at a 24 px font and 160 px at 32 px (picked 2026-12-27). A Chromium render on 2026-12-13 gave even dots at 14 widths from 360 to 1920 px, at 2x and 3x, with Saturn at 640.
  - The band and the pairs need whole pixels too. The band's Aurora box and the pair pictures' frames are rounded to whole px, each in the same kind of `@supports` block. The page gutter (`--pad`) was rounded too until 2026-12-26: once the frames were rounded, the dots stayed even without it. With nothing rounded, the pairs came out 97.3 to 99.4% even at 412, 430 and 1086 px, and the band at 1086, 1366, 1440 and 1920 px. The frames need their own rounding: in two columns, an odd window width gives each column a half pixel, and the pairs came out 98.96 to 99.40% even at 833 and 1087 px. A Chromium render on 2026-12-25 gave even dots for the temple, the band, the three pairs and Saturn, at 23 widths from 360 to 1921 px (9 of them odd), at 2x and 3x.
  - Where the width cap applies (windows of about 1086 px and wider, at 640), the box starts at the woodcut's left edge, so the fade covers its first 128 px and hides the hard crop line. In narrower windows the box crops the woodcut's left side, and the fade softens that cut. Picked on 2026-12-11 for Saturn at 736; the geometry is the same at 640.
  - With motion on, the plates' drift is rounded to whole px, like the hero's lag. A plate that stopped mid-drift sat between pixels, and its dots blurred.
- Chosen by measuring each variant, lightly blurred, against the smooth woodcut: four tones and no extra softening came closest.

**Tokens** (from `docs/mockups/plate.css`). Checked on 2026-12-10 with the WCAG 2 formula: every text pair passes 4.5:1 in both schemes. The lowest token pair is soft on mist, 6.7:1 in light. Text on the wash, on the woodcut behind the hero and on the install box passes too. Text over the hero's print goes lowest: 4.92:1 for "GitHub" on the landing page, in dark at 360 px, with the temple at 640, and 4.94:1 for "Go home" on the 404 page, with Saturn (measured 2026-12-25 at 14 widths from 360 to 1920 px; 4.95:1 on 2026-12-13). The print's dark tints could go up to 43% before a pair dropped under 4.5:1, measured with Saturn at 736 on 2026-12-10. The APCA audit from the Manual round is not redone yet.

| Token | Light | Dark |
|---|---|---|
| paper (the ground) | `#fbf5f9` | `#090817` |
| mist (plate fill, install box, the hero's lower half) | `#f3eefc` | `#10091f` |
| ink (all text) | `#241a33` | `#f0eaf8` |
| soft (captions and the footer credits) | `#5b4e6e` | `#c3b8d6` |
| rule (the footer line, the plate shadow on hover) | `#e6cfe1` | `#3e3156` |
| accent (woodcuts, section names, god names, links, "See the projects", "Not released yet", focus) | `#6f2563` | `#fabfec` |
| on-accent (text on the accent) | `#ffffff` | `#241a33` |
| lilac (plate rules, the top bar's rule, the orbit) | `#c9b8f2` | `#b19de4` |
| pink, aqua (the wordmark's print offset, the button's offset, the install box's left rule) | `#f4b6d8`, `#a6e1e8` | `#ff71ce`, `#01cdfe` |
| wash (the band and the pair pictures) | `#fbe3ef` → `#ece4fb` → `#dff3f5` | `#2a0f35` → `#1a1240` → `#0c2a38` |
| marble (gods on hover and scroll) | `#a0468f` → `#7a68c8` → `#3f9aa6` | `#ff71ce` → `#c8b6ff` → `#01cdfe` |
| print (the hero woodcut on the landing and 404 pages, in place of the accent) | `#f4b6d8` → `#c9b8f2` → `#a6e1e8` at 85% | `#ff71ce` → `#c8b6ff` → `#01cdfe` at 40% |
| tile (favicon, fixed file) | `#6f2563` | `#6f2563` |

**Type and spacing scales.** The tokens above cover colour only, and the mockup uses 19 font sizes and several near-equal gaps. The build adds two scales as tokens: type (caption, body, lead, section, title, banner, emblem, display, hero) and spacing (tight, block, section, page). The fluid steps keep `clamp()`. Every size in plate.css maps onto a step, and near-equal values merge. A render against the mockup checks the result.
- The landing page added title (the pair headings), banner (the band line) and emblem (the coin's mark) on 2026-12-25. None merged: each pair that comes close is far apart at other widths. banner and emblem are both 72 px at 1200 px, and within 10% of each other from about 1090 to 1320 px, but they are 33% apart at 670 px. banner comes within 10% of display from about 1455 px up (88 px against 96 px), but they are 100% apart at 670 px. Every other pair of a new step and its neighbour stays at least 16% apart at every width from 320 to 1920 px. The pair text uses lead.
- The seal's ring text stays off the scale: it is 18.4 px in the ring's own units, so it scales with the seal and keeps to its measured offsets.

**Do not copy** from the reference sites: their wing mark, artwork or brand names, their `#0000f2` on `#f2f2f2`, their `#1 Verb` numbering or `// comment` captions, or the "Aeonik Fono" font. nousresearch.com gave the idea for the seal in an orbit, the band and the pairs. Copy none of its marks, art or words.

## Hosting

- A Cloudflare Worker named `beauti-foo` that serves the built files, deployed by Workers Builds on each push to `main`.
- Its only code is `src/worker.ts`. It answers `/.well-known/security.txt` (Contact: the org's SECURITY.md, `Expires` about 11 months from now) and passes anything else to `env.ASSETS.fetch()`. `assets.run_worker_first` makes it run for that one path only. Every other request goes straight to the assets, which serve the files, the redirects and the 404 page.
  - Without `run_worker_first`, a browser gets the 404 page at security.txt. From the 2025-04-01 compatibility date on, a browser page load (`Sec-Fetch-Mode: navigate`) for a path with no file skips the Worker. curl sends no `Sec-Fetch-Mode` header, so a plain curl check still passes. The array form needs Wrangler 4.20 or later.
- `wrangler.jsonc`: `name: beauti-foo`, `main: src/worker.ts`, `compatibility_date`, `assets.directory: ./_site`, `assets.binding: "ASSETS"`, `assets.not_found_handling: "404-page"`, `assets.run_worker_first: ["/.well-known/security.txt"]`, `routes: [{ pattern: "beauti.foo", custom_domain: true }, { pattern: "preview.beauti.foo", custom_domain: true, previews_enabled: true, enabled: false }]` (a deploy removes custom domains that the file doesn't list), `workers_dev: false`, `preview_urls: false` (workers.dev Preview and Version URLs only), `previews: {}` (`wrangler preview` stops without it), `observability: { enabled: true }` (Worker logs, kept 7 days). Committing it means Workers Builds never runs its automatic configuration. `compatibility_date` is the day of the commit that adds the file. Wrangler refuses to deploy without it.
- Build command: `bun run check && bun run build`. Deploy command: `bunx wrangler deploy`.
- `public/_redirects`: `/projects/:name /projects/#:name 302`, and the same for `/projects/:name/`. Without the second rule, an address with a slash at the end gets the 404 page (seen live on 2026-12-26).
- `www` gets a proxied CNAME record to `beauti.foo` (picked 2026-12-25, in place of an AAAA `100::` record), added before the rule, and a Redirect Rule `http*://www.beauti.foo/*` to `https://beauti.foo/${2}` (301, keep the query string). The pattern names the host. The wildcard matches the whole URL, query string included, and the rule runs for every host in the zone. So `http*://www.*`, the pattern in Cloudflare's own www-to-root example, would also match `https://beauti.foo/?u=://www.example.org/` and send it on to example.org: an open redirect (checked against Cloudflare's docs on 2026-12-25).
- Also on since 2026-12-25, with nothing new for the privacy page to name:
  - HTTP/3: Speed > Settings > Protocol Optimization.
  - Onion Routing: Network. Tor Browser then gets an `alt-svc` header and reaches the site through Cloudflare's onion service.
  - Certificate Transparency Monitoring: SSL/TLS > Edge Certificates, with my email address. It mails me when a CA issues a certificate for beauti.foo that Cloudflare didn't request.
  - A Universal SSL alert under Notifications mails me about the Universal certificate. The Custom Domain gets its own Advanced certificate for beauti.foo, so also add an Advanced Certificate Alert, if Free offers it.
- No rate-limiting rule. Requests to static assets are free and unlimited, and DDoS protection is always on. On Free, a rate-limiting rule also counts each check a browser makes for a changed file. So it can block a visitor who clicks quickly.
- Bluesky: a TXT record `_atproto` with the org account's `did=…` value.
- Mail: `privacy@beauti.foo` is hosted by my iCloud+ plan (Custom Email Domain), set to "Only You". Docs: https://support.apple.com/en-us/102374. Add the domain on icloud.com/icloudplus (or Settings on the iPhone) with "No email addresses", then enter these records in Cloudflare by hand, with a 3600 s TTL. Pick View for the records, not Apple's automatic setup: that path merges SPF and replaces MX records by its own rules. Cloudflare Email Routing stays off, because it manages the MX records itself.
  - Delete the null MX. Add MX `mx01.mail.icloud.com.` and `mx02.mail.icloud.com.`, both at priority 10.
  - Add the personal verification TXT that the setup flow shows.
  - Edit the one SPF record to Apple's value, `v=spf1 include:icloud.com ~all` (picked 2026-12-25). With `-all`, some receivers reject a message that fails SPF before DMARC runs, even when its DKIM signature passes (RFC 9989, section 7.1). DMARC still rejects forged mail.
  - Add the DKIM CNAME `sig1._domainkey` → `sig1.dkim.beauti.foo.at.icloudmailadmin.com.`, set to DNS only (grey cloud). That name has its own record, so the empty wildcard DKIM key still covers every other selector.
  - DMARC `p=reject` stays only once a test reply to an outside mailbox shows `dkim=pass` with `header.d=beauti.foo` (some mailboxes show `header.i=@beauti.foo`), and `dmarc=pass`. The raw message's `DKIM-Signature` header decides: it must have `d=beauti.foo`. A `dmarc=pass` alone can come from SPF, and a `dkim=pass` can be for another domain. Apple doesn't document which domain it signs with. If it doesn't sign with mine, relax DMARC to `p=none` until it does.
  - DMARC Management (Email > DMARC Management, on since 2026-12-25) adds a Cloudflare `rua` address to the `_dmarc` record. Mail providers then send it reports on mail sent as beauti.foo, which show whether Apple's DKIM signs with `d=beauti.foo`. The reports hold sending servers and counts, not message content. Its docs say that it can't safely change SPF when a CNAME in the zone points to another domain, and `sig1._domainkey` does. So never let it edit the SPF record: keep `v=spf1 include:icloud.com ~all`.
  - Then click Verify, finish setup, and create `privacy@beauti.foo`. In Mail settings on iCloud.com, select it under Send From, so I can reply from it. Catch-all stays off, so mail to any other address bounces.
  - Mail arrives with push in Mail on my iPhone (Fetch New Data > Push; Apple allows Push for one account at a time), and I reply as `privacy@beauti.foo`. iCloud Mail sends at most 1,000 messages a day. The mail counts against my iCloud storage, and when that is full, new mail to the address doesn't arrive.
  - Custom Email Domain isn't offered in every country. Apple's feature availability page lists Switzerland (checked 2026-12-10): https://www.apple.com/ios/feature-availability/#icloud-custom-email-domain.
  - If I ever leave iCloud: pick "Stop using this domain" on icloud.com/icloudplus. Then delete the two MX records, the verification TXT and the `sig1._domainkey` CNAME, and put the null MX and SPF `v=spf1 -all` back. The empty wildcard DKIM key then covers `sig1` again.

## Steps

1. **Mockup rounds (done 2026-12-10).** The "Plate" look, Tyrian purple, the 1 px Bayer dither, the "bf" favicon. The picked mockups are in `docs/mockups/` as a reference for the build, with "Manual" kept there as the fallback.
2. **This plan holds the picks (done).** The favicon SVG must use outlined glyphs, because a favicon can't load web fonts.
3. **Build in signed commits.** Each one passes `bun run check && bun run build`. Only `/projects/angerona` holds back angerona's release, so the landing page comes last, after that release.
   1. `build:` the scaffold: package.json, bun.lock, tsconfig, biome.json, .gitignore, the Build Awesome config with TSX rendering, Layout, Wordmark, tokens, fonts, the favicon files and the share image. Done 2026-12-12.
   2. `feat:` the projects page: schema, data, Plate, CSS, footer. Done 2026-12-12.
   3. `feat:` the woodcuts: `public/art/*.png` copied from `docs/mockups/art/`, the art CSS and the credit. Done 2026-12-12.
   4. `feat:` the 404 page, the privacy page, robots.txt and `_redirects`. Until the landing page exists, `_redirects` also sends `/` to `/projects/` with a 302. Done 2026-12-12.
   5. `feat:` serving from a Cloudflare Worker: `wrangler.jsonc`, and `src/worker.ts` for security.txt. Done 2026-12-12.
   6. The woodcut rework, from the architecture review of 2026-12-13:
      - `docs:` this plan and GLOSSARY.md.
      - `build:` the Bun types, and the Biome override that keeps Bun and Node APIs out of the Worker.
      - `refactor:` the Woodcut module. It imports every PNG, reads its size at build and writes `/styles/woodcuts.css`. `god.width`, `god.height` and every `style` attribute go. Since 2026-12-26 it has no imports: it lists each name once and reads the files when it writes the stylesheet, so the build no longer depends on what loads first.
      - `feat:` the dithered plates.
      - `feat:` Saturn on the 404 page, at 640 px. Iris leaves `public/art/` for the reserve.
      - `feat:` the landing page's woodcuts: the temple, the band's Aurora, the three pair pictures and the medallion, unused until step 3.7.
   7. `feat:` the landing page, after angerona's release. It maps the landing page's sizes (pair headings, band line, coin) onto the type scale, and drops the temporary `/` line from `_redirects`.
      - A Hero component, from the architecture review of 2026-12-13. It holds the section, the woodcut box, the wordmark, "See the projects" and the rise. A page gives only its woodcut, its heading and its second link. The box and mask offsets (2rem, 240px) are set once each. The 404 page moves to it in the same step.
      - On the landing page the wordmark is the heading, with no link (see Wordmark).
      - Check the temple as Saturn was checked: even dots at 14 widths from 360 to 1920 px, at 2x and 3x, and the contrast of the text over its print in both schemes.
      - Done 2026-12-25, with angerona's `brew install` line. angerona v0.1.0 shipped on 2026-12-14 (UTC), before the site was live.
4. **Outside this repo,** each with my go first: the `beautifoo/.github` repo with SECURITY.md, and private vulnerability reporting on for every public repo. Done 2026-12-18.
5. **Publish,** with my go: create the public `beautifoo/beauti.foo` repo and push. Then turn on private vulnerability reporting for it. Done 2026-12-18.
6. **My steps in Cloudflare and elsewhere,** in this order:
   - Set the Cloudflare features listed under Privacy, the crawler settings listed under Fixed files and the extras under Hosting. The zone already exists, so this comes before the first deploy.
   - Set up `privacy@beauti.foo` in iCloud+ Custom Email Domain, as under Hosting. It needs only DNS records, so it also comes before the first deploy. The privacy page then never names an address that bounces.
   - Install the Cloudflare GitHub app on the beautifoo org, limited to this repo.
   - Create the Worker from the repo with the name exactly `beauti-foo`, with the build and deploy commands above. Save and Deploy puts the site live at once. Under Settings > Build > Branch control, Enable Preview Builds stays on (picked 2026-12-26). A push to any other branch runs the build command, then the Preview command `npx wrangler preview`, and creates or updates the Preview `<branch>.preview.beauti.foo`. Each deployment also gets `<deployment-id>-<branch>.preview.beauti.foo`. A preview build uses the same API token as production, so only people who may deploy production get push access. The build log's detected tools must show Bun 1.3.14. The build image's default was 1.4.4 on 2026-12-25.
   - If the deploy can't create the Custom Domain from `routes`, add it in the dashboard. Pick no "Enable for" choice that includes Preview: that adds a `*.beauti.foo` record and certificate.
   - Previews use a second Custom Domain, `preview.beauti.foo`, with Enable for: Preview only (picked 2026-12-26). Cloudflare adds a proxied `*.preview.beauti.foo` record and a certificate for `preview.beauti.foo` and `*.preview.beauti.foo`. `wrangler.jsonc` lists the domain, so each deploy keeps it. Previews are public by default, and Cloudflare sends no noindex header on them. So Cloudflare Access protects them: Worker > Security (the docs still call the tab Access). The policy "Cloudflare Workers Preview URLs" covers Previews only, allows Cloudflare account members, and keeps a sign-in for 7 days. I am the account's only member, so only I can open a preview. Inviting someone to the account would let them open previews too. Production stays open. The privacy page needs no line for previews.
   - Add the `www` record and Redirect Rule.
   - Check Web Analytics > Manage site for beauti.foo: the mode must be "Enable, excluding visitor data in the EU (EEA, GB, CH)".
   - Wait until both edge certificates show Active, under SSL/TLS > Edge Certificates. One is the Universal certificate, which covers the apex and `www`. The other is the certificate that the Custom Domain creates for `beauti.foo`. An HTTPS check on the apex can pass before the second one is Active.
   - Run the live checks under Verification. angerona's formula links its homepage to `https://beauti.foo/projects/angerona`, so `brew home angerona` opens the live site since 2026-12-25.
   - Create the Liberapay, Mastodon and Bluesky accounts, and add the `_atproto` record. Done 2026-12-27. There is no X account.

## Verification

- **Build:** `bun run check && bun run build` passes. One broken entry in `projects.ts` stops the build with an error that names it.
- **Locally,** after a build, run `bunx wrangler dev` (the Eleventy dev server ignores `_redirects`):
  - `/projects/` and `/` return 200.
  - `/projects/angerona` and `/projects/angerona/` return 302 to `/projects/#angerona`.
  - `/nope` returns 404 with the 404 page, and `/a/b/c` does too, with its styles.
  - `/.well-known/security.txt` returns 200 as `text/plain`, with an `Expires` about 11 months ahead. It does so also with `-H 'Sec-Fetch-Mode: navigate'`, the header a browser sends.
  - `/robots.txt` returns 200.
  - `_site` has no `<script>` tags, and every page starts with `<!doctype html>`.
  - Every `og:image` in `_site` starts with `https://`.
  - `grep -rn 'href="#"' _site` finds nothing.
- **Live:**
  - `curl -sI https://beauti.foo/` returns 200.
  - `curl -sI https://beauti.foo/projects/angerona` returns 302.
  - `curl -sI -H 'Sec-Fetch-Mode: navigate' https://beauti.foo/.well-known/security.txt` returns 200.
  - After the next deploy from main, the build log lists both `beauti.foo` and `preview.beauti.foo`. Once a branch has a Preview, `curl -sI https://<branch>.preview.beauti.foo/` returns Cloudflare Access's login redirect, not the page, and `https://beauti.foo/` still returns 200.
  - `curl -sI https://www.beauti.foo/` returns 301 to the apex. `curl -sI http://www.beauti.foo/` returns 301 to `https://www.beauti.foo/` first, and that address then redirects to the apex: two hops, seen on 2026-12-26. Browsers skip the first hop, because .foo is on the HSTS preload list.
  - `curl -sI 'https://beauti.foo/?u=://www.example.org/'` returns 200, not a redirect to example.org.
  - `curl -s https://beauti.foo/robots.txt` prints the repo's file. AI Crawl Control > Directives says robots.txt is managed, which shows that the edge block is on.
  - `curl -sI https://beauti.foo/styles/site.css` shows `Cache-Control: public, max-age=0, must-revalidate`. If the zone's Browser Cache TTL overrides it, set that to "Respect Existing Headers" (Caching > Configuration). Otherwise a deploy can leave old styles in browsers for hours.
- **Content:** check every install line against its repo's published README.
- **Accessibility:**
  - Contrast is at least 4.5:1 for every text style in both schemes, including "Not released yet" and the footer.
  - Links are underlined, with a visible focus outline. The top bar links, the wordmark and the footer mark are underlined on hover and focus only.
  - In forced colours, such as Windows high-contrast mode, the woodcuts print in the reader's text colour (`CanvasText`). The hero's god stays hidden there, because it sits behind text. Picked on 2026-12-27 from a rendered comparison with the site's own print colour.
  - In Chromium, Tab keeps the whole focus ring on screen. `html` has `scroll-padding-block: 5px`: the ring's 3 px offset plus its 2 px width. Firefox 146 scrolls only to an element that is fully out of view, and then centres it. A partly visible element keeps its lower edge and its ring under the screen edge, up to 57 px at a 32 px font. CSS cannot change this, and the site has no JavaScript. Part of the outline always shows, and no page content covers it, so it is not a WCAG failure (checked 2026-12-27).
  - No motion, or only inside `prefers-reduced-motion: no-preference`.
  - It works at 390 px wide with no sideways page scroll, also with motion on. The seal's orbit turns with the scroll, so its box clips it; without that, its corners widened the page on a phone (2026-12-11).
  - With a default font of 16 to 32 px, at 320 to 480 px wide, the hero's text stays inside the hero, and the band line stays above Aurora (checked 2026-12-25).
- **Dithered woodcuts on phones:** check them at 390 px and on a real phone. The hero, band and pair woodcuts must be cropped, not scaled. Plates and the medallion scale in narrower windows by design. On a phone whose pixel ratio isn't a whole number, the dots may vary between 2 and 3 device px. Check that they read as an even grain, with no stripes. On a 2x and a 3x screen, in Safari, Firefox and Chrome, the dots stay square. On 2026-12-11 the mockups gave 100% even dots at 2x in headless Chromium 145, WebKit 26.0 and 27.2, and Firefox 146 and 162, and the dots looked crisp and even on my phone.
- **Headless WebKit draws both faces of the seal's coin.** Real Safari hides the back face, so judge the coin in Safari itself, not in a headless render.
- **Install lines:** one click on a command selects exactly that command, without the `$`.
  - One axe run in both schemes.
- **Privacy, live.** The privacy page must name everything that turns up here. A cookie, script, browser setting or domain that it doesn't name goes on the page, or its feature goes off. A feature that turns up nothing keeps the page's "can".
  - `curl -sI` on each page shows `nel` and `report-to` headers with `max_age` 604800, the 7 days the privacy page names, and no `content-security-policy-report-only` header. Run it several times: script monitoring adds its header to a sample of responses only. Note the `nel` header's `success_fraction`. It was 0.0 at launch. If it is higher, Chromium browsers also report a sample of the requests that work, and the privacy page must say so. A `speculation-rules` header means Chromium browsers send prefetch requests. A 503 to a prefetch means it loads nothing early.
  - The served `/privacy/` has the `email-decode` script and `/cdn-cgi/l/email-protection` links, and a browser with JavaScript shows `privacy@beauti.foo` in each link. If it has neither, the feature doesn't act on Worker responses, and the page keeps its "can". The projects page has no `email-decode` script, and its `genius-skills@genius-skills` install line stays as it is. If not, wrap the line in `<!--email_off-->` comments, or turn Email Address Obfuscation off.
  - In a fresh browser profile, from Switzerland: load each page and scroll to the end. The cookie store stays empty. The network panel shows only beauti.foo, plus `ajax.cloudflare.com` if Rocket Loader adds its script from there. To see error reports, record the visit in `chrome://net-export/` and look for uploads to `a.nel.cloudflare.com`. The served HTML has no `/cdn-cgi/challenge-platform/` script, and the privacy page names every `<script>` in it.
  - After a few days, Security Events shows "AI Labyrinth Served" for beauti.foo. If it never does, AI Labyrinth doesn't act on this site.
  - From a network outside the EEA, the UK and Switzerland, the served HTML has the Web Analytics beacon from `static.cloudflareinsights.com`. If it doesn't, Cloudflare doesn't inject it into Worker responses, and Web Analytics shows nothing.
  - Trigger a security check, for example with `curl -sI -A "" https://beauti.foo/`. If the answer is a check page (`cf-mitigated: challenge`), load it in a headless browser with the same user agent and list the request hosts. Expect beauti.foo and `challenges.cloudflare.com` only. Browser Integrity Check can also block the request with error 1010. Then there is no check page to load, and this check waits for a real one. When a check page loads only those hosts, change the exception under Privacy from "not yet on beauti.foo" to the date of the check.
  - A test mail from an outside mailbox to `privacy@beauti.foo` arrives with push on my iPhone, and mail to any other address on the domain bounces. My reply, sent as `privacy@beauti.foo`, shows `dkim=pass` for beauti.foo and `dmarc=pass` in the outside mailbox, and its `DKIM-Signature` has `d=beauti.foo` (see Hosting > Mail).

## Risks

- **Alpha generator.** v4 may still break before it's stable. Pin the exact version and read the release notes before each bump. Its riskiest change so far (an async Nunjucks engine) doesn't touch TSX templates.
- **Eleventy doesn't officially support Bun.** Workers Builds runs the pinned 1.3.14, the version the test builds used. Bump `packageManager` only after a local build on the new version.
- **The dev server misses most edits under Bun** (v4 alpha.12), so `dev` runs it under `bun --watch` (see Build). Check it again before each generator bump.
- **`.foo` is HTTPS-only** for every domain. Don't turn on Cloudflare's HSTS setting, which isn't needed. Deploy only once the Universal certificate is Active, and run the live checks only once both edge certificates are Active (step 6).
- **Unknown `/projects/<name>` values** land at the top of the projects page.
- **Fractional pixel ratios.** On a screen with a ratio such as 2.625, crisp dots come out 2 or 3 device px wide, not all the same. A Chromium render on 2026-12-10 still found them closer to the 1x look than `auto`, which blurs about 17% of the pixels into in-between tones. Pixelated only at whole ratios gained nothing either. So there are no extra copies for those ratios.
- **The scan is a Google Books scan.** Google's own PDFs ask readers to use the files for "personal, non-commercial purposes" and not to remove the "Digitized by Google" watermark. These are requests, not licence terms, and this Internet Archive copy doesn't carry them. Its only rights field is Public Domain Mark 1.0, which allows even commercial use. The crops leave out the watermark, so the credit names Google. The Liberapay link takes donations for the code, with no rewards. It's my own site and no woodcut is sold, so I read the use as personal and non-commercial. That's my reading, not Google's.
- **Italian heritage law has its own test.** The woodcuts come from the Biblioteca Nazionale Centrale di Roma's copy. Italy's Cultural Heritage Code (art. 108, c. 3-bis) frees the sharing of images of cultural goods from permission and fees when it's not for profit, serves aims such as creative expression, and leaves the images unfit for reuse for profit. I haven't checked whether it applies here, or how it treats the donation link and the Public Domain Mark.
- **Cloudflare turns new features on by default** (Speed Brain, Web Analytics and page insights all are). Rerun the live privacy check after Cloudflare announces a new default feature, and at least once a year. At the same time, look at Agent Readiness > Overview, because no live check can see page insights.
- **Cloudflare's docs don't say what several features do on a Workers static-assets site:** whether Web Analytics and AI Labyrinth inject into its responses, and whether Crawler Hints and Always Online ever act. The live check decides. Speed Brain, Rocket Loader and Email Address Obfuscation did nothing at launch (see Privacy).
- **EU visitors:** the GDPR and EU cookie rules likely don't reach this Swiss site (see Privacy). If they do, Network Error Logging likely needs consent, and it stays on (picked 2026-12-25). Some features add something to every visit that EU law may want consent for. Before turning one on, check whether Cloudflare can limit it by country, as Web Analytics does. A banner can't switch Cloudflare's features on per visitor.
- **The privacy contact may need JavaScript one day.** Email Address Obfuscation is on for the privacy page (picked 2026-12-25), but at launch it did nothing, and the address shows as a plain link. If Cloudflare starts to apply it to a Worker, a visitor without JavaScript sees `[email protected]`, and its link opens a Cloudflare page that asks for JavaScript. That visitor can't read the contact that the privacy page must give. To remove the risk, wrap each address in `<!--email_off-->` comments, or turn the feature off.
- **The privacy contact hangs on one consumer Apple account.** If I drop to the free plan, Apple says iCloud+ features, Custom Email Domain among them, end with the billing period. It doesn't say whether mail to `privacy@` then bounces while the MX still points at Apple. Mail also stops arriving when iCloud storage is full. Keep iCloud+ paid with storage to spare, and update the privacy page if the mail host changes.
- **iCloud's terms say the service is "designed and intended for personal use on an individual basis",** in the sentence that bans sharing the account. The Swiss German terms say "nur für den privaten Gebrauch" (only for private use). A contact for my own non-commercial site fits that, but it's my reading, not Apple's.
- **Apple doesn't document** which domain its DKIM signs with. A test reply on 2026-12-25 had `d=beauti.foo`, with `dkim=pass` and `dmarc=pass`.

## Not in v1

News and its Atom feed, announcements, a quick search (Cmd+K), analytics code, GitHub Actions, a copy button, `_headers` caching, a page per project, a sitemap.
