import { artworks, getArtworkCategoryName } from "./site-content.js?v=workshop-gallery-2026-12-09";
import {
  createArtworkCard,
  createCollectionUrl,
  getArtworkPageSize,
  getVisibleArtworks,
} from "./artwork-gallery.js?v=workshop-gallery-2026-12-09";
import { setupSiteNavigation } from "./site-nav.js";

const grid = document.querySelector("#collection-grid");
const filters = document.querySelector("#collection-filters");
const previous = document.querySelector("#collection-previous");
const next = document.querySelector("#collection-next");
const pageStatus = document.querySelector("#collection-page-status");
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
let page = Number.parseInt(query.get("page") || "1", 10);
const pageSizeQuery = window.matchMedia("(max-width: 700px)");

if (!validCategories.has(category)) {
  category = "all";
}

if (!Number.isInteger(page) || page < 1) {
  page = 1;
}

function updateUrl() {
  const updatedQuery = new URLSearchParams({ category, page: String(page) });
  const url = `collection.html?${updatedQuery}`;
  window.history.replaceState(null, "", url);
  canonical.href = new URL(url, "https://gallerybyyusra.com/").href;
}

function renderFilters() {
  filters.replaceChildren();

  categoryLabels.forEach((label, value) => {
    const filter = document.createElement("a");
    filter.className = "filter-button";
    filter.href = createCollectionUrl(value, 1);
    filter.textContent = label;
    if (value === category) {
      filter.classList.add("is-active");
      filter.setAttribute("aria-current", "page");
    }
    filters.append(filter);
  });
}

function renderCollection() {
  const visibleArtworks = getVisibleArtworks(artworks, category);
  const pageSize = getArtworkPageSize();
  const pageCount = Math.max(1, Math.ceil(visibleArtworks.length / pageSize));
  page = Math.min(page, pageCount);
  updateUrl();

  const categoryName = category === "all" ? "Artwork collection" : getArtworkCategoryName(category);
  const start = (page - 1) * pageSize;
  const pageArtworks = visibleArtworks.slice(start, start + pageSize);
  title.textContent = category === "all" ? "More artwork" : `${categoryName} artwork`;
  description.textContent =
    category === "all"
      ? "Browse handmade calligraphy, quilling, alcohol ink art, and paintings."
      : `Browse handmade ${categoryName} by Yusra.`;
  document.title = `${categoryName} — Page ${page} | Gallery by Yusra`;

  grid.replaceChildren();
  pageArtworks.forEach((artwork) => grid.append(createArtworkCard(artwork)));

  const hasPages = pageCount > 1;
  previous.hidden = !hasPages || page === 1;
  next.hidden = !hasPages || page === pageCount;
  previous.href = createCollectionUrl(category, page - 1);
  next.href = createCollectionUrl(category, page + 1);
  pageStatus.hidden = !hasPages;
  pageStatus.textContent = hasPages ? `Page ${page} of ${pageCount}` : "";
  renderFilters();
}

pageSizeQuery.addEventListener("change", renderCollection);
setupSiteNavigation();
renderCollection();
