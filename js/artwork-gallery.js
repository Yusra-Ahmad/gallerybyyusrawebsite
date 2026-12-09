import { contact, getArtworkCategoryName, getArtworkSlug } from "./site-content.js?v=workshop-gallery-2026-12-09";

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

export function createCollectionUrl(category, page) {
  const params = new URLSearchParams({ category, page: String(page) });
  return `collection.html?${params}`;
}

export function createArtworkCard(artwork) {
  const card = document.createElement("article");
  card.className = "artwork-card";
  card.dataset.category = artwork.category;
  const status = artwork.status || "enquire";
  card.dataset.status = status;

  const imageWrap = document.createElement("a");
  imageWrap.className = "artwork-image-wrap";
  imageWrap.href = `artwork.html?slug=${encodeURIComponent(getArtworkSlug(artwork))}`;
  imageWrap.setAttribute("aria-label", `View details for ${artwork.title || artwork.alt}`);

  const image = document.createElement("img");
  image.className = "artwork-image";
  image.src = artwork.image;
  image.alt = artwork.alt;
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
    status === "available" ? "Available" : status === "sold" ? "Sold" : "Enquire";

  const title = document.createElement("h3");
  title.textContent = artwork.title || artwork.description || "";

  const price = document.createElement("p");
  price.className = "artwork-price";
  price.textContent =
    status === "sold"
      ? "Custom order · price on request"
      : typeof artwork.price === "number"
        ? new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(artwork.price)
        : "Price on request";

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
  detailLink.href = `artwork.html?slug=${encodeURIComponent(getArtworkSlug(artwork))}`;
  detailLink.textContent = "View details";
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
      ? "Order a similar piece"
      : status === "available"
        ? "Ask to buy"
        : "Ask about this piece";
  contactLink.setAttribute(
    "aria-label",
    `${status === "sold" ? "Order a similar piece like" : status === "available" ? "Ask to buy" : "Ask about"} ${title.textContent}`,
  );
  details.append(contactLink);
  card.append(details);

  return card;
}
