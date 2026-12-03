# julietskidelsky.com

Preliminary static website for Juliet Skidelsky Therapy, hosted on SiteGround at https://julietskidelsky.com.

The first design uses warm off-white, sage, muted sand and charcoal; serif headings; an original SVG room illustration and logo; and a supplied professional portrait. It contains Home, About, Articles, Contact and Privacy, plus a custom 404 page. There is no podcast.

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

- All pages include `noindex, nofollow, noarchive`. `robots.txt` disallows crawling and `.htaccess` adds an X-Robots-Tag. These are search indexing requests, not access restrictions.
- Newsletter subscriptions and Notion form submissions are not connected. The contact form validates its fields and opens an email draft; it does not submit data or show a false delivery confirmation.
- Articles are explicitly coming soon because no approved articles are available.
- Professional copy avoids unverified qualifications, accreditation, fees, availability and claims about outcomes.
- There are no analytics scripts, external fonts, third-party embedded media or browser storage.
- Automatic Notion publishing remains disabled and unconfigured. This release is a manual public design preview authorised by the site owner.

## Deployment and recovery

Upload the contents of `dist/` to the website's existing SiteGround `public_html` directory. Preserve `.well-known`, unrelated files and the existing `Default.html` holding page. The release adds an explicit `DirectoryIndex index.html Default.html` order.

Before uploading, verify the exact release is recoverable from the repository and its manifest. Check public HTTPS responses, routes, assets, robots and the X-Robots-Tag after transfer. Do not mark the CMS publisher as functional from a manual transfer.

For rollback to the initial holding page, rename this release's `index.html` so it is no longer a directory index; SiteGround's preserved `Default.html` then remains the fallback. Restore the versioned release files to return to this preview. Keep certificate-validation files unchanged. No DNS or email configuration changes are needed.

## Design refinement

Preview 02 centres the visitor, Juliet and the therapeutic relationship. The original room illustration remains in the hero, as requested. The room is an implicit reference for warmth and familiarity, not the subject of the copy or selling point. Repeated room/space hooks were removed from headlines, article and newsletter sections, About copy and metadata.
