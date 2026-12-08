# Gallery by Yusra

A small, static portfolio for Arabic calligraphy, quilling, ink art, painting, and creative workshops. It uses plain HTML, CSS, and JavaScript, so there is no database, package manager, or build step.

## Social sharing preview

The page uses Open Graph and Twitter Card metadata in `index.html` to show `assets/social-preview.jpg` when the site is shared. Keep this image at 1200 × 630 pixels and update its absolute URL in the metadata if the domain changes.

## Workshop and artwork pages

`team-workshops.html` is the dedicated page for Berlin team and group workshops. Its enquiry links point to the group Google Form. Artwork detail views use `artwork.html?slug=...`; each slug is derived from the artwork title in `js/site-content.js`.

`collection.html` displays the artwork collection with category filters and page navigation. The homepage shows three pieces at a time on larger screens and four on mobile. `sitemap.xml` lists the homepage, collection, group workshop page, and artwork detail URLs. When adding or removing artwork, update the corresponding sitemap entries. `robots.txt` points crawlers to the sitemap.

Current public workshop dates, venues, prices, and flyer images are in the `#upcoming-workshops` dialog in `index.html`. Visitors can open it from the workshop section; each flyer links to the workshop enquiry form. Update or remove dated listings as soon as a session has passed, and confirm availability and booking links before publishing.

The same static files can be served from a GitHub Pages project URL or a custom domain later.
