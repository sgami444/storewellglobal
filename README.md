# StoreWell Global LLC

A B2B product catalogue and email-enquiry website for https://storewellglobal.com. Plain HTML, CSS, and JavaScript; no build, dependencies, or backend required.

## Preview locally

From this folder, run:

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory public
```

Open http://127.0.0.1:4173. Stop the server with Ctrl+C.

## Update the page

Edit `public/products.json` for catalogue entries and source references, `public/index.html` for page copy and contact details, `public/styles.css` for layout, and `public/script.js` for filters and enquiry behavior. All 14 selected products now use locally hosted manufacturer photos; reuse was confirmed by the user. Each image source and permission note is recorded with its product. Neutral placeholders remain as a fallback for unavailable images. To add approved imagery, put optimized files in `public/assets/` and set each product’s `image` field to its relative path. Images use `object-fit: contain`; a failed image falls back to the placeholder.

The form validates required fields, then opens a populated mailto draft. The visitor must send it from their own email app. Copy enquiry includes an on-page manual-copy fallback when clipboard access is denied. The site does not store or submit enquiries to a backend.

## Publish with GitHub Pages

Repository: https://github.com/sgami444/storewellglobal

Default website address: https://sgami444.github.io/storewellglobal/

In repository **Settings → Pages**, set the source to **GitHub Actions**. The workflow in `.github/workflows/pages.yml` publishes only `public/` on every push to `main`, or when run manually from the Actions tab. No build command or dependencies are required.

## Connect the GoDaddy domain when ready

First verify the default GitHub Pages address works. In repository **Settings → Pages → Custom domain**, save `storewellglobal.com` before updating DNS. Then in GoDaddy's DNS manager:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | sgami444.github.io |

Replace only conflicting website records for `@` and `www`. Leave nameservers and all email records (MX, SPF, DKIM, DMARC, autodiscover) unchanged. The domain currently has email MX records. Check for conflicting apex AAAA records or domain forwarding before switching. Use GoDaddy's default TTL.

After DNS verifies and GitHub issues the certificate, enable **Enforce HTTPS**. Verify the root domain, the `www` redirect, assets, and contact links. GitHub handles the `www` redirect when both domain variants point to Pages. With this Actions workflow, the custom domain is configured in GitHub settings; a source `CNAME` file is not required.

Only `public/` is published. The Austin, Texas distribution operation is planned and in development. No launch date, local inventory, or immediate delivery is promised. Domain setup and mailbox delivery are independent of the local page.

Publication of the catalogue revision was authorized by the user. Pushes to main publish through the existing GitHub Pages workflow. See `IMPLEMENTATION_NOTES.md` for verification and implementation details.

Official setup references: [GitHub Pages publishing](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Brochure catalogue routes

The site now has `/products/`, `/kitchen/` and `/bath/` pages. Kitchen and Bath in the hero panel link to those pages. All pages share `script.js`, `styles.css`, `products.json` and the ordered `categories.json` menu data. The home page starts with six products, route pages with twelve; Show more reveals another 24. Earlier brochure pages appear first, with the 2026 bath brochure before the 2021 kitchen catalogue.

Brochure assets live in `public/assets/brochures/`. Some cards intentionally show labelled collection-reference images rather than individual product photographs; the larger reference opens from the card. Every entry has source-file/page metadata. See IMPLEMENTATION_NOTES.md for import scope and image limitations.

Manufacturer names are visible on product cards and enquiry selections. The home-page Manufacturers we work with section shows the original Perdiem and Dazzle logos. Original files and source references are recorded in `public/manufacturers.json`; preserve logo colours and use `object-fit: contain` when updating their presentation.

Header menu links are curated in `public/navigation.json`, separately from the complete `products.json` catalogue and collection filters. Assess-sourced kitchen products remain available with their manufacturer name hidden; the manufacturer section displays only Perdiem and Dazzle. Brochure-absent menu collections use preselected enquiry links.

Dazzle product cards prefer matched manufacturer website photos stored in `public/assets/dazzle-web/`. Where no verified match exists, the brochure image remains the default. `brochureImage` retains the backup for each Dazzle entry; the shared script also tries it automatically if the preferred local image fails. Website image provenance is recorded with each matched entry in `products.json`.
