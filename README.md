# uskites
An online store for traditional Lahori kites, premium kite-flying accessories, and Basant essentials.

## Basant booking page

Static, dependency-free site. Open `index.html` directly in a browser or host it on any static host (Netlify, Vercel, GitHub Pages, cPanel).

### Build step (after every change)
The home page, product pages and sitemap are generated from `assets/js/config.js`:

```
node _build/build.js
```

This writes:

| File | What it is |
|---|---|
| `index.html` | Home page, built from `_build/index.template.html` with every `{{token}}` pre-filled (so Google, WhatsApp and Facebook previews see real text). **Edit the template, not `index.html`.** |
| `kites/index.html` | Collection page listing every product by category |
| `kites/<id>.html` | One SEO page per product: unique title & description, canonical, Open Graph, Product + Breadcrumb schema, specs, related kites |
| `sitemap.xml`, `robots.txt` | All pages with image entries; uses `siteUrl` |

Adding a product to `products[]` and rebuilding creates its page and sitemap entry; removing one deletes its page. The product `id` becomes the URL (`/kites/<id>.html`), so keep it lowercase with dashes and avoid renaming it once live.

### Everything is edited in one file: `assets/js/config.js`

| Setting | What it controls |
|---|---|
| `basantYear` | Every "Basant 2027" on the page: title, meta tags, headings, FAQ, WhatsApp messages, schema |
| `basantDates`, `datesConfirmed` | Countdown, dates list, "tentative" note, Event schema (only added once confirmed) |
| `whatsappNumber`, `whatsappDisplay` | All order buttons (`wa.me` links with a pre-filled order message) |
| `licence.*` | Licence section, hero badge, footer, FAQ, schema. Put a scan in `assets/images/` and set `licence.image` |
| `pickupAddress`, `deliveryAreas`, `businessHours`, `city`, `siteUrl` | Contact, delivery / pickup copy and SEO |
| `categories[]` | Tabs, plus `singular` / `material` / `about` copy used on product pages |
| `products[]` | Product cards and pages. `price: null` shows "Best rate on WhatsApp"; set a number to show a price (this also enables price rich results in Google) |

### Product photos
Each product has `images.front` and `images.back`. Replace the placeholder SVGs in `assets/images/kites/` with real photos (ideally square-ish, ~800px WebP/JPG) and update the paths in `config.js`.

### Also update when you go live
- `siteUrl` in `config.js` must match the domain in `CNAME`, then rebuild.
- Submit `https://<your-domain>/sitemap.xml` in Google Search Console.
- Analytics (optional): add GA4 or a Meta Pixel to `<head>`. WhatsApp clicks are sent as `generate_lead` / `Lead` events automatically.
