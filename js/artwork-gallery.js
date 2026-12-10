import { contact, getArtworkCategoryName, getArtworkSlug } from "./site-content.js?v=site-language-2026-12-10.1";
import { isGerman, localizedUrl, translate } from "./site-i18n.js?v=site-language-2026-12-10.1";

export function getArtworkPageSize() {
  return window.matchMedia("(max-width: 700px)").matches ? 4 : 3;
}

export function getVisibleArtworks(artworks, category = "all") {
  const visibleArtworks =
    category === "all" ? artworks : artworks.filter((artwork) => artwork.category === category);

  if (category !== "all") {
    return visibleArtworks;
  }

  return [
    ...visibleArtworks.filter((artwork) => artwork.featured),
    ...visibleArtworks.filter((artwork) => !artwork.featured),
  ];
}

export function createCollectionUrl(category) {
  const params = new URLSearchParams({ category });
  if (isGerman()) {
    params.set("lang", "de");
  }
  return localizedUrl(`collection.html?${params}`);
}

export function createArtworkCard(artwork) {
  const card = document.createElement("article");
  card.className = "artwork-card";
  card.dataset.category = artwork.category;
  const status = artwork.status || "enquire";
  card.dataset.status = status;

  const imageWrap = document.createElement("a");
  imageWrap.className = "artwork-image-wrap";
  imageWrap.href = localizedUrl(`artwork.html?slug=${encodeURIComponent(getArtworkSlug(artwork))}`);
  imageWrap.setAttribute("aria-label", translate(`View details for ${artwork.title || artwork.alt}`));

  const image = document.createElement("img");
  image.className = "artwork-image";
  image.src = artwork.image;
  image.alt = translate(artwork.alt);
  image.loading = "lazy";
  image.decoding = "async";
  imageWrap.append(image);
  card.append(imageWrap);

  const details = document.createElement("div");
  details.className = "artwork-card-details";

  const categoryLabel = document.createElement("p");
  categoryLabel.className = "artwork-category-label";
  categoryLabel.textContent = getArtworkCategoryName(artwork.category);

  const statusBadge = document.createElement("span");
  statusBadge.className = "artwork-status";
  statusBadge.textContent =
    translate(status === "available" ? "Available" : status === "sold" ? "Sold" : "Enquire");

  const title = document.createElement("h3");
  title.textContent = translate(artwork.title || artwork.description || "");

  const price = document.createElement("p");
  price.className = "artwork-price";
  price.textContent =
    status === "sold"
      ? translate("Custom order · price on request")
      : typeof artwork.price === "number"
        ? new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(artwork.price)
        : translate("Price on request");

  details.append(categoryLabel, statusBadge, title, price);

  const metadata = [artwork.medium, artwork.size].filter(Boolean);
  if (metadata.length > 0) {
    const meta = document.createElement("p");
    meta.className = "artwork-meta";
    meta.textContent = metadata.join(" · ");
    details.append(meta);
  }

  const detailLink = document.createElement("a");
  detailLink.className = "artwork-inquiry";
  detailLink.href = localizedUrl(`artwork.html?slug=${encodeURIComponent(getArtworkSlug(artwork))}`);
  detailLink.textContent = translate("View details");
  details.append(detailLink);

  const contactLink = document.createElement("a");
  contactLink.className = "artwork-inquiry artwork-contact-link";
  contactLink.href = contact.instagramUrl || "#contact";
  if (contact.instagramUrl) {
    contactLink.target = "_blank";
    contactLink.rel = "noopener noreferrer";
  }
  contactLink.textContent =
    status === "sold"
      ? translate("Order a similar piece")
      : status === "available"
        ? translate("Ask to buy")
        : translate("Ask about this piece");
  const actionLabel = status === "sold"
    ? isGerman()
      ? `Ein ähnliches Werk wie ${title.textContent} anfragen`
      : `Order a similar piece like ${title.textContent}`
    : status === "available"
      ? `${translate("Ask to buy")}: ${title.textContent}`
      : `${translate("Ask about this piece")}: ${title.textContent}`;
  contactLink.setAttribute("aria-label", actionLabel);
  details.append(contactLink);
  card.append(details);

  return card;
}
