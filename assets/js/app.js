const DATA_URL = "./data/books.json";

const views = {
  shelf: document.querySelector("#shelf-view"),
  book: document.querySelector("#reader-view"),
  gallery: document.querySelector("#gallery-view"),
  error: document.querySelector("#error-view"),
};

const elements = {
  bookshelf: document.querySelector("#bookshelf"),
  bookStage: document.querySelector("#book-stage"),
  readerTitle: document.querySelector("#reader-title"),
  readerKicker: document.querySelector("#reader-kicker"),
  previousPage: document.querySelector("#previous-page"),
  nextPage: document.querySelector("#next-page"),
  pagePosition: document.querySelector("#page-position"),
  galleryFilter: document.querySelector("#gallery-filter"),
  galleryGrid: document.querySelector("#gallery-grid"),
  dialog: document.querySelector("#image-dialog"),
  dialogClose: document.querySelector("#dialog-close"),
  dialogKicker: document.querySelector("#dialog-kicker"),
  dialogTitle: document.querySelector("#dialog-title"),
  dialogImage: document.querySelector("#dialog-image"),
  dialogCaption: document.querySelector("#dialog-caption"),
};

const state = {
  data: null,
  books: new Map(),
  stations: new Map(),
};

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function routeParts() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  return raw ? raw.split("/").filter(Boolean).map(decodeURIComponent) : ["shelf"];
}

function navigate(path) {
  window.location.hash = `#/${path}`;
}

function showView(name) {
  Object.entries(views).forEach(([key, view]) => {
    view.hidden = key !== name;
  });

  const activeSection = name === "book" ? "shelf" : name;
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === activeSection) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function renderTags(values) {
  return values.map((value) => `<span class="tag">${escapeHtml(value)}</span>`).join("");
}

function renderShelf() {
  document.body.dataset.bookTheme = "neutral";
  elements.bookshelf.innerHTML = state.data.books
    .map(
      (book) => `
        <article class="book-card">
          <button
            class="book-card__cover-button"
            type="button"
            data-open-book="${escapeHtml(book.id)}"
            aria-label="${escapeHtml(book.title)} öffnen"
          >
            <img class="book-card__cover" src="${escapeHtml(book.cover)}" alt="${escapeHtml(book.coverAlt)}" loading="lazy" decoding="async" />
          </button>
          <div class="book-card__body">
            <div class="book-card__meta">${renderTags([book.age, book.visualStyle])}</div>
            <h2>${escapeHtml(book.title)}</h2>
            <p>${escapeHtml(book.description)}</p>
            <p class="book-card__excerpt">„${escapeHtml(book.excerpt)}“</p>
            <div class="button-row">
              <button class="button button--primary" type="button" data-open-book="${escapeHtml(book.id)}">
                Buch öffnen <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
  showView("shelf");
}

function readerItems(book) {
  return [{ id: "cover", type: "cover" }, ...book.spreads.map((spread) => ({ ...spread, type: "spread" }))];
}

function renderReader(bookId, requestedItemId = "cover") {
  const book = state.books.get(bookId);
  if (!book) {
    navigate("shelf");
    return;
  }

  const items = readerItems(book);
  let index = items.findIndex((item) => item.id === requestedItemId);
  if (index < 0) index = 0;
  const item = items[index];

  document.body.dataset.bookTheme = book.theme;
  elements.readerKicker.textContent = `${book.age} · ${book.visualStyle}`;
  elements.readerTitle.textContent = book.title;

  if (item.type === "cover") {
    elements.bookStage.innerHTML = `
      <div class="cover-stage">
        <img class="cover-stage__image" src="${escapeHtml(book.cover)}" alt="${escapeHtml(book.coverAlt)}" decoding="async" />
        <div class="cover-stage__copy">
          <div class="book-meta">${renderTags([book.age, book.visualStyle, book.writingStyle])}</div>
          <h2>${escapeHtml(book.title)}</h2>
          <p class="cover-stage__description">${escapeHtml(book.description)}</p>
          <p class="book-card__excerpt">„${escapeHtml(book.excerpt)}“</p>
          <div class="button-row">
            <button class="button button--primary" type="button" data-reader-next>
              Erste Doppelseite <span aria-hidden="true">→</span>
            </button>
            <button
              class="button button--quiet"
              type="button"
              data-open-image="${escapeHtml(book.cover)}"
              data-image-title="${escapeHtml(book.title)}"
              data-image-kicker="Cover"
              data-image-caption="${escapeHtml(book.coverAlt)}"
            >
              Cover groß ansehen
            </button>
          </div>
        </div>
      </div>
    `;
  } else {
    const stations = item.stationIds.map((id) => state.stations.get(id)).filter(Boolean);
    elements.bookStage.innerHTML = `
      <div class="spread-stage">
        <div class="spread-stage__heading">
          <h2>${escapeHtml(item.heading)}</h2>
          <ul class="station-list" aria-label="Rituale auf dieser Doppelseite">
            ${stations.map((station) => `<li><span class="tag">${escapeHtml(station.label)}</span></li>`).join("")}
          </ul>
        </div>
        <button
          class="spread-stage__image-button"
          type="button"
          data-open-image="${escapeHtml(item.image)}"
          data-image-title="${escapeHtml(item.heading)}"
          data-image-kicker="${escapeHtml(book.shortTitle)}"
          data-image-caption="${escapeHtml(item.imageAlt)}"
          aria-label="Illustration ${escapeHtml(item.heading)} groß ansehen"
        >
          <img class="spread-stage__image" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt)}" decoding="async" />
        </button>
        <div class="spread-copy">
          <section class="page-copy">
            <h3>${escapeHtml(item.leftTitle)}</h3>
            <p>${escapeHtml(item.leftText)}</p>
          </section>
          <section class="page-copy">
            <h3>${escapeHtml(item.rightTitle)}</h3>
            <p>${escapeHtml(item.rightText)}</p>
          </section>
        </div>
      </div>
    `;
  }

  elements.previousPage.disabled = index === 0;
  elements.nextPage.disabled = index === items.length - 1;
  elements.pagePosition.textContent = index === 0 ? "Cover" : `Doppelseite ${index} von ${items.length - 1}`;
  elements.previousPage.dataset.destination = index > 0 ? `book/${book.id}/${items[index - 1].id}` : "";
  elements.nextPage.dataset.destination = index < items.length - 1 ? `book/${book.id}/${items[index + 1].id}` : "";
  showView("book");
}

function galleryAssets() {
  return state.data.books.flatMap((book) => [
    {
      book,
      id: "cover",
      title: "Cover",
      image: book.cover,
      alt: book.coverAlt,
      cover: true,
    },
    ...book.spreads.map((spread) => ({
      book,
      id: spread.id,
      title: spread.heading,
      image: spread.image,
      alt: spread.imageAlt,
      cover: false,
    })),
  ]);
}

function renderGallery(filter = elements.galleryFilter.value || "all") {
  document.body.dataset.bookTheme = "neutral";
  const assets = galleryAssets().filter((asset) => filter === "all" || asset.book.id === filter);
  elements.galleryGrid.innerHTML = assets
    .map(
      (asset) => `
        <article class="asset-card${asset.cover ? " asset-card--cover" : ""}">
          <button
            class="asset-card__button"
            type="button"
            data-open-image="${escapeHtml(asset.image)}"
            data-image-title="${escapeHtml(asset.title)}"
            data-image-kicker="${escapeHtml(asset.book.shortTitle)}"
            data-image-caption="${escapeHtml(asset.alt)}"
            aria-label="${escapeHtml(asset.title)} aus ${escapeHtml(asset.book.title)} groß ansehen"
          >
            <img class="asset-card__image" src="${escapeHtml(asset.image)}" alt="${escapeHtml(asset.alt)}" loading="lazy" decoding="async" />
          </button>
          <div class="asset-card__body">
            <div class="book-meta">${renderTags([asset.book.visualStyle])}</div>
            <h2>${escapeHtml(asset.title)}</h2>
            <p>${escapeHtml(asset.book.title)}</p>
            <a class="text-link" href="#/book/${escapeHtml(asset.book.id)}/${escapeHtml(asset.id)}">Im Buch öffnen</a>
          </div>
        </article>
      `,
    )
    .join("");
  showView("gallery");
}

function renderRoute() {
  if (!state.data) return;
  const [view = "shelf", first, second] = routeParts();
  if (view === "book") renderReader(first, second || "cover");
  else if (view === "gallery") renderGallery();
  else if (view === "shelf") renderShelf();
  else {
    navigate("shelf");
    return;
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function openImage(trigger) {
  elements.dialogKicker.textContent = trigger.dataset.imageKicker || "Bildansicht";
  elements.dialogTitle.textContent = trigger.dataset.imageTitle || "Illustration";
  elements.dialogImage.src = trigger.dataset.openImage;
  elements.dialogImage.alt = trigger.dataset.imageCaption || "";
  elements.dialogCaption.textContent = trigger.dataset.imageCaption || "";
  elements.dialog.showModal();
}

function initialiseControls() {
  state.data.books.forEach((book) => {
    elements.galleryFilter.add(new Option(book.visualStyle, book.id));
  });
}

function bindEvents() {
  window.addEventListener("hashchange", renderRoute);
  document.addEventListener("click", (event) => {
    const bookTrigger = event.target.closest("[data-open-book]");
    const imageTrigger = event.target.closest("[data-open-image]");
    const nextTrigger = event.target.closest("[data-reader-next]");
    if (bookTrigger) navigate(`book/${bookTrigger.dataset.openBook}/cover`);
    if (imageTrigger) openImage(imageTrigger);
    if (nextTrigger && elements.nextPage.dataset.destination) navigate(elements.nextPage.dataset.destination);
  });
  elements.previousPage.addEventListener("click", () => {
    if (elements.previousPage.dataset.destination) navigate(elements.previousPage.dataset.destination);
  });
  elements.nextPage.addEventListener("click", () => {
    if (elements.nextPage.dataset.destination) navigate(elements.nextPage.dataset.destination);
  });
  elements.galleryFilter.addEventListener("change", () => renderGallery(elements.galleryFilter.value));
  elements.dialogClose.addEventListener("click", () => elements.dialog.close());
  elements.dialog.addEventListener("click", (event) => {
    if (event.target === elements.dialog) elements.dialog.close();
  });
  document.addEventListener("keydown", (event) => {
    const editable = event.target.closest("input, select, textarea, [contenteditable]");
    if (editable || views.book.hidden || elements.dialog.open) return;
    if (event.key === "ArrowLeft") elements.previousPage.click();
    if (event.key === "ArrowRight") elements.nextPage.click();
  });
}

async function initialise() {
  bindEvents();
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.data = await response.json();
    state.books = new Map(state.data.books.map((book) => [book.id, book]));
    state.stations = new Map(state.data.stations.map((station) => [station.id, station]));
    initialiseControls();
    renderRoute();
  } catch (error) {
    console.error("Book data could not be loaded.", error);
    showView("error");
  }
}

initialise();
