# Amberwick Coffee & Bakery — fictional demo site

This is a **portfolio demo** built by [Grok Sites](https://gs-groksites.pages.dev) to show what a small-business website can look like.

**Amberwick Coffee & Bakery is a fictional business.** Lanewick is a fictional town. The address, phone number, email, hours, prices, tasting notes, and testimonials are samples for the demo only. Testimonials are labeled “Sample testimonial.”

Live demo: https://gs-demo-coffee.pages.dev
Cloudflare Pages project: `gs-demo-coffee`
GitHub: `groksites-client-demo-coffee`

Every page is `noindex, nofollow`. Do not present this shop as real.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, what to expect, featured drinks and pastry, beans teaser, sample testimonials, visit teaser, newsletter placeholder |
| `menu.html` | Coffee, tea, and pastries with **sample prices** clearly marked as demo |
| `about.html` | Shop story, our beans (sample tasting notes), the bakery |
| `visit.html` | Sample hours, fictional address, map placeholder (not a live map), contact form, newsletter |
| `404.html` | Custom not-found page (Cloudflare Pages serves it automatically) |
| `styles.css` | All styles. Colors are CSS variables in `:root` |
| `script.js` | Mobile menu, sample forms, order-ahead dialog, footer year, scroll reveal |
| `images/` | Generated photos, saved as optimized WebP |
| `favicon.svg`, `og-image.jpg` | Icon and 1200×630 social preview |

Preview locally: `python3 -m http.server 8982` then open http://127.0.0.1:8982/

## How to edit

- **Colors:** change the CSS variables at the top of `styles.css` (`--cream`, `--espresso`, `--terracotta`, and the rest).
- **Copy and hours:** edit the HTML page where the text appears. Hours are marked “Sample hours” on Home and Visit.
- **Menu and prices:** edit the lists in `menu.html`. Keep the “Sample menu and prices for this demo” notice unless a live client has confirmed real prices.
- **Address, phone, email:** replace `48 Millstone Lane`, `(555) 555-0104`, and `hello@amberwick.example.com` on `visit.html` and in the footer of every page. Phone is a `tel:+15555550104` link.
- **Photos:** replace files in `images/` (keep the same filenames, or update the `src` attributes). Prefer compressed WebP.
- **Contact and newsletter forms:** they are static. `script.js` shows a sample confirmation and sends nothing. Connect a form service before a real launch.
- **“Order ahead” button:** opens a placeholder dialog. Point it at a real ordering tool when there is one.
- **Fonts:** [Fraunces](https://fonts.google.com/specimen/Fraunces) for headings and [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) for body text, loaded from Google Fonts in each HTML file.

## Placeholders to replace for a real client

- Business name, city, and contact details
- Hours and menu prices (only after the client confirms them)
- Form backend and online ordering
- The map placeholder (a real embed, if the client wants one)
- Sample testimonials (use only real, approved quotes)
- `noindex` should stay on a demo; remove it only for a real launch (see the Grok Sites README pattern)

## Deploy (Cloudflare Pages)

Deploy only the site files (not `_preview/`, `.git`; README is optional):

```bash
tmp=$(mktemp -d)
cp *.html *.css *.js favicon.svg og-image.jpg "$tmp"
cp -R images "$tmp/images"
cd "$tmp" && mkdir -p node_modules/.cache
npx --yes wrangler@3 pages deploy . --project-name gs-demo-coffee --branch main --commit-dirty=true
```

Requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the environment.
