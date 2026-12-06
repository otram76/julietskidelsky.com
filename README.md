# julietskidelsky.com

Preliminary static website for Juliet Skidelsky Therapy, hosted on SiteGround at https://julietskidelsky.com.

The first design uses warm off-white, sage, muted sand and charcoal; serif headings; an original SVG room illustration and logo; and a supplied professional portrait. It contains Home, About, Articles, three sample article pages, Contact, Newsletter and Privacy, plus a custom 404 page. There is no podcast.

## Build and check

Requires Node.js 20+ and no installed dependencies.

```sh
npm run build
npm run check
npm run preview
```

Open http://127.0.0.1:4173. `content.json` contains only public candidate copy. Layouts and the remaining first-version copy live in `scripts/build.mjs`; reusable assets live in `assets/`. Private source pages and signed download URLs are excluded.

The deterministic build emits `dist/` and a SHA-256 release manifest. The versioned `release/` snapshot preserves the exact output uploaded to SiteGround. GitHub is source and recovery storage; it does not deploy the website.

## Preview status

- All pages include `noindex, nofollow, noarchive`. `robots.txt` blocks general/search crawlers while allowing Twitterbot to fetch public link-preview metadata; `.htaccess` adds an X-Robots-Tag. These are search indexing requests, not access restrictions.
- Contact and newsletter use public native Notion Forms feeding the existing private response database. Newsletter signup requires explicit consent. Both forms have been tested; clearly labelled test records must be excluded from mailings. Email alerts to Juliet are not configured because her sending account is not connected. Newsletter collection is enabled; automated mailings have not begun.
- Three articles are explicitly labelled sample placeholders, without a Juliet byline. Matching records are saved as Draft in the existing Blog CMS. They demonstrate the article layout and are not approved editorial content.
- Professional copy avoids unverified qualifications, accreditation, fees, availability and claims about outcomes.
- There are no analytics scripts, external fonts or local browser storage. Native Notion Forms are the only embedded third-party service; the privacy page describes their use.
- Automatic Notion publishing remains disabled and unconfigured. This release is a manual public design preview authorised by the site owner.

## Deployment and recovery

Upload the contents of `dist/` to the website's existing SiteGround `public_html` directory. Preserve `.well-known`, unrelated files and the existing `Default.html` holding page. The release adds an explicit `DirectoryIndex index.html Default.html` order.

Before uploading, verify the exact release is recoverable from the repository and its manifest. Check public HTTPS responses, routes, assets, robots and the X-Robots-Tag after transfer. Do not mark the CMS publisher as functional from a manual transfer.

For rollback to the initial holding page, rename this release's `index.html` so it is no longer a directory index; SiteGround's preserved `Default.html` then remains the fallback. Restore the versioned release files to return to this preview. Keep certificate-validation files unchanged. No DNS or email configuration changes are needed.

## Design refinement

Preview 02 centres the visitor, Juliet and the therapeutic relationship. The original room illustration remains in the hero, as requested. The room is an implicit reference for warmth and familiarity, not the subject of the copy or selling point. Repeated room/space hooks were removed from headlines, article and newsletter sections, About copy and metadata.

## Preview 03

All four design benchmarks were visually inspected: JT Therapy (abstract image cards and serif hierarchy), BreakAwake (human portraits, split rows and clear calls to action), Counselling Beckenham (readable question panels), and Amie Stoppard Therapy (portrait presence and practical information sections). This release applies those patterns within the existing warm design, without the cold grey imagery, sales urgency, scroll animations or stock filler the owner disliked.

Home and Articles now show three image/title/excerpt/date cards and complete sample pages. Contact and Newsletter embed the public forms; the response database remains private. LinkedIn and X have a dedicated social navigation component. The known-wrong LinkedIn URL has been removed pending a verified replacement; its button renders automatically when the correct URL is supplied in content.json. X appears prominently in the top bar, footer and contact details. CSS and JavaScript references include the release version to avoid stale cached assets.

## Preview 04

Adds the supplied conversation photo alongside the whole-person introduction on Home, retaining the existing home portrait and original illustrated hero. About Me uses the distinct navy-cardigan portrait. Navigation, footer, page label and metadata now say About Me; the established `/about/` URL is preserved. The three photos are served as local optimised JPEG assets with descriptive alt text. The home hero now explains the service with “Counselling & psychotherapy” and “In London, Beckenham and online”; “Let’s begin with you” appears in the closing home contact section. Home metadata and the supporting location line reflect the updated scope. Desktop and 390px mobile checks verified image loading, a single-column mobile photo layout and no horizontal overflow.

Release `2026-12-04-preview-04` was published to SiteGround and verified over HTTPS on 4 December 2026. Live checks confirmed the updated Home and About Me pages, all three photo hashes, the page-linked versioned CSS and JavaScript, route responses and noindex protections.

## Preview 05

Adds “My path to counselling and psychotherapy” by Juliet Skidelsky, dated 4 December 2026, as the newest article. Home keeps its latest-three layout and shows this article first; Articles retains all three original labelled placeholders alongside it. The published article uses the existing Juliet portrait, author/date metadata and contact link, with no sample label. The renderer now distinguishes published articles from illustrative placeholders.

The matching article and approved featured/social portrait are saved in the existing Notion Blog and Media Library. The main Articles table exposes Featured image. Editors select a Media Library record there; a new original image is uploaded into the media record’s Files property. Automated Notion-to-website publishing remains disabled; this is an explicitly requested manual release.

Build, route/content regression checks, article/card ordering, desktop layout and 390px mobile reading checks pass. Release `2026-12-04-preview-05` was published to SiteGround and verified over HTTPS on 4 December 2026.

## Preview 06

Fixes the X link-preview configuration: adds server-rendered summary_large_image card metadata (title, description, portrait URL and alt text, site handle), uses article Open Graph type on article routes, and adds a Twitterbot-specific robots.txt allow rule. Other crawlers remain disallowed and all existing noindex controls remain. Existing JPEG portraits are reused; no article text or visible design changes.

The build/content checks now require complete unique X card tags and supported absolute image URLs. Robots parsing verifies Twitterbot can fetch the article and image while Googlebot and Bingbot remain disallowed. This release corrects website-side preview configuration; X’s actual card display/cache must be checked separately. Release `2026-12-04-preview-06` was published to SiteGround and verified over HTTPS on 4 December 2026.

## Preview 07

Adds a `robots.txt`-only Apache cache override: disables `mod_expires` for that file, removes its Expires header and sets `Cache-Control: public, max-age=300, must-revalidate`. All existing global noindex and security headers, crawler permissions, article text, design and image assets are preserved.

Release `2026-12-04-preview-07` was published to SiteGround and verified over HTTPS on 4 December 2026. The article matches the release HTML after Cloudflare email-protection normalization, including all six X card tags, article Open Graph type and noindex controls. Post-deployment checks confirmed that the direct NGINX origin still serves `robots.txt` with a 180-day cache lifetime; the Apache override does not change that static response.

A separate Cloudflare fallback is active: Cache Response Rule “Refresh robots.txt every five minutes” (`478eac03dd93417aac0c3773d7e711a3`) matches only `(http.host eq "julietskidelsky.com" and http.request.uri.path eq "/robots.txt")`. Its sole action sets `Cache-Control: max-age=300` with `cloudflare_only=false`, applying the policy to edge caching and downstream clients. The canonical URL was purged. A public Twitterbot request after deployment verified HTTP 200, the five-minute Cache-Control value and the unchanged 120-byte crawler policy, allowing Twitterbot while Googlebot and Bingbot remain blocked. The origin’s older Expires header remains visible; Cache-Control takes precedence. This active edge rule supplies the effective public cache policy despite NGINX’s origin settings.

X’s [official Card Validator](https://cards-dev.x.com/validator) reported “Fetching page denied by robots.txt” for the fresh `?share=x-preview-06` article URL after the Cloudflare fix. The [existing published X post](https://x.com/julietskidelsky/status/2128997069730025938) uses that fresh query URL and showed no card. Website-side HTTP checks pass, but X’s cached-policy/card-rendering failure remains unresolved; the website deployment does not confirm that X has refreshed its own cache.

## Preview 08

Changes only the absolute social-image hostname to `www.julietskidelsky.com` for both Open Graph and X card metadata. Canonical URLs and `og:url` keep the established apex hostname. Visible copy, article content, page images, global noindex controls and the Twitterbot-only crawler exception remain unchanged.

Before this release, the official X Card Validator successfully fetched the existing `www` article, found 22 meta tags and reported “Card loaded successfully,” while warning that the apex-hosted portrait might be restricted by robots.txt. This isolated the remaining warning to the apex image hostname; the successful page fetch occurred while noindex remained enabled. The minimal change points the social image at the already functional `www` hostname.

The existing Cloudflare Cache Response Rule `478eac03dd93417aac0c3773d7e711a3` is active with the updated expression `(http.host in {"julietskidelsky.com" "www.julietskidelsky.com"} and http.request.uri.path eq "/robots.txt")`. Its sole `max-age=300` action and `cloudflare_only=false` setting are unchanged. The exact `www` robots URL was purged. A public Twitterbot request verified HTTP 200, `max-age=300` and the unchanged 120-byte policy on that hostname. Release `2026-12-04-preview-08` was published to SiteGround and verified over HTTPS on 4 December 2026.

Post-deployment verification used the [tested share URL](https://www.julietskidelsky.com/blog/my-path-to-counselling-and-psychotherapy/?share=x-card-08). The official X Card Validator fetched the page, found 22 meta tags and reported “Card loaded successfully” without warnings. A new X composer automatically displayed the large portrait card with the article title and website domain. The test link and card were cleared without publishing a post. Independent HTTP checks confirmed both hostnames’ release HTML, metadata, the exact portrait bytes and the public `www` crawler policy.

Existing DNS records and indexing restrictions remain intact: noindex controls are preserved, Twitterbot is allowed, and Googlebot and Bingbot remain blocked. Card rendering is verified for the tested `www` share URL; earlier apex links and existing posts are not promised a retroactive card refresh.

## Preview 09

Adds “What is mind-body syndrome?” dated 6 December 2026 as the newest article, using the approved existing Juliet portrait. Home retains its latest-three article layout and Articles includes all five entries, preserving the earlier published article and all three labelled placeholders. The new article links four public primary health sources under Further reading.

The article renderer now supports an optional references array, escapes link text and URLs, and validates public absolute HTTPS links while rejecting private Notion sources, credential-bearing signed links and local addresses. Missing or empty references leave the four existing article bodies and cards unchanged. Private source material, Editorial notes and review artifacts are excluded from the public source and release.

Build/content checks, focused reference-rendering checks and desktop/390px mobile reading review pass. The existing `www` social-image host, noindex controls, crawler permissions and five-minute public robots policy remain in place. Release `2026-12-06-preview-09` was published to SiteGround and verified over HTTPS on 6 December 2026. Live checks confirmed the complete new article, byline/date and four primary references, its first position on Home and Articles, all four prior article bodies, the portrait hash and the public robots policy.

The official X Card Validator successfully fetched the [clean `www` article URL](https://www.julietskidelsky.com/blog/what-is-mind-body-syndrome/), found 22 meta tags and reported “Card loaded successfully” without warnings. In a new X composer, that link automatically displayed the large Juliet portrait and the correct title, “What is mind-body syndrome? | Juliet Skidelsky.” The test link and card were cleared and the empty composer closed without publishing a post.

## Preview 10

Replaces the mind-body syndrome article’s portrait with an original generated image of a hand brushing sunlit meadow grasses in soft golden and sage tones. The same image appears in that article’s Home and Articles cards and its Open Graph/X metadata. The public asset is `assets/mind-body-sunlit-grasses.jpg`, an RGB JPEG measuring 1672 × 941 pixels. Article text, the four primary references, dates, the other article records and their images are unchanged.

Build/content checks pass. Focused local visual review confirms that the hand and grasses remain visible in the 10:7 card crop and the natural-ratio article image fits the existing layout and palette. The existing `www` social-image host, noindex controls, crawler permissions and five-minute public robots policy are preserved. Only the approved JPEG is included; generation originals, prompts and private mood references are excluded from the website source and release. Release `2026-12-06-preview-10` was published to SiteGround and verified over HTTPS on 6 December 2026. Four focused live checks confirmed the new article hero, Home and Articles thumbnails, exact public JPEG bytes, alt text and `www` social metadata, with the article prose unchanged.

The official X Card Validator accepted both the clean article URL and the [refreshed sharing URL](https://www.julietskidelsky.com/blog/what-is-mind-body-syndrome/?share=meadow-10), finding 22 meta tags with no warnings. The X composer still showed its cached Juliet portrait for the clean URL. The refreshed URL automatically displayed the new large hand-and-grasses card with the correct article title and alt text; this is the verified sharing URL for the updated image. The temporary test was cleared and the empty composer closed without publishing a post. An immediate refresh of X’s older clean-URL image cache is not claimed.

## Preview 11

Changes the shared footer credit to “Made with Love ♥” and separates it from Privacy with a 24px gap, padded divider and consistent mobile spacing. Article content, images, social metadata and indexing controls are unchanged apart from the release identifier.

Build/content checks pass. Local desktop and 390 × 844 mobile review verified the Privacy/credit grouping, divider and spacing with no horizontal overflow. Release `2026-12-06-preview-11` was published to SiteGround and verified over HTTPS on 6 December 2026. Three focused live checks confirmed the exact footer on Home and the mind-body syndrome article, full page HTML matching the release after Cloudflare email normalization, and the versioned CSS matching its manifest hash. Live desktop visual review also confirmed the spacing, divider and heart. Article content, images and social-card metadata remain unchanged.

## Preview 12

Shows one X glyph with an accessible link name, followed by a matching LinkedIn `in` icon. LinkedIn remains a non-link placeholder labelled “LinkedIn profile coming soon” until its profile URL is supplied. Shared square frames measure 34px in the top bar and 38px in the body/footer, with consistent mobile sizing. Article content, images, social-card metadata and the existing null LinkedIn URL are unchanged.

Build/content checks pass. Local desktop header/footer and 390 × 844 mobile review verified the matching icon pair with no horizontal overflow. Accessibility inspection confirmed the X link opens a new tab and LinkedIn is a labelled image rather than a link. Release `2026-12-06-preview-12` was published to SiteGround and verified over HTTPS on 6 December 2026. Three focused live checks confirmed Home and Contact match the packaged HTML after Cloudflare email normalization, every social component has one glyph-only X link and an unlinked LinkedIn placeholder, metadata matches the release, and the versioned CSS matches its manifest hash. Live Home header/footer and Contact-section visual/accessibility review also verified the matching frames, link destination and coming-soon label.

## Preview 13

Refines the generated meadow hand with slimmer, tapered fingers while preserving its composition, warm light and dreamy palette. The new public RGB JPEG, `assets/mind-body-sunlit-grasses-v2.jpg`, measures 1672 × 941 pixels. Only the mind-body syndrome article’s image path changes; its text, references, alt text and dimensions, and all other article records remain unchanged. The earlier public JPEG is retained for rollback.

Build/content checks pass. The updated path feeds the article hero, its Home/Articles thumbnails and its `www` Open Graph/X images. Existing footer/social icons, indexing controls and crawler permissions are unchanged. Working generation files, prompts and private references are excluded from the source and release. Release `2026-12-06-preview-13` was published to SiteGround and verified over HTTPS on 6 December 2026. Four focused live checks confirmed the exact v2 JPEG bytes, article hero and social metadata, unchanged article prose, and the new thumbnail in Home’s latest three and Articles’ five entries. Live article review and an independent before/after image comparison confirmed the slimmer fingers and preserved composition, natural appearance and mood.

The [verified v2 sharing URL](https://www.julietskidelsky.com/blog/what-is-mind-body-syndrome/?share=meadow-13) passed the official X Card Validator with 22 meta tags and no warnings. In an initially empty X composer, that link automatically displayed the refined v2 image as a large card with the correct article title. The test text/card were cleared and the composer closed without an attachment or published post. This verification applies to the `meadow-13` URL; the clean URL and older `meadow-10` cache states were not retested.

## Preview 14

Adds “Becoming a psychotherapist: training, standards and trust” by Juliet Skidelsky, dated 6 December 2026, with the approved warm study image. It appears first on Home and Articles; the two earlier published articles and all three labelled placeholders are preserved. The approved article prose is exported through the existing renderer, with its nine public source links under Further reading. The existing template supplies the article’s automatic large sharing card using the same image.

Build/content checks and focused article, ordering, reference-link and existing-content checks pass. Local desktop and 390px mobile review confirmed the reading layout, loaded image and no horizontal overflow. The approved PNG is retained in the Notion Media Library; an optimised RGB JPEG is included in source and release. Private sources, notes and generation files are excluded. The existing indexing and crawler policies remain intact. Release `2026-12-06-preview-14` was published to SiteGround and verified over HTTPS on 6 December 2026, after a verified recoverable backup at commit `43e477b7d1413563602e5e0cbbf79ea7d127bbee`. Seven live checks passed: exact new/prior article prose, nine reference links, the JPEG’s exact bytes, Home/Articles ordering and counts, and both hosts’ crawler policy. The SiteGround page cache was refreshed after transfer; the original holding page and certificate files remain intact.

The [clean article sharing URL](https://www.julietskidelsky.com/blog/becoming-a-psychotherapist-training-and-standards/) passed the official X Card Validator, which found 22 meta tags and loaded the card without warnings. In an initially empty X composer, the same URL automatically displayed the correct large study-image card and article title. The test text/card were cleared and the empty composer closed without a published post. The Blog record is Published/Succeeded with the approved image selected for both featured and social use; automatic Notion publishing remains disabled.

