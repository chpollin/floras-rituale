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

Diese Spezifikation beschreibt die bewusst reduzierte öffentliche Website. Das Frontend zeigt Buchvarianten, vollständige Geschichtenpfade, Ritualwissen und publizierte Bilder. Die Promptotyping-Wissensbasis führt Quellen, Entscheidungen, Bildprompts und vertiefte Redaktionsregeln.

## Anforderungen

### Funktionale Anforderungen

- **FR-01.** Das System stellt drei Buchvarianten in einem digitalen Buchregal dar. Jede Karte verwendet denselben Coverrahmen und zeigt Variantenbezeichnung, Altersfokus, Technik, Erzählstimme, Kurztitel, Beschreibung und Leseprobenanfang.
- **FR-02.** Eine Buchvariante lässt sich vom Cover aus durch ihre Doppelseiten blättern. Sichtbare Schaltflächen und Pfeiltasten steuern den Seitenwechsel.
- **FR-03.** Eine Bildergalerie erschließt Cover und Innenillustrationen unabhängig von der Buchnavigation. Ein Stilfilter und eine vergrößerte Bildansicht bleiben verfügbar.
- **FR-04.** Eine Geschichtengalerie zeigt pro Variante Prämisse, Floras Wunsch, Widerstand, Wendepunkt, Konsequenz, vollständige Doppelseitenfolge, Leseprobe, Schreibregeln und kulturelle Grenzen.
- **FR-05.** Eine Ritualseite erklärt den Ritualbegriff, grenzt verwandte Begriffe ab, ordnet Ritualtypen und Covermotive ein und verlinkt fachliche Quellen.
- **FR-06.** Die Anwendung bildet Regal, Buch, Geschichten, Rituale und Galerie in der URL ab. Hash-Routen erhalten direkt teilbare Ansichten.
- **FR-07.** Bücher, Geschichten und Ritualwissen werden aus statischen JSON-Daten geladen. Inhaltliche Ergänzungen benötigen keine Änderung der Renderlogik.

### Nicht-funktionale Anforderungen

- **NFR-01.** Die Anwendung läuft ohne Build-Schritt auf GitHub Pages. Alle Pfade bleiben relativ.
- **NFR-02.** Kernfunktionen sind mit Tastatur und Screenreader bedienbar. Semantische Bereiche, sichtbarer Fokus, konkrete Alternativtexte und ein nativer Dialog tragen diese Anforderung.
- **NFR-03.** Animationen respektieren `prefers-reduced-motion`.
- **NFR-04.** Die Website verwendet keine Analytics, Cookies, Live-APIs oder externen Fonts.
- **NFR-05.** Inhaltstragende Bilder werden responsiv geladen und besitzen konkrete Alternativtexte.

## User Stories

### Eine Buchvariante lesen

*Als lesende Person möchte ich ein Buch vom Cover aus durchblättern, damit Bildrhythmus und Textwirkung zusammen erfahrbar werden.*

Die Akzeptanzprüfung umfasst Cover, beide Doppelseiten sowie Vor- und Zurücknavigation.

### Bilder frei betrachten

*Als mitarbeitende Person möchte ich Cover und Innenillustrationen nach Stil filtern und vergrößern, damit ich über die Bildsprache sprechen kann.*

Die Akzeptanzprüfung umfasst alle neun publizierten Bilder, drei Filteroptionen und den Bilddialog.

### Geschichtenpfade beurteilen

*Als mitarbeitende Person möchte ich drei vollständige Handlungsarchitekturen und Leseproben öffnen, damit ich Konflikt, Altersfokus und Erzählstimme beurteilen kann.*

Die Akzeptanzprüfung umfasst drei Geschichten, 31 Doppelseitenbeschreibungen und drei vollständige Leseproben.

### Rituale fachlich einordnen

*Als mitarbeitende Person möchte ich erkennen, was im Projekt als Ritual gilt und wie die Covermotive eingeordnet werden, damit ich Bild und Inhalt fachlich weiterentwickeln kann.*

Die Akzeptanzprüfung umfasst Definition, Begriffsabgrenzung, sechs Ritualgruppen, sechs Einordnungsachsen, acht Covermotive und verlinkte Quellen.

## Funktionsumfang

### Buchregal

Das Regal bildet den Einstieg und macht die Varianten als eigenständige Bücher erkennbar. Eine Karte öffnet das Cover; die dortige Schaltfläche führt in die erste Doppelseite.

### Buchansicht

Die Ansicht verbindet Cover, Illustration und Text in einer linearen Lektüre. Zurück, Weiter und Pfeiltasten navigieren durch die Buchvariante. Die sichtbaren Ritualbezeichnungen beschreiben den vorläufigen Inhaltsstand und lösen keine weitere Analyseansicht aus.

### Bildergalerie

Die Galerie löst Cover und Doppelseiten aus der Buchfolge. Sie filtert nach Buchstil, öffnet Bilder in einem nativen Dialog und führt von jedem Asset zurück zur zugehörigen Buchseite.

### Geschichtengalerie

Die Geschichtengalerie zeigt die dramaturgischen Achsen dauerhaft. Umfangreiche Doppelseitenfolgen, Leseproben und Redaktionsregeln verwenden native einklappbare Bereiche. Dieser Aufbau hält die Informationsdichte auf der ersten Ebene gering.

### Ritualwissen

Die Ritualseite veröffentlicht die fachliche Kurzfassung aus [[ritual-theory]], sieben praktische Protokolle aus [[rituale]] und die Zuordnung des aktuellen Ritualatlas-Covers. Jedes Protokoll zeigt Anlass, vier Schritte, Wahlmöglichkeiten und Ausstieg. Quellen öffnen als externe Links. Kulturell gebundene Beispiele bleiben an die Bedingungen aus [[governance]] gebunden.

## Ausdrücklich entfernter Umfang

Der öffentliche Prototyp enthält keinen Variantenvergleich, kein Notizbuch und keinen Bearbeitungsmodus. Die Website speichert keine Rückmeldungen und erzeugt keine redaktionellen Exporte.

## Validierungsstand

Die erweiterte Fassung ist technisch validiert und als öffentliche Arbeitsfassung beobachtet. JSON-Daten und JavaScript sind formal gültig. Buchregal, drei Geschichten, sieben Ritualprotokolle, drei Readerpfade und die Galerie mit neun Bildern wurden lokal sowie unter der GitHub-Pages-Adresse geladen. Die Readerbilder behalten ihre natürlichen Seitenverhältnisse; das beobachtete Layout besitzt keinen horizontalen Überlauf. Ein unabhängiger Story-, UI- und Bildreview hat die integrierte Fassung nach den Korrekturen erneut mit `PASS` bewertet.

Der GitHub-Pages-Build für Commit `407140c` besitzt den Status `built`. Fachliche Nutzerabnahme, abschließende Rechteklärung und eine mögliche Wiederverwendungslizenz bleiben eigenständige menschliche Entscheidungen. Die öffentliche Fassung behält deshalb den Status `preview`.

## Entscheidungen

### ADR-006 Reduzierte öffentliche Leseansicht

Kontext. Vergleich, Notizbuch und Bearbeitungsmodus überlagerten die Kinderbuchmetapher mit redaktionellen Werkzeugen.

Wahl. Die öffentliche Website beschränkt sich auf Buchregal, Buchansicht, Geschichtengalerie, Ritualwissen und Bildergalerie.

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
