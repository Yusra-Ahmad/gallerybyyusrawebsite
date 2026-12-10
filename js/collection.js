import { artworks, getArtworkCategoryName } from "./site-content.js?v=site-language-2026-12-10.1";
import {
  createArtworkCard,
  createCollectionUrl,
  getVisibleArtworks,
} from "./artwork-gallery.js?v=site-language-2026-12-10.1";
import { setupSiteNavigation } from "./site-nav.js";
import { isGerman, setupSiteLanguage, translate } from "./site-i18n.js?v=site-language-2026-12-10.1";

setupSiteLanguage();
const grid = document.querySelector("#collection-grid");
const filters = document.querySelector("#collection-filters");
const title = document.querySelector("#collection-title");
const description = document.querySelector("#collection-description");
const canonical = document.querySelector('link[rel="canonical"]');
const validCategories = new Set(["all", ...new Set(artworks.map((artwork) => artwork.category))]);
const categoryLabels = new Map([
  ["all", "Everything"],
  ["calligraphy", "Calligraphy"],
  ["quilling", "Quilling"],
  ["ink-art", "Ink art"],
  ["painting", "Painting"],
]);
const query = new URLSearchParams(window.location.search);
let category = query.get("category") || "all";

if (!validCategories.has(category)) {
  category = "all";
}

function updateUrl() {
  const url = createCollectionUrl(category);
  window.history.replaceState(null, "", url);
  canonical.href = new URL(url, "https://gallerybyyusra.com/").href;
}

function renderFilters() {
  filters.replaceChildren();

  categoryLabels.forEach((label, value) => {
    const filter = document.createElement("a");
    filter.className = "filter-button";
    filter.href = createCollectionUrl(value);
    filter.textContent = translate(label);
    if (value === category) {
      filter.classList.add("is-active");
      filter.setAttribute("aria-current", "page");
    }
    filters.append(filter);
  });
}

function renderCollection() {
  const visibleArtworks = getVisibleArtworks(artworks, category);
  updateUrl();

  const categoryName = category === "all" ? translate("Artwork collection") : getArtworkCategoryName(category);
  if (category === "all") {
    const firstLine = document.createElement("span");
    firstLine.textContent = translate("Find art that feels like ");
    const secondLine = document.createElement("em");
    secondLine.textContent = translate("home.");
    title.replaceChildren(firstLine, secondLine);
  } else {
    title.textContent = isGerman() ? `${categoryName} – Kunstwerke` : `${categoryName} artwork`;
  }
  description.textContent =
    category === "all"
      ? translate("Browse handmade calligraphy, quilling, alcohol ink art, and paintings.")
      : isGerman()
        ? `Entdecke handgefertigte ${categoryName} von Yusra.`
        : `Browse handmade ${categoryName} by Yusra.`;
  document.title = `${categoryName} | Gallery by Yusra`;

  grid.replaceChildren();
  visibleArtworks.forEach((artwork) => grid.append(createArtworkCard(artwork)));
  renderFilters();
}

setupSiteNavigation();
renderCollection();
