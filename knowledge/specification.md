---
type: specification
title: Specification
project:
  name: Floras Rituale
  repository: https://github.com/chpollin/floras-rituale
method:
  name: Promptotyping
  url: https://dhcraft.org/Promptotyping/
template:
  name: Vorlage Specification
  version: 0.3
  url: https://dhcraft.org/Promptotyping/promptotyping-document/specification
created: 2026-08-31
updated: 2026-08-31
tags: [writing, promptotyping, specification]
status: draft
related: [project, story, ritual-theory, rituale, design, governance, journal, INDEX]
query-topics: [floras-rituale-specification, digitales-kinderbuch, bildergalerie, github-pages]
---

# specification

Diese Spezifikation beschreibt die bewusst reduzierte öffentliche Website. Das Frontend zeigt sechs Buchfassungen in zwei Motivfamilien sowie einen zusammenhängenden Ritualtext. Geschichten, Handlungsarchitekturen und Illustrationen erscheinen innerhalb der Bücher. Die Promptotyping-Wissensbasis führt Quellen, Entscheidungen, Bildprompts und vertiefte Redaktionsregeln.

## Anforderungen

### Funktionale Anforderungen

- **FR-01.** Das System stellt sechs Buchfassungen als zwei Reihen mit je drei Karten dar. Die erste Reihe zeigt das Motiv `Innenwelt`, die zweite das Motiv `Ritualweg`. Jede Reihe enthält die drei Erzählwelten in ihren festgelegten Bildsprachen.
- **FR-02.** Jede Buchkarte verwendet denselben Coverrahmen. Variante, Altersfokus, Technik und Erzählstimme werden ohne dekorative Trennlinien über kompakte Icons und zugängliche Tooltips vermittelt.
- **FR-03.** Eine Buchfassung lässt sich vom Cover aus linear durch Ritualerklärung, publizierte Bildproben, vollständige Leseprobe und Handlungsarchitektur blättern. Sichtbare Schaltflächen und Pfeiltasten steuern den Seitenwechsel.
- **FR-04.** Alle publizierten Cover und Doppelseiten sind in den zugehörigen Büchern vergrößerbar. Eine separate Bildergalerie entfällt.
- **FR-05.** Die vollständigen Leseproben und Doppelseitenfolgen erscheinen in den jeweiligen Büchern. Eine separate Geschichtengalerie entfällt.
- **FR-06.** Die Ritualseite erklärt Definition, Abgrenzung, Lebenslaufbeispiele, kulturell situierte Beispiele und die sieben Projektprotokolle als strukturierten Fließtext mit Inline-Quellenreferenzen.
- **FR-07.** Die Anwendung bildet Regal, Buch und Rituale in der URL ab. Frühere Routen zu Geschichten und Galerie führen zum Regal.
- **FR-08.** Bücher, Geschichten und Ritualwissen werden aus statischen JSON-Daten geladen. Inhaltliche Ergänzungen benötigen keine Änderung der Renderlogik.

### Nicht-funktionale Anforderungen

- **NFR-01.** Die Anwendung läuft ohne Build-Schritt auf GitHub Pages. Alle Pfade bleiben relativ.
- **NFR-02.** Kernfunktionen sind mit Tastatur und Screenreader bedienbar. Semantische Bereiche, sichtbarer Fokus, konkrete Alternativtexte und ein nativer Dialog tragen diese Anforderung.
- **NFR-03.** Animationen respektieren `prefers-reduced-motion`.
- **NFR-04.** Die Website verwendet keine Analytics, Cookies, Live-APIs oder externen Fonts.
- **NFR-05.** Inhaltstragende Bilder werden responsiv geladen und besitzen konkrete Alternativtexte.

## User Stories

### Eine Buchvariante lesen

*Als lesende Person möchte ich ein Buch vom Cover aus durchblättern, damit Bildrhythmus und Textwirkung zusammen erfahrbar werden.*

Die Akzeptanzprüfung umfasst Cover, Ritualerklärung, beide Bildproben, vollständige Leseprobe, Handlungsarchitektur sowie Vor- und Zurücknavigation.

### Geschichtenpfade beurteilen

*Als mitarbeitende Person möchte ich drei vollständige Handlungsarchitekturen und Leseproben öffnen, damit ich Konflikt, Altersfokus und Erzählstimme beurteilen kann.*

Die Akzeptanzprüfung umfasst drei Geschichten, 31 Doppelseitenbeschreibungen und drei vollständige Leseproben innerhalb der sechs Buchfassungen.

### Rituale fachlich einordnen

*Als mitarbeitende Person möchte ich erkennen, was im Projekt als Ritual gilt und wie die Covermotive eingeordnet werden, damit ich Bild und Inhalt fachlich weiterentwickeln kann.*

Die Akzeptanzprüfung umfasst Definition, Begriffsabgrenzung, Lebenslaufbeispiele, sechs Ritualgruppen, sieben Projektprotokolle, kulturell situierte Beispiele und verlinkte Quellenreferenzen.

## Funktionsumfang

### Buchregal

Das Regal bildet den Einstieg. Zwei benannte Motivfamilien ordnen jeweils drei Fassungen. Die Karten enthalten Cover, Kurztitel, Variantenzeichen und drei Metadaten-Icons. Längere Erklärungen erscheinen als Tooltips und in der Buchansicht.

### Buchansicht

Die Ansicht verbindet Cover, Ritualerklärung, Illustration, vollständige Leseprobe und Handlungsarchitektur in einer linearen Lektüre. Zurück, Weiter und Pfeiltasten navigieren durch die Buchfassung. Die Ritualerklärung benennt alle sieben Stationen, ihre konkrete Handlung in der Erzählwelt und ein vertrautes Vergleichsbeispiel. Bilder öffnen weiterhin in einem nativen Dialog.

### Ritualwissen

Die Ritualseite veröffentlicht die fachliche Kurzfassung aus [[ritual-theory]] und sieben praktische Protokolle aus [[rituale]]. Sie führt von vertrauten Formen wie Geburtstagslied, Einschulung und Vorlesen zu religiösen oder gemeinschaftlich gebundenen Übergängen. Quellen erscheinen am jeweiligen Absatz und gesammelt am Textende. Kulturell gebundene Beispiele bleiben an die Bedingungen aus [[governance]] gebunden.

## Ausdrücklich entfernter Umfang

Der öffentliche Prototyp enthält keinen Variantenvergleich, kein Notizbuch, keinen Bearbeitungsmodus, keine Geschichtengalerie und keine Bildergalerie. Die Website speichert keine Rückmeldungen und erzeugt keine redaktionellen Exporte.

## Validierungsstand

Die sechs Buchfassungen wurden lokal über einen HTTP-Server beobachtet. Das Regal zeigt zwei Motivfamilien mit je drei Fassungen ohne horizontalen Überlauf. Alle Reader öffnen Cover, kindgerechte Ritualerklärung, zwei Bildproben, vollständige Leseprobe und Handlungsarchitektur. Pfeiltasten, Schaltflächen, Bilddialog, alte Routenweiterleitung und mobile Einspaltenansicht funktionieren. JSON-, JavaScript-, Quellen-, Stations- und Assetprüfungen bestehen. Unabhängige Reviews für Storyverständlichkeit, UI und kulturelle Darstellung meldeten nach den Korrekturen PASS. GitHub Pages meldete Commit `d01847a` als `built`; die öffentliche Fassung zeigte sechs Karten, zwei Motivfamilien, sieben Readerstationen, die Kindererklärung und keine Browserfehler. Fachliche Nutzerabnahme, abschließende Rechteklärung und eine mögliche Wiederverwendungslizenz bleiben eigenständige menschliche Entscheidungen. Die öffentliche Fassung behält deshalb den Status `preview`.

## Entscheidungen

### ADR-007 Inhalte in den Büchern und zwei Motivfamilien

Kontext. Separate Geschichten- und Bilderseiten wiederholten Inhalte aus den Büchern. Drei Cover machten die bereits bearbeitete Motivvariation unvollständig sichtbar.

Wahl. Sechs Buchfassungen werden als drei Erzählwelten in zwei Motivfamilien dargestellt. Vollständige Leseproben, Handlungsarchitekturen, Ritualerklärungen und Illustrationen liegen direkt im Reader. Die Hauptnavigation führt zu Bücher und Rituale.

Begründung. Die Buchmetapher wird zur verbindlichen Informationsarchitektur. Bild, Text und Ritualbedeutung bleiben in ihrem erzählerischen Zusammenhang.

Effekt. Geschichten- und Bildergalerie entfallen. Das Regal erhält zwei Reihen mit je drei Fassungen; die Ritualseite bleibt als belegter Fachtext bestehen.

### ADR-006 Reduzierte öffentliche Leseansicht

Kontext. Vergleich, Notizbuch und Bearbeitungsmodus überlagerten die Kinderbuchmetapher mit redaktionellen Werkzeugen.

Wahl. Die öffentliche Website beschränkt sich auf Buchregal, Buchansicht und Ritualwissen.

Begründung. Die Kollegin kann die Varianten unmittelbar lesen und über konkrete Seiten sprechen. Analytische Arbeit bleibt in den Promptotyping-Dokumenten.

Effekt. Navigation und Informationsarchitektur werden einfacher. Die Website speichert keine Arbeitsdaten.

### ADR-005 Statische No-Build-Anwendung

Kontext. Das Arbeitstool soll langlebig auf GitHub Pages funktionieren und ohne Toolchain erweiterbar bleiben.

Wahl. Die Anwendung verwendet semantisches HTML, Token-CSS, native ES-Module und statische JSON-Daten.

Begründung. Der aktuelle Funktionsumfang benötigt keine externe Bibliothek.

Effekt. Die Website kann direkt aus `docs/` veröffentlicht und mit einem lokalen Webserver geprüft werden.

### ADR-004 Stabile interne Ritual-IDs

Kontext. Die Ritualinhalte sind noch in Arbeit, während Bilder und Texte bereits bestimmte Funktionen aufgreifen.

Wahl. Die JSON-Daten behalten stabile Ritual-IDs als interne Inhaltsstruktur.

Begründung. Die IDs verbinden Illustrationen und Wissensdokumente, ohne eine Vergleichsfunktion im Frontend vorauszusetzen.

Effekt. Weitere Ausarbeitung in [[rituale]] kann bestehende Buchseiten gezielt aktualisieren.

### ADR-002 Publikation aus dem Ordner docs

Kontext. Referenzmaterial darf nicht versehentlich über GitHub Pages ausgeliefert werden.

Wahl. Der Pages-Root liegt in `docs/`; ausschließlich bewusst kopierte Assets erscheinen dort.

Begründung. Die Veröffentlichungsgrenze wird durch den Dateipfad sichtbar.

Effekt. Referenzbilder unter `assets/references/` bleiben außerhalb der Website und des öffentlichen Repository-Exports.
