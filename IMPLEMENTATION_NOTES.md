# StoreWell Global LLC — brochure catalogue

## Current implementation

- Existing static HTML/CSS/JavaScript and GitHub Pages deployment are retained. No application dependencies, backend, CMS, framework migration, DNS changes or deployment-setting changes were introduced.
- Routes: `/`, `/products/`, `/kitchen/`, `/bath/`. Directory endpoints also accept `/products`, `/kitchen`, and `/bath` through the host's trailing-slash redirect.
- Main page shows the earliest six brochure entries. Dedicated pages initially show twelve. Show more reveals the next 24 matching entries, in order, and reports how many remain.
- Products navigation opens on mouse hover, explicit click, or its keyboard-operable toggle. Escape closes it. Mobile uses the toggle. The menu groups Bath and Kitchen collections and follows their first brochure appearance, with finishes grouped within their main collection.
- Kitchen and Bath in the main hero panel link to their own routes.
- Product enquiries from other routes carry the selected product/finish to the home-page email form. The existing honest mailto/copy fallback is retained. No email was sent during verification.

## Catalogue and source ordering

`public/products.json` holds 535 product/finish entries: 333 bathroom and 202 kitchen entries. Size options are grouped with their product families instead of creating a card for every dimension. `public/categories.json` holds 39 ordered collection records.

The user-provided Dazzle Brochure (May-2026) .pdf (52 scanned pages) is ordered first. The Perdiem Catalog-2021.pdf (27 scanned spreads) follows it. Within each PDF, product entries follow source-page order. Non-product cover/company/contact/contents pages were excluded. Text on scanned pages was read with Windows OCR and compared with rendered page overviews; source file, source page, source title and brochure order remain with every product.

Manufacturer names have been restored on product cards and enquiry selections at the user’s request. A Manufacturers we work with section presents the original Assess, Perdiem and Dazzle logos. No manufacturer contacts, brochure prices, certification claims, engineering promises or inferred delivery guarantees were added.

## Images and limitations

Manufacturer-image reuse was confirmed earlier by the user. Product images are extracted from the supplied scans and hosted locally as WebP files. Source references remain in the structured data; source PDFs are not deployed.

The leading Peragon collection has 11 individually checked product crops. For the remaining densely packed pages, cards use a clearly labelled **collection reference image showing several products**, with a link to open the larger range image. These are deliberately not represented as exact individual-product photos. Page layouts, OCR uncertainty and diagram-only entries make this safer than assigning a potentially mismatched crop. A future improvement can replace range-reference images with individually supplied manufacturer assets without changing the data model or routes.

Brochure label/price text was excluded or cleared from extracts. Original product imagery and proportions were retained. All catalogue image paths decode successfully. Current brochure image assets total approximately 4 MB, and product images are lazy-loaded. Old selected-range photography remains available in assets but is not used by the brochure catalogue.

## Validation

- JavaScript syntax check: `node --check public/script.js`.
- Git whitespace check: `git diff --check`.
- Data validation: unique IDs, category references, contiguous brochureOrder, page-order sorting, every local image path and image decoding.
- Headless Chrome desktop (1440px) and mobile (390px): home, Products, Kitchen and Bath routes; initial batches; Show more; category boundaries; first brochure collections; collection filter; hover/click/Escape menu; local image loading; hero links; enquiry preselection; no horizontal overflow.
- Separate browser check: Kitchen enquiry navigates to the home form with the selected item; a directly linked Regent collection selects and filters correctly.
- Rendered brochure overviews and focused desktop/mobile website previews inspected. Large source-page range references remain explicitly labelled.
- No package.json/build/lint scripts exist in this static project. Temporary OCR, PDF tools, renderings and QA helpers live under ignored `.preview/`, outside publication output.

## Preview and maintenance

Run `python -m http.server 4173 --bind 127.0.0.1 --directory public` and open http://127.0.0.1:4173/. Use HTTP so the JSON catalogue can load.

Edit product entries in `public/products.json`; edit menu ordering/names in `public/categories.json`. Shared behavior and styling live in `public/script.js` and `public/styles.css`. Header/footer markup is repeated across the four static HTML files; keep those in sync when editing navigation or contacts. Each route has its own title, description and canonical URL.

Publication uses the unchanged workflow `.github/workflows/pages.yml` on pushes to `main`. Validate the live routes, metadata, data files, representative images and deployment status after publishing.

## Manufacturer visibility and logos

Original logo assets are hosted in `public/assets/manufacturers/` and referenced, with provenance, in `public/manufacturers.json`. Perdiem and Dazzle are unchanged original website files; Assess is a straight native-resolution crop from the user-provided 2021 brochure, retaining original colours, lettering and proportions. CSS uses object-fit contain without recolouring or filters.

All 535 entries now carry manufacturer attribution. Kitchen attribution follows the left/right printed-page footer branding in the co-branded catalogue; the shared technical-reference entry retains Assess / Perdiem. Bathroom entries identify Dazzle. No authorized/exclusive-distributor claim was added. Product cards and email selections show this attribution. The section is on the home page and linked from every page’s header.

## Products navigation appearance

Removed the separate chevron button from all four headers at user request. Desktop opens categories on hover or keyboard focus; ArrowDown enters the menu and Escape closes it. Products remains a direct catalogue link. On mobile, the first tap opens the categories and a second tap follows the Products link; category links and View all products remain available. No arrow is drawn beside Products.

## Collection simplification

Product cards display just the manufacturer name, without the Manufacturer: prefix. Finish-specific Orlov, Fortune, Hope and Martin collections are merged into their main collection; the square-drainer outlet variant is likewise grouped under Square Floor Drainers. All 535 product/finish entries and their finish specifications remain intact and in brochure order. There are 39 menu/filter collections. Legacy finish-category URLs resolve through the aliases recorded in categories.json to their main collection.

## Manufacturer partnership introductions

The home page has a Let's work together invitation within the manufacturer section, immediately above Contact. Contact presents a choice between product enquiries and manufacturer introductions. It collects name, company/manufacturer, email, country/region, optional website, product range and partnership interests. The Open partnership email action prepares an encoded mailto draft addressed only to contact@storewellglobal.com, including a company-specific subject and all entered details. No backend submission, storage, automatic sending or file upload was added. Customers can attach catalogues/photos in their own email app.

Copy introduction includes recipient, subject and message. Clipboard denial shows an on-page selectable fallback. The original buyer quote form remains separate. Desktop and mobile browser checks passed for placement, disclosure, required fields, draft content/encoding, copy success and fallback, truthful status messages and overflow. No test email was sent.

## Contact choice and section placement

The manufacturer/logo section, including its partnership invitation, is directly before the Let’s talk requirements contact section, after About. Contact now asks whether the visitor is interested in products or is a manufacturer looking to work with StoreWell. Native radio controls switch between the separate buyer quote and manufacturer introduction forms, preserving entered values. Product enquiry buttons and Request a Quote explicitly select the buyer path; Introduce your products selects and focuses the manufacturer path. Both retain their existing email-draft/copy flows.

Desktop/mobile checks passed for actual DOM section order, default form, switching both ways, manufacturer draft fields, product preselection, CTA routing/focus and horizontal overflow. Visual review completed. No test emails were sent.

## Assess removal — January 1, 2027

Removed Assess from the visible manufacturer list, About/intro copy, manufacturer data and logo assets. Removed all 71 Assess entries and the one shared Assess / Perdiem entry rather than relabelling them. Current catalogue: 463 products (333 Dazzle, 130 Perdiem). Empty collections are omitted. Existing brochure-order sorting and manufacturer enquiry labels remain. Split-page reference images used by Perdiem entries were cropped to the Perdiem half so they do not continue to illustrate removed Assess ranges. Unreferenced brochure assets were removed from publication output. Historical import counts above describe the original import, not the reduced current range.

## Correction: restore kitchen range and curate Bath navigation — January 1, 2027

The user clarified that Assess products must remain, while its visible name/logo must be hidden. Restored all 72 previously removed entries and original brochure range images. Current catalogue is again 535 entries, with 202 kitchen and 333 bathroom entries. Assess-only products have a blank display manufacturer and no manufacturer line; original attribution is retained as sourceManufacturer metadata. Shared attribution displays Perdiem while retaining the original source metadata. Assess remains absent from the manufacturer section and logo assets.

public/navigation.json now controls the header menu independently of the complete catalogue filters. The Bath menu contains exactly the 22 names in the user’s screenshot, including the explicitly pictured Orlov/Fortune black and rose-gold links. Brochure-backed entries follow source-page order. Shelf combines the stainless-steel and glass-shelf ranges. Other brochure products remain browsable in the full catalogue. Creator, Opal, Ruby, Sapphire and Zircon were not present in the supplied brochures; they follow the brochure-backed entries in screenshot order and open a preselected product enquiry instead of inventing listings.

Finish links use collection plus finish query parameters; main collection links retain all finish variants. A version query on the shared script and catalogue JSON avoids reusing earlier browser-cached menu code. Local desktop/mobile browser checks passed for all 202 kitchen entries, hidden Assess labels/logo, exact Bath menu names, brochure ordering, finish filtering, no empty brand labels and overflow. All original image paths were restored from the pre-removal revision.

## Dazzle website image preference — January 1, 2027

Updated 232 of the 333 Dazzle product/finish entries to matching photos from dazzlebath.com. The other 101 keep their brochure image because no sufficiently clear website match was established. All 535 catalogue entries, product order, filters, manufacturer choices and kitchen data are preserved.

Relevant collection pages were inspected, including their product headings and displayed codes. Product and finish names were matched conservatively; generic headings were not used to infer unsupported materials. Examples of retained brochure cases include ambiguous Allanta dish labels, the Fortune Black dispenser entry whose website code/photo identifies a tumbler, and unavailable drainer/other specialty photos. Manufacturer caption associations were used even when asset filenames referenced a different collection; no matches were guessed from filenames alone.

Website files are locally hosted as proportion-preserving WebP assets under `public/assets/dazzle-web/`. Each matched entry records imageSourceUrl, imageSourcePage, imageSourceHeading, imageSourceDetails and imageRetrievedOn. The user confirmed photo reuse. No remote hotlinks are used.

Every Dazzle entry preserves brochureImage, brochureImageScope and brochureImageAlt. Unmatched entries use those immediately. If a preferred website asset fails at runtime, the card tries its brochure image and identifies collection-range fallbacks honestly; if both fail, it shows the neutral placeholder. Existing source-page brochure references remain available.

Validation: all primary/fallback asset paths and decoded images checked; kitchen data compared unchanged against the previous commit; desktop/mobile Chrome checks passed for website image loading, brochure defaults, simulated preferred-image failure, simulated double failure, range fallback captions and overflow. A focused photo contact-sheet and desktop review were completed. JavaScript syntax and Git whitespace checks passed.

## Hardware-only scope and Austin contact address — January 1, 2027

Removed the architectural/curved-glass railing offering from all four public pages, including the hero panel, catalogue card/filter, enquiry option, footer, page titles, social descriptions and shared JavaScript. The site now describes kitchen, bathroom and furniture hardware supply. The hero’s third focus is furniture/cabinet/wardrobe fittings, linked to the existing wardrobe catalogue. Product data and photographs are unchanged.

All route headers now show Texas, United States, including mobile. Contact displays the user-provided address: 5900 Balcones Dr. Ste 100, Austin, TX 78731-4298, USA. It is labelled simply as an address; no warehouse/local-stock claim was added. The quote form includes Furniture Fittings as a general interest option.

Validation passed: no architectural/curved-glass/railing strings remain in public HTML, JavaScript or JSON; node syntax and Git whitespace checks; desktop/mobile browser checks of the visible header, address, contact-choice routing and form visibility; cross-page product enquiry and deep collection links. Temporary browser tests did not send emails.

## Contact email update — January 1, 2027

The public contact email is now storewellgloballlc@gmail.com. Updated visible contact links, product enquiry mailto recipients, manufacturer partnership drafts, no-JavaScript fallback links, copy-to-clipboard introductions, manual copy guidance and catalogue error messages. Historical references above describe earlier versions. No mailbox settings or DNS changes were made.
