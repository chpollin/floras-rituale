const DATA_URLS = {
  books: "./data/books.json",
  stories: "./data/stories.json",
  rituals: "./data/rituals.json",
};

const views = {
  shelf: document.querySelector("#shelf-view"),
  book: document.querySelector("#reader-view"),
  stories: document.querySelector("#stories-view"),
  rituals: document.querySelector("#rituals-view"),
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
  storyGallery: document.querySelector("#story-gallery"),
  ritualDefinition: document.querySelector("#ritual-definition"),
  ritualContent: document.querySelector("#ritual-content"),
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
  booksData: null,
  storiesData: null,
  ritualsData: null,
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
  return values
    .filter(Boolean)
    .map((value) => `<span class="tag">${escapeHtml(value)}</span>`)
    .join("");
}

function renderParagraphs(text) {
  return String(text)
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function renderShelf() {
  document.body.dataset.bookTheme = "neutral";
  elements.bookshelf.innerHTML = state.booksData.books
    .map(
      (book) => `
        <article class="book-card">
          <a
            class="book-card__link"
            href="#/book/${escapeHtml(book.id)}/cover"
            aria-labelledby="book-title-${escapeHtml(book.id)}"
            title="${escapeHtml(book.title)} öffnen"
          >
            <span class="book-card__cover-frame">
              <img class="book-card__cover" src="${escapeHtml(book.cover)}" alt="${escapeHtml(book.coverAlt)}" loading="lazy" decoding="async" />
            </span>
            <div class="book-card__body">
              <p class="book-card__variant">${escapeHtml(book.variantLabel)}</p>
              <dl class="book-card__facts">
                <div class="book-card__fact"><dt>Alter</dt><dd>Lesealter ${escapeHtml(book.targetAge || book.age)} · Flora ${escapeHtml(book.floraAge)} Jahre</dd></div>
                <div class="book-card__fact"><dt>Technik</dt><dd>${escapeHtml(book.visualStyle)}</dd></div>
                <div class="book-card__fact"><dt>Erzählstimme</dt><dd>${escapeHtml(book.narrativeVoice)}</dd></div>
              </dl>
              <h2 id="book-title-${escapeHtml(book.id)}">${escapeHtml(book.shortTitle)}</h2>
              <span class="book-card__description">${escapeHtml(book.description)}</span>
              <span class="book-card__excerpt">„${escapeHtml(book.excerpt)}“</span>
              <span class="book-card__cta">Buch öffnen <span aria-hidden="true">→</span></span>
            </div>
          </a>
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
  elements.readerKicker.textContent = `${book.variantLabel} · Lesealter ${book.targetAge || book.age} · Flora ${book.floraAge} Jahre`;
  elements.readerTitle.textContent = book.title;

  if (item.type === "cover") {
    elements.bookStage.innerHTML = `
      <div class="cover-stage">
        <img class="cover-stage__image" src="${escapeHtml(book.cover)}" alt="${escapeHtml(book.coverAlt)}" decoding="async" />
        <div class="cover-stage__copy">
          <div class="book-meta">${renderTags([book.age, book.visualStyle, book.narrativeVoice])}</div>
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
            <a class="text-link" href="#/stories">Vollständigen Geschichtenpfad lesen</a>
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

function renderStories() {
  document.body.dataset.bookTheme = "neutral";
  elements.storyGallery.innerHTML = state.storiesData.stories
    .map((story) => {
      const book = state.books.get(story.id);
      const preview = story.excerpt.split(/\n\s*\n/).slice(0, 2).join("\n\n");
      return `
        <article class="story-card">
          <div class="story-card__summary">
            <p class="eyebrow">${escapeHtml(book.variantLabel)}</p>
            <h2>${escapeHtml(story.title)}</h2>
            <p class="story-card__premise">${escapeHtml(story.premise)}</p>
            <dl class="story-card__axis">
              <div><dt>Floras Wunsch</dt><dd>${escapeHtml(story.desire)}</dd></div>
              <div><dt>Widerstand</dt><dd>${escapeHtml(story.resistance)}</dd></div>
              <div><dt>Wendepunkt</dt><dd>${escapeHtml(story.turningPoint)}</dd></div>
              <div><dt>Folge</dt><dd>${escapeHtml(story.consequence)}</dd></div>
            </dl>
          </div>
          <div class="story-card__detail">
            <div class="book-meta">${renderTags([`Lesealter ${story.age}`, `Flora ${story.floraAge} Jahre`, story.voice])}</div>
            <div class="story-card__sample">
              <h3>Leseprobe</h3>
              ${renderParagraphs(preview)}
            </div>
            <details>
              <summary>Vollständige Leseprobe</summary>
              <div class="reading-sample">${renderParagraphs(story.excerpt)}</div>
            </details>
            <details>
              <summary>Alle ${story.spreads.length} Doppelseiten</summary>
              <ol class="beat-list">
                ${story.spreads
                  .map(
                    (spread) => `
                      <li>
                        <div>
                          <h3>${escapeHtml(spread.title)}</h3>
                          ${spread.ritualIds.length ? `<div class="book-meta">${renderTags(spread.ritualIds.map((id) => state.stations.get(id)?.label || id))}</div>` : ""}
                          <p>${escapeHtml(spread.text)}</p>
                        </div>
                      </li>
                    `,
                  )
                  .join("")}
              </ol>
            </details>
            <details>
              <summary>Schreibregeln und kulturelle Grenzen</summary>
              <h3>Schreibregeln</h3>
              <ul>${story.writingRules.map((rule) => `<li>${escapeHtml(rule)}</li>`).join("")}</ul>
              <h3>Kulturelle Grenzen</h3>
              <ul>${story.culturalBoundaries.map((rule) => `<li>${escapeHtml(rule)}</li>`).join("")}</ul>
            </details>
            <a class="text-link" href="#/book/${escapeHtml(story.id)}/cover">Zum bebilderten Buch</a>
          </div>
        </article>
      `;
    })
    .join("");
  showView("stories");
}

function renderRituals() {
  document.body.dataset.bookTheme = "neutral";
  const data = state.ritualsData;
  elements.ritualDefinition.textContent = data.definition;
  elements.ritualContent.innerHTML = `
    <div class="ritual-layout">
      <section class="ritual-section ritual-panel" aria-labelledby="child-definition-title">
        <h2 id="child-definition-title">Für Kinder erklärt</h2>
        <p>${escapeHtml(data.childDefinition)}</p>
        <p><strong>Wichtige Grenze:</strong> ${escapeHtml(data.qualification)}</p>
      </section>
      <section class="ritual-section" aria-labelledby="distinction-title">
        <h2 id="distinction-title">Gewohnheit, Routine, Ritual, Tradition und Zeremonie</h2>
        <dl class="ritual-table">
          ${data.distinctions
            .map(
              (item) => `
                <div>
                  <dt>${escapeHtml(item.term)}</dt>
                  <dd>${escapeHtml(item.description)}</dd>
                  <dd><em>${escapeHtml(item.example)}</em></dd>
                </div>
              `,
            )
            .join("")}
        </dl>
      </section>
      <section class="ritual-section" aria-labelledby="types-title">
        <h2 id="types-title">Ritualtypen</h2>
        <p>Die Gruppen überlappen. Ein Laternenweg kann zugleich jahreszeitlich, gemeinschaftlich und ein Übergang sein.</p>
        <div class="ritual-grid">
          ${data.types
            .map(
              (type) => `
                <article class="ritual-panel">
                  <h3>${escapeHtml(type.name)}</h3>
                  <p>${escapeHtml(type.function)}</p>
                  <p><strong>Beispiele:</strong> ${escapeHtml(type.examples)}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
      <section class="ritual-section" aria-labelledby="dimensions-title">
        <h2 id="dimensions-title">Sechs zusätzliche Einordnungsachsen</h2>
        <ul>${data.dimensions.map((dimension) => `<li>${escapeHtml(dimension)}</li>`).join("")}</ul>
      </section>
      <section class="ritual-section" aria-labelledby="protocols-title">
        <h2 id="protocols-title">Sieben ausgearbeitete Ritualprotokolle</h2>
        <p>Jede Form nennt Anlass, Ablauf, Wahlmöglichkeiten und einen eindeutigen Ausstieg. Sie kann an die beteiligten Menschen und den konkreten Ort angepasst werden.</p>
        <div class="ritual-grid">
          ${data.stationProtocols
            .map(
              (protocol) => `
                <article class="ritual-panel">
                  <p class="eyebrow">${escapeHtml(state.stations.get(protocol.id)?.label || protocol.id)}</p>
                  <h3>${escapeHtml(protocol.name)}</h3>
                  <p>${escapeHtml(protocol.occasion)}</p>
                  <ol>${protocol.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
                  <p><strong>Wahl:</strong> ${escapeHtml(protocol.choice)}</p>
                  <p><strong>Ausstieg:</strong> ${escapeHtml(protocol.exit)}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
      <section class="ritual-section" aria-labelledby="cover-rituals-title">
        <h2 id="cover-rituals-title">Welche Rituale zeigt das neue Cover?</h2>
        <p>Die Zuordnung interpretiert sichtbare Motive im Zusammenhang mit den ausgearbeiteten Geschichten.</p>
        <div class="ritual-grid">
          ${data.coverMotifs
            .map(
              (item) => `
                <article class="ritual-panel">
                  <h3>${escapeHtml(item.motif)}</h3>
                  <p>${escapeHtml(item.action)}</p>
                  <p><strong>${escapeHtml(item.classification)}</strong></p>
                  <p>${escapeHtml(item.meaning)}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
      <section class="ritual-section ritual-panel" aria-labelledby="cultural-boundary-title">
        <h2 id="cultural-boundary-title">Kulturell gebundene Rituale</h2>
        <p>${escapeHtml(data.culturalBoundary)}</p>
      </section>
      <section class="ritual-section" aria-labelledby="sources-title">
        <h2 id="sources-title">Fachliche Quellen</h2>
        <ul class="source-list">
          ${data.sources
            .map(
              (source) => `<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a></li>`,
            )
            .join("")}
        </ul>
      </section>
    </div>
  `;
  showView("rituals");
}

function galleryAssets() {
  return state.booksData.books.flatMap((book) => [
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
            <div class="book-meta">${renderTags([asset.book.variantLabel, asset.book.visualStyle])}</div>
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
  if (!state.booksData) return;
  const [view = "shelf", first, second] = routeParts();
  if (view === "book") renderReader(first, second || "cover");
  else if (view === "stories") renderStories();
  else if (view === "rituals") renderRituals();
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
  state.booksData.books.forEach((book) => {
    elements.galleryFilter.add(new Option(`${book.variantLabel} · ${book.visualStyle}`, book.id));
  });
}

function bindEvents() {
  window.addEventListener("hashchange", renderRoute);
  document.addEventListener("click", (event) => {
    const imageTrigger = event.target.closest("[data-open-image]");
    const nextTrigger = event.target.closest("[data-reader-next]");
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

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.json();
}

async function initialise() {
  bindEvents();
  try {
    [state.booksData, state.storiesData, state.ritualsData] = await Promise.all(
      Object.values(DATA_URLS).map(fetchJson),
    );
    state.books = new Map(state.booksData.books.map((book) => [book.id, book]));
    state.stations = new Map(state.booksData.stations.map((station) => [station.id, station]));
    initialiseControls();
    renderRoute();
  } catch (error) {
    console.error("Project data could not be loaded.", error);
    showView("error");
  }
}

initialise();
