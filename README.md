# Gallery by Yusra

A small, static portfolio for Arabic calligraphy, quilling, ink art, painting, and creative workshops. It uses plain HTML, CSS, and JavaScript, so there is no database, package manager, or build step.

## Social sharing preview

The page uses Open Graph and Twitter Card metadata in `index.html` to show `assets/social-preview.jpg` when the site is shared. Keep this image at 1200 × 630 pixels and update its absolute URL in the metadata if the domain changes.

## Workshop and artwork pages

`team-workshops.html` presents public workshop registration and Berlin private/group booking options. Group enquiries point to the group Google Form. Artwork detail views use `artwork.html?slug=...`; each slug is derived from the artwork title in `js/site-content.js`.

Workshop offerings and their detail-page galleries are maintained in `js/site-content.js`; group-workshop cards are listed in `team-workshops.html`. Keep the two listings in sync when adding workshop activities.

`collection.html` displays every artwork in a responsive grid with category filters. The homepage shows three pieces at a time on larger screens and four on mobile. `sitemap.xml` lists the homepage, collection, group workshop page, and artwork detail URLs. When adding or removing artwork, update the corresponding sitemap entries. `robots.txt` points crawlers to the sitemap.

The homepage previews three workshops and links to the full activity list on `team-workshops.html`.

## Languages

The header language switch keeps visitors on the same page and adds `?lang=de` for German. English remains the default. The German view translates page content, navigation, artwork and workshop details, and the upcoming-event dialog. Event flyer artwork stays in its original English design, with dates and prices also available as readable page text.

`404.html` is the branded not-found page used by GitHub Pages. Keep it out of `sitemap.xml`; it is for visitors following a broken or outdated link.

Current public workshop dates, venues, prices, availability, and flyer images are maintained in the `#upcoming-workshops` dialog in `index.html`. Visitors can open it from the workshop section or the header's Upcoming dates link; each event has a registration link and a Google Calendar link. Availability is maintained manually with each event's `data-registration-status` value (`open` or `full`); full sessions hide their registration link. Past events are hidden automatically based on their start time, and the empty state appears when no upcoming sessions remain. Confirm event details and booking links before publishing.

The same static files can be served from a GitHub Pages project URL or a custom domain later.
