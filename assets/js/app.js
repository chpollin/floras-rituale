const DATA_URLS = {
  books: "data/books.json",
  stories: "data/stories.json",
  rituals: "data/rituals.json",
};

const views = ["shelf", "book", "rituals", "error"];
const elements = {
  bookshelf: document.querySelector("#bookshelf"),
  bookStage: document.querySelector("#book-stage"),
  readerTitle: document.querySelector("#reader-title"),
  readerKicker: document.querySelector("#reader-kicker"),
  readerProgress: document.querySelector("#reader-progress"),
  readerPrevious: document.querySelector("#reader-previous"),
  readerNext: document.querySelector("#reader-next"),
  ritualDefinition: document.querySelector("#ritual-definition"),
  ritualContent: document.querySelector("#ritual-content"),
  imageDialog: document.querySelector("#image-dialog"),
  dialogImage: document.querySelector("#dialog-image"),
  dialogCaption: document.querySelector("#dialog-caption"),
  dialogClose: document.querySelector("#dialog-close"),
};

const state = {
  booksData: null,
  storiesData: null,
  ritualsData: null,
  books: new Map(),
  editions: new Map(),
  motifs: new Map(),
  stations: new Map(),
  stories: new Map(),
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
  const route = window.location.hash.replace(/^#\/?/, "");
  return route ? route.split("/").filter(Boolean) : ["shelf"];
}

function navigate(path) {
  window.location.hash = path.startsWith("#") ? path : `#/${path}`;
}

function showView(viewName) {
  views.forEach((name) => {
    const view = document.querySelector(`[data-view="${name}"]`);
    if (view) view.hidden = name !== viewName;
  });
  const activeRoute = viewName === "book" ? "shelf" : viewName;
  document.querySelectorAll("[data-route]").forEach((link) => {
    const active = link.dataset.route === activeRoute;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.querySelector("main")?.focus({ preventScroll: true });
}

function renderParagraphs(text = "") {
  return text
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replaceAll("\n", "<br>")}</p>`)
    .join("");
}

function iconSvg(name) {
  const icons = {
    age: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="3"></circle><circle cx="16.5" cy="7" r="2.5"></circle><path d="M3.5 19c.2-4 2-6 4.5-6s4.3 2 4.5 6M13 18.5c.2-3 1.5-4.7 3.7-4.7 2.1 0 3.4 1.7 3.8 4.7"></path></svg>',
    technique: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 18 9-13 6 4-9 12H4v-3Z"></path><path d="m13 5 6 4M4 18l6 3"></path></svg>',
    voice: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v10H9l-4 4V5Z"></path><path d="M9 9h6M9 12h4"></path></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v6M12 7.5v.2"></path></svg>',
  };
  return icons[name] || icons.info;
}

function metaIcon(name, label, visibleValue = "", focusable = true) {
  const tabIndex = focusable ? ' tabindex="0"' : "";
  return `<span class="meta-icon"${tabIndex} aria-label="${escapeHtml(label)}" data-tooltip="${escapeHtml(label)}" title="${escapeHtml(label)}">${iconSvg(name)}${visibleValue ? `<span>${escapeHtml(visibleValue)}</span>` : ""}</span>`;
}

function editionBook(edition) {
  return state.books.get(edition.bookId);
}

function renderShelf() {
  const groups = state.booksData.motifs.map((motif) => {
    const editions = state.booksData.editions.filter((edition) => edition.motifId === motif.id);
    const cards = editions.map((edition) => {
      const book = editionBook(edition);
      const variantLetter = edition.variantLabel.replace("Variante ", "");
      return `
        <article class="book-card">
          <a class="book-card__link" href="#/book/${escapeHtml(edition.id)}/cover" aria-label="${escapeHtml(`${edition.variantLabel}: ${book.title}. Lesealter ${book.targetAge}. Bildtechnik ${book.visualStyle}. Erzählstimme ${book.narrativeVoice}. Buch öffnen.`)}">
            <div class="book-card__cover-frame">
              <img src="${escapeHtml(edition.cover)}" alt="${escapeHtml(edition.coverAlt)}" loading="lazy" width="1024" height="1365">
              <span class="book-card__variant" aria-hidden="true">${escapeHtml(variantLetter)}</span>
            </div>
            <div class="book-card__icons" aria-label="Buchmerkmale">
              ${metaIcon("age", `Lesealter ${book.targetAge}, Flora ${book.floraAge} Jahre`, book.targetAge, false)}
              ${metaIcon("technique", `Bildtechnik: ${book.visualStyle}`, "", false)}
              ${metaIcon("voice", `Erzählstimme: ${book.narrativeVoice}`, "", false)}
            </div>
            <h3>${escapeHtml(book.title)}</h3>
            <p class="visually-hidden">${escapeHtml(book.description)}</p>
            <span class="book-card__cta">Im Buch blättern <span aria-hidden="true">→</span></span>
          </a>
        </article>`;
    }).join("");
    return `
      <section class="motif-family" aria-labelledby="motif-${escapeHtml(motif.id)}">
        <div class="motif-family__heading">
          <div>
            <p class="eyebrow">${escapeHtml(motif.label)}</p>
            <h2 id="motif-${escapeHtml(motif.id)}">${escapeHtml(motif.title)}</h2>
          </div>
          ${metaIcon("info", motif.tooltip)}
        </div>
        <div class="book-row">${cards}</div>
      </section>`;
  }).join("");
  elements.bookshelf.innerHTML = groups;
}

function readerItems(book) {
  return [
    { id: "cover", label: "Titelbild", kind: "cover" },
    { id: "rituale", label: "Rituale verstehen", kind: "ritual-map" },
    ...book.spreads.map((spread) => ({ ...spread, label: spread.heading, kind: "spread" })),
    { id: "leseprobe", label: "Vollständige Leseprobe", kind: "sample" },
    { id: "handlung", label: "Handlungsarchitektur", kind: "architecture" },
  ];
}

function stationExcerpt(book, stationId) {
  for (const spread of book.spreads) {
    if (spread.stationExcerpts?.[stationId]) return spread.stationExcerpts[stationId];
  }
  return "Diese Station wird in der vorliegenden Bildprobe noch nicht ausgeführt.";
}

function renderCover(edition, book) {
  return `
    <article class="cover-stage">
      <button class="cover-stage__image-button" type="button" data-open-image data-image="${escapeHtml(edition.cover)}" data-alt="${escapeHtml(edition.coverAlt)}" aria-label="Titelbild vergrößern">
        <img src="${escapeHtml(edition.cover)}" alt="${escapeHtml(edition.coverAlt)}" width="1024" height="1365">
      </button>
      <div class="cover-stage__copy">
        <p class="eyebrow">${escapeHtml(edition.variantLabel)} · ${escapeHtml(state.motifs.get(edition.motifId).label)}</p>
        <h2>${escapeHtml(book.title)}</h2>
        <div class="cover-stage__icons" aria-label="Buchmerkmale">
          ${metaIcon("age", `Lesealter ${book.targetAge}, Flora ${book.floraAge} Jahre`, book.targetAge)}
          ${metaIcon("technique", `Bildtechnik: ${book.visualStyle}`)}
          ${metaIcon("voice", `Erzählstimme: ${book.narrativeVoice}`)}
        </div>
        <p>${escapeHtml(book.description)}</p>
        <blockquote>${escapeHtml(book.excerpt)}</blockquote>
        <button class="text-action" type="button" data-reader-next>Rituale dieses Buchs ansehen <span aria-hidden="true">→</span></button>
      </div>
    </article>`;
}

function renderRitualMap(book) {
  const stations = state.booksData.stations.map((station, index) => `
    <li>
      <span class="ritual-map-list__number" aria-hidden="true">${index + 1}</span>
      <div>
        <h3>${escapeHtml(station.label)}</h3>
        <p>${escapeHtml(stationExcerpt(book, station.id))}</p>
        <p class="familiar-example"><strong>Aus dem Leben:</strong> ${escapeHtml(station.familiarExample)}</p>
      </div>
    </li>`).join("");
  return `
    <article class="book-text-page">
      <p class="eyebrow">Was ist hier ein Ritual?</p>
      <h2>Sieben wiedererkennbare Stationen</h2>
      <p>${escapeHtml(state.ritualsData.childDefinition)}</p>
      <p>${escapeHtml(state.ritualsData.childQualification)}</p>
      <ol class="ritual-map-list">${stations}</ol>
      <p><a class="text-link" href="#/rituals">Begriffe, kulturelle Beispiele und Quellen nachlesen <span aria-hidden="true">→</span></a></p>
    </article>`;
}

function renderSpread(spread) {
  return `
    <article class="spread">
      <button class="spread__image" type="button" data-open-image data-image="${escapeHtml(spread.image)}" data-alt="${escapeHtml(spread.imageAlt)}" aria-label="Illustration vergrößern">
        <img src="${escapeHtml(spread.image)}" alt="${escapeHtml(spread.imageAlt)}" width="1600" height="900">
      </button>
      <div class="spread__text">
        <section><h2>${escapeHtml(spread.leftTitle)}</h2><p>${escapeHtml(spread.leftText)}</p></section>
        <section><h2>${escapeHtml(spread.rightTitle)}</h2><p>${escapeHtml(spread.rightText)}</p></section>
      </div>
    </article>`;
}

function renderSample(story) {
  return `
    <article class="book-text-page reading-page">
      <p class="eyebrow">Leseprobe · ${escapeHtml(story.voice)}</p>
      <h2>${escapeHtml(story.title)}</h2>
      ${renderParagraphs(story.excerpt)}
    </article>`;
}

function renderArchitecture(story) {
  const beats = story.spreads.map((spread) => `
    <li>
      <span>${escapeHtml(String(spread.number).padStart(2, "0"))}</span>
      <div><h3>${escapeHtml(spread.title)}</h3><p>${escapeHtml(spread.text)}</p></div>
    </li>`).join("");
  return `
    <article class="book-text-page architecture-page">
      <p class="eyebrow">Vollständige Handlungsarchitektur</p>
      <h2>${escapeHtml(story.dramaturgy)}</h2>
      <p>${escapeHtml(story.premise)}</p>
      <dl class="story-compass">
        <div><dt>Floras Wunsch</dt><dd>${escapeHtml(story.desire)}</dd></div>
        <div><dt>Widerstand</dt><dd>${escapeHtml(story.resistance)}</dd></div>
        <div><dt>Wendepunkt</dt><dd>${escapeHtml(story.turningPoint)}</dd></div>
        <div><dt>Folge</dt><dd>${escapeHtml(story.consequence)}</dd></div>
      </dl>
      <ol class="beat-list">${beats}</ol>
    </article>`;
}

function renderReader(editionId, requestedItemId = "cover") {
  const edition = state.editions.get(editionId);
  if (!edition) return renderError("Diese Buchfassung wurde nicht gefunden.");
  const book = editionBook(edition);
  const story = state.stories.get(book.id);
  document.body.dataset.bookTheme = book.theme;
  const items = readerItems(book);
  let index = items.findIndex((item) => item.id === requestedItemId);
  if (index < 0) index = 0;
  const item = items[index];

  elements.readerKicker.textContent = `${edition.variantLabel} · ${state.motifs.get(edition.motifId).title}`;
  elements.readerTitle.textContent = book.title;
  elements.readerProgress.textContent = `${item.label} · ${index + 1} von ${items.length}`;
  elements.readerPrevious.disabled = index === 0;
  elements.readerNext.disabled = index === items.length - 1;
  elements.readerPrevious.dataset.target = items[Math.max(0, index - 1)].id;
  elements.readerNext.dataset.target = items[Math.min(items.length - 1, index + 1)].id;
  elements.readerPrevious.dataset.edition = edition.id;
  elements.readerNext.dataset.edition = edition.id;

  if (item.kind === "cover") elements.bookStage.innerHTML = renderCover(edition, book);
  else if (item.kind === "ritual-map") elements.bookStage.innerHTML = renderRitualMap(book);
  else if (item.kind === "spread") elements.bookStage.innerHTML = renderSpread(item);
  else if (item.kind === "sample") elements.bookStage.innerHTML = renderSample(story);
  else elements.bookStage.innerHTML = renderArchitecture(story);
  showView("book");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function sourceIndex() {
  return new Map(state.ritualsData.sources.map((source, index) => [source.id, { ...source, number: index + 1 }]));
}

function renderCitations(ids = []) {
  const sources = sourceIndex();
  return ids.map((id) => {
    const source = sources.get(id);
    if (!source) return "";
    return `<sup><a href="#source-${escapeHtml(id)}" aria-label="Quelle ${source.number}: ${escapeHtml(source.label)}">[${source.number}]</a></sup>`;
  }).join("");
}

function renderRituals() {
  const data = state.ritualsData;
  elements.ritualDefinition.textContent = data.childDefinition;
  const lifeCourse = data.lifeCourse.map((entry) => `<h3>${escapeHtml(entry.title)}</h3><p>${escapeHtml(entry.text)}${renderCitations(entry.sourceIds)}</p>`).join("");
  const types = data.types.map((entry) => `<h3>${escapeHtml(entry.name)}</h3><p>${escapeHtml(entry.function)} Beispiele: ${escapeHtml(entry.examples)}.</p>`).join("");
  const culturalExamples = data.culturalExamples.map((entry) => `<h3>${escapeHtml(entry.title)}</h3><p>${escapeHtml(entry.text)}${renderCitations(entry.sourceIds)}</p>`).join("");
  const protocols = data.stationProtocols.map((entry, index) => `
    <section class="protocol-section" id="protocol-${escapeHtml(entry.id)}">
      <p class="eyebrow">Station ${index + 1}</p>
      <h3>${escapeHtml(entry.name)}</h3>
      <p><strong>Anlass:</strong> ${escapeHtml(entry.occasion)}</p>
      <ol>${entry.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
      <p><strong>Wahl:</strong> ${escapeHtml(entry.choice)} <strong>Ausstieg:</strong> ${escapeHtml(entry.exit)}</p>
    </section>`).join("");
  const sources = data.sources.map((source, index) => `<li id="source-${escapeHtml(source.id)}"><a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${index + 1}. ${escapeHtml(source.label)}</a></li>`).join("");

  elements.ritualContent.innerHTML = `
    <article class="ritual-essay">
      <section>
        <h2>Begriff und Abgrenzung</h2>
        <p>${escapeHtml(data.definition)}${renderCitations(data.definitionSourceIds)}</p>
        <p>${escapeHtml(data.qualification)}</p>
        ${data.distinctions.map((entry) => `<h3>${escapeHtml(entry.term)}</h3><p>${escapeHtml(entry.description)} Beispiel: ${escapeHtml(entry.example)}</p>`).join("")}
      </section>
      <section>
        <h2>Rituale im Leben von Kindern</h2>
        ${lifeCourse}
      </section>
      <section>
        <h2>Funktionen und Einordnung</h2>
        ${types}
      </section>
      <section>
        <h2>Beispiele aus konkret benannten kulturellen Zusammenhängen</h2>
        <p>Kulturell gebundene Formen werden hier als Beispiele erklärt. Sie sind keine Vorlagen zum Nachspielen.</p>
        ${culturalExamples}
      </section>
      <section>
        <h2>Sieben veränderbare Rituale für Floras Welt</h2>
        <p>Diese Formen sind für das Buchprojekt entwickelt. Kinder können mitbestimmen, auslassen und abbrechen.</p>
        ${protocols}
      </section>
      <section>
        <h2>Kulturelle Verantwortung</h2>
        <p>${escapeHtml(data.culturalBoundary)}${renderCitations(["unesco-bearers", "undrip", "nmai-literature"])}</p>
      </section>
      <section>
        <h2>Quellen</h2>
        <ol class="source-list">${sources}</ol>
      </section>
    </article>`;
}

function renderError(message) {
  const target = document.querySelector("[data-view='error']");
  target.querySelector("p").textContent = message;
  showView("error");
}

function renderRoute() {
  const [view, id, item] = routeParts();
  if (view === "book") renderReader(id, item);
  else if (view === "rituals") {
    document.body.dataset.bookTheme = "neutral";
    showView("rituals");
    window.scrollTo({ top: 0, behavior: "instant" });
  } else if (view === "stories" || view === "gallery") {
    navigate("shelf");
  } else {
    document.body.dataset.bookTheme = "neutral";
    showView("shelf");
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function openImage(button) {
  elements.dialogImage.src = button.dataset.image;
  elements.dialogImage.alt = button.dataset.alt;
  elements.dialogCaption.textContent = button.dataset.alt;
  elements.imageDialog.showModal();
}

function bindEvents() {
  window.addEventListener("hashchange", renderRoute);
  window.addEventListener("keydown", (event) => {
    const readerVisible = !document.querySelector('[data-view="book"]').hidden;
    const editing = event.target.matches("input, textarea, select, [contenteditable='true']");
    if (!readerVisible || editing || elements.imageDialog.open) return;
    if (event.key === "ArrowLeft" && !elements.readerPrevious.disabled) {
      event.preventDefault();
      elements.readerPrevious.click();
    }
    if (event.key === "ArrowRight" && !elements.readerNext.disabled) {
      event.preventDefault();
      elements.readerNext.click();
    }
  });
  document.addEventListener("click", (event) => {
    const imageButton = event.target.closest("[data-open-image]");
    if (imageButton) openImage(imageButton);
    const inlineNext = event.target.closest("[data-reader-next]");
    if (inlineNext) elements.readerNext.click();
  });
  [elements.readerPrevious, elements.readerNext].forEach((button) => {
    button.addEventListener("click", () => navigate(`book/${button.dataset.edition}/${button.dataset.target}`));
  });
  elements.dialogClose.addEventListener("click", () => elements.imageDialog.close());
  elements.imageDialog.addEventListener("click", (event) => {
    if (event.target === elements.imageDialog) elements.imageDialog.close();
  });
}

async function fetchJson(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`${url} konnte nicht geladen werden.`);
  return response.json();
}

async function initialise() {
  try {
    const [booksData, storiesData, ritualsData] = await Promise.all(Object.values(DATA_URLS).map(fetchJson));
    state.booksData = booksData;
    state.storiesData = storiesData;
    state.ritualsData = ritualsData;
    state.books = new Map(booksData.books.map((book) => [book.id, book]));
    state.editions = new Map(booksData.editions.map((edition) => [edition.id, edition]));
    state.motifs = new Map(booksData.motifs.map((motif) => [motif.id, motif]));
    state.stations = new Map(booksData.stations.map((station) => [station.id, station]));
    state.stories = new Map(storiesData.stories.map((story) => [story.id, story]));
    renderShelf();
    renderRituals();
    bindEvents();
    renderRoute();
  } catch (error) {
    renderError(error.message);
  }
}

initialise();
