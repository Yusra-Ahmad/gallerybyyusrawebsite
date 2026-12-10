import {
  artworks,
  contact,
  getArtworkCategoryName,
  getArtworkSlug,
} from "./site-content.js?v=site-language-2026-12-10.1";
import { setupSiteNavigation } from "./site-nav.js";
import { isGerman, localizedUrl, setupSiteLanguage, translate } from "./site-i18n.js?v=site-language-2026-12-10.1";

setupSiteLanguage();
const detail = document.querySelector("#artwork-detail");
const title = document.querySelector("#artwork-detail-title");
const image = document.querySelector("#artwork-detail-image");
const category = document.querySelector("#artwork-detail-category");
const status = document.querySelector("#artwork-detail-status");
const price = document.querySelector("#artwork-detail-price");
const description = document.querySelector("#artwork-detail-description");
const metadata = document.querySelector("#artwork-detail-metadata");
const inquiry = document.querySelector("#artwork-detail-inquiry");
const inquiryNote = document.querySelector("#artwork-detail-note");
const canonical = document.querySelector('link[rel="canonical"]');
const descriptionMeta = document.querySelector('meta[name="description"]');
const openGraphUrl = document.querySelector('meta[property="og:url"]');
const openGraphTitle = document.querySelector('meta[property="og:title"]');
const openGraphDescription = document.querySelector('meta[property="og:description"]');
const openGraphImage = document.querySelector('meta[property="og:image"]');
const openGraphImageAlt = document.querySelector('meta[property="og:image:alt"]');
const twitterTitle = document.querySelector('meta[name="twitter:title"]');
const twitterDescription = document.querySelector('meta[name="twitter:description"]');
const twitterImage = document.querySelector('meta[name="twitter:image"]');
const notFound = document.querySelector("#artwork-not-found");
const homeUrl = "https://gallerybyyusra.com/";

function setMetaContent(element, value) {
  if (element instanceof HTMLMetaElement) {
    element.content = value;
  }
}

function renderNotFound() {
  detail.hidden = true;
  notFound.hidden = false;
  document.title = isGerman()
    ? "Kunstwerk nicht gefunden — Gallery by Yusra"
    : "Artwork not found — Gallery by Yusra";
  descriptionMeta.content = translate("Explore handmade artwork by Gallery by Yusra in Berlin.");
  canonical.href = new URL(localizedUrl("artwork.html"), homeUrl).href;
  setMetaContent(openGraphUrl, canonical.href);
  setMetaContent(openGraphTitle, document.title);
  setMetaContent(openGraphDescription, descriptionMeta.content);
  setMetaContent(twitterTitle, document.title);
  setMetaContent(twitterDescription, descriptionMeta.content);
  document.querySelector('meta[name="robots"]').content = "noindex,follow";
}

function renderArtwork(artwork) {
  const name = translate(artwork.title || artwork.description || artwork.alt);
  const categoryName = getArtworkCategoryName(artwork.category);
  const pageDescription = isGerman()
    ? `${name} — handgefertigte ${categoryName} von Yusra in Berlin. Frage nach diesem Originalkunstwerk.`
    : `${name} — handmade ${categoryName} by Yusra in Berlin. Enquire about this original artwork.`;
  const canonicalUrl = new URL(localizedUrl(
    `artwork.html?slug=${encodeURIComponent(getArtworkSlug(artwork))}`,
  ), homeUrl).href;
  const currentStatus = artwork.status || "enquire";

  title.textContent = name;
  image.src = artwork.image;
  image.alt = translate(artwork.alt);
  category.textContent = categoryName;
  status.textContent =
    translate(currentStatus === "available" ? "Available" : currentStatus === "sold" ? "Sold" : "Enquire");
  status.dataset.status = currentStatus;
  price.textContent =
    currentStatus === "sold"
      ? translate("Custom order · price on request")
      : typeof artwork.price === "number"
        ? new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(artwork.price)
        : translate("Price on request");
  description.textContent = translate(artwork.description || artwork.alt);
  metadata.replaceChildren();

  const facts = [
    [translate("Medium"), artwork.medium],
    [translate("Size"), artwork.size],
  ].filter((fact) => fact[1]);

  facts.forEach(([label, value]) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const definition = document.createElement("dd");
    term.textContent = label;
    definition.textContent = value;
    row.append(term, definition);
    metadata.append(row);
  });

  inquiry.href = contact.instagramUrl || "./#contact";
  inquiry.target = contact.instagramUrl ? "_blank" : "_self";
  inquiry.rel = contact.instagramUrl ? "noopener noreferrer" : "";
  inquiry.textContent =
    currentStatus === "sold"
      ? translate("Ask about a similar piece")
      : currentStatus === "available"
        ? translate("Ask about buying")
        : translate("Ask about availability");
  inquiry.setAttribute("aria-label", `${inquiry.textContent}: ${name}`);
  inquiryNote.textContent =
    currentStatus === "sold"
      ? translate("Message me on Instagram with the artwork title to ask about a similar piece, pricing, and delivery or collection options.")
      : translate("Message me on Instagram with the artwork title to ask about its price, availability, and delivery or collection options.");

  document.title = isGerman()
    ? `${name} — Handgefertigte ${categoryName} | Gallery by Yusra`
    : `${name} — Handmade ${categoryName} | Gallery by Yusra`;
  canonical.href = canonicalUrl;
  setMetaContent(descriptionMeta, pageDescription);
  setMetaContent(openGraphUrl, canonicalUrl);
  setMetaContent(openGraphTitle, document.title);
  setMetaContent(openGraphDescription, pageDescription);
  const absoluteImageUrl = new URL(artwork.image, homeUrl).href;
  setMetaContent(openGraphImage, absoluteImageUrl);
  setMetaContent(openGraphImageAlt, translate(artwork.alt));
  setMetaContent(twitterTitle, document.title);
  setMetaContent(twitterDescription, pageDescription);
  setMetaContent(twitterImage, absoluteImageUrl);
  notFound.hidden = true;
  detail.hidden = false;
}

setupSiteNavigation();
const slug = new URLSearchParams(window.location.search).get("slug");
const artwork = artworks.find((item) => getArtworkSlug(item) === slug);

if (artwork) {
  renderArtwork(artwork);
} else {
  renderNotFound();
}
