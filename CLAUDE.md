# Desert EZ Key Locksmith website

Static site for desertezkeylocksmith.com. `node build.mjs` writes `dist/`; GitHub Actions deploys it to GitHub Pages on every push and every Monday (that weekly run is what publishes future-dated blog posts).

## Python
Run scripts with `py`, never `python`/`python3` (those hit the Microsoft Store stub on this machine).
`py .claude/skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system -p "Desert EZ Key Locksmith"`

## Rules from the owner
- No prices anywhere on the site.
- Blue and white, affordable look. Logo navy, action blue, gold only for the "open now" dot and hero underline.
- Service area is only: Cabazon, Desert Hot Springs, Palm Springs, Cathedral City, Rancho Mirage, Thousand Palms, Palm Desert, Bermuda Dunes, La Quinta, Indio, Coachella.
- Hours: Sunday to Thursday, 7 AM to 7 PM. Never claim 24/7.
- Every city x service page must stay unique: its opening paragraph and local question live in `src/data/local-*.mjs`. Don't template-spin them.
- No invented reviews, years in business, or response times.

## Where things are
- `src/data/site.mjs` phone, license, email, hours (edit here)
- `src/data/services.mjs`, `cities.mjs`, `local-west|mid|east.mjs`, `posts.mjs`
- `src/lib/` layout, components, helpers; `src/assets/` CSS, JS, images
- `tools/images.py` converts `raw-photos/*.png` into WebP sizes
