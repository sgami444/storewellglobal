# StoreWell Global LLC catalogue

Updated December 31, 2026. The user authorized publication of the catalogue and requested removal of the keyboard skip link. The link and its styles were removed. Deployment uses the unchanged GitHub Pages workflow; no DNS or repository-settings changes are required.

## Completed

- Retained the dependency-free HTML/CSS/JavaScript stack, warm ivory/copper branding, domain metadata, favicon, and existing GitHub Pages workflow publishing `public/`.
- Added responsive navigation, architectural hero, selected catalogue, four category filters, project-specific curved-glass enquiry, custom-order process, About, and quote form.
- Fourteen verified representative entries: seven Assess India kitchen/storage/drawer families (including pull-out baskets and wardrobe accessories) and seven Dazzle Bath Emerald bathroom accessories. This is explicitly a selected range.
- All product data lives in `public/products.json`, including source URLs, verified finish information where supported, image paths, enquiry types, and verification date. No grades, dimensions, prices, stock or distributor-status claims were inferred.
- Updated public telephone to +1 (951) 213-1542 and retained contact@storewellglobal.com.
- Product and railings buttons preselect the enquiry interest. Required fields use browser validation. The form opens an encoded email draft; it does not submit or store data. Copy enquiry supports both clipboard and an on-page selectable fallback. Drawings can be attached by the customer in their email application.

## Source verification and assets

The web reader could not retrieve Assess, but direct HTTPS retrieval succeeded. Relevant pages were inspected without crawling the full site:

- https://www.assessindia.com/product.php?cat_id=1 — kitchen families
- https://www.assessindia.com/product.php?cat_id=5 — tandem-box families
- https://www.assessindia.com/product.php?cat_id=4 — wardrobe accessories
- https://www.assessindia.com/product_detail.php?sub_id=6 — wire baskets and pull-outs
- https://dazzlebath.com/emerald/ — named bathroom accessories and glossy finish

Assess homepage template copy and unrelated claims were excluded. Detailed source references remain with each entry. Kitchen material grades/finishes are omitted because the inspected descriptions do not establish them per product.

Photo update: user confirmed manufacturer-photo reuse on December 31, 2026. All 14 products now have matching locally hosted JPEG photos under `public/assets/products/`. Each source URL, descriptive alt text and permission confirmation is recorded in `products.json`. Original proportions are preserved with object-fit contain; neutral category placeholders remain only as an unavailable-image fallback. Source JPEGs are small (17–80 KB each, approximately 0.7 MB total), so no lossy recompression or extra image tooling was needed. No remote hotlinks are used. Dazzle’s Emerald page explicitly maps its towel-rack entry to the file named eureka-img-2-new.jpg; this source mapping was retained rather than guessing from filenames.

## Validation

- `node --check public/script.js`: passed.
- `git diff --check`: passed after removing trailing blank line.
- Existing project has no package.json, build command, or lint configuration; no dependencies or test framework added.
- Headless Chrome checks at 1440px, 390px, and 320px: catalogue loading, all category filters, selected product/railings enquiry, form-detail composition, clipboard success and denied-access fallback, telephone/email links, product image slots (initial placeholder checks; followed by all 14 real-image load checks), mobile menu open/close, keyboard skip link, and absence of horizontal overflow passed.
- One focused desktop/mobile screenshot review completed. Local QA files/screenshots remain ignored under `.preview/`; they are not part of the deployed website.
- Actual mail-client delivery was not tested; no enquiry was sent. Browser-specific mailto limits can vary, so buyers have the copy option.

## Preview and remaining steps

Run `python -m http.server 4173 --bind 127.0.0.1 --directory public`, then open http://127.0.0.1:4173/. Use HTTP rather than opening index.html directly because the catalogue loads JSON with fetch.

The main H1, wordmarks, page title and company mentions now read StoreWell Global LLC, per user instruction. Review copy, product selection, and supplied company details. Publication is now authorized. A push to main triggers the unchanged GitHub Pages workflow. No backend is required for the present email flow; a real submission service would be a separate future decision.

## Publication validation

The skip link was removed at user request; semantic landmarks, labelled navigation, and visible keyboard-focus styles remain. JavaScript syntax, product JSON and all 14 local image paths were checked before publication. Earlier desktop/mobile functional checks passed before this narrow removal.

## Manufacturer-name presentation update

At user request, manufacturer names are omitted from product tiles, image alt text, catalogue/About copy, enquiry preselection and the product dropdown. Category labels replace the tile manufacturer labels. The manufacturer and source fields remain in product data for provenance and maintenance; these static data files are still publicly accessible. Photos, product names, product identities and sources are unchanged.
