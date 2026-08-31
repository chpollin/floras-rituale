---
type: knowledge
title: Journal
project:
  name: Floras Rituale
  repository: https://github.com/chpollin/floras-rituale
method:
  name: Promptotyping
  url: https://dhcraft.org/Promptotyping/
template:
  name: Vorlage Journal
  version: 0.4
  url: https://dhcraft.org/Promptotyping/promptotyping-document/journal
created: 2026-08-31
updated: 2026-08-31
tags: [writing, promptotyping, workflow]
status: draft
related: [project, specification, story, design, governance, handoff, INDEX]
query-topics: [floras-rituale-journal, provenance, transitions, integrations]
---

# journal

Dieses Journal ist der kuratierte rückwärtsgerichtete Provenienzindex des Projekts. Aktuelle Inhalte stehen in den zuständigen Declarative Documents; offene Eingänge liegen in [[handoff]]. Das Vault-kompatible Frontmatter führt die Dokumentreife als `draft`, während das Journal als Prozess fortlaufend gepflegt wird.

## Einträge

### 2026-08-31 korrigiert die Variantenlogik auf eine gemeinsame Ritualgeschichte

- Quelle: Nutzerprüfung der Bibliotheks- und Waschküchenhandlungen sowie Rückfrage nach dem Zusammenhang mit dem beauftragten Ritualbuch
- Ziel: [[project]], [[specification]], [[story]], [[design]], [[rituale]], [[INDEX]], `AGENTS.md`, `README.md` und `plan.md`
- Ergebnis: Das Projekt besitzt eine kanonische Kernhandlung zu Alltagsritualen, Jahresritualen und Floras eigenem Übergang. Sechs Fassungen erproben zwei Covermotive und drei Bild- und Schreibstile. Bibliotheksumzug und Waschküchenabschied bleiben als verworfene Erprobungsentwürfe dokumentiert. Der aktuelle öffentliche Stand ist technisch geprüft und inhaltlich überholt. `plan.md` führt die erforderliche Umstellung der Storydaten, Bilder und Readerinhalte.

### 2026-08-31 integriert sechs Buchfassungen und kindgerechte Ritualerklärung

- Quelle: Nutzerfeedback zu sechs Varianten, integrierten Geschichten und Bildern, reduzierter Navigation sowie verständlichen Ritualbeispielen
- Ziel: [[project]], [[specification]], [[story]], [[design]], [[ritual-theory]], [[rituale]], [[image-prompts]], `docs/` und `assets/manifest.json`
- Ergebnis: Die Commits `815113c` und `d01847a` veröffentlichen drei Erzählwelten in zwei Coverfamilien als sechs Buchfassungen. Jede Fassung enthält Ritualerklärung, sieben erzählte Stationen, zwei Bildproben, vollständige Leseprobe und Handlungsarchitektur. Der Ritualartikel führt Definition, Lebenslaufbeispiele, kulturell situierte Beispiele und 14 Quellen als fortlaufenden Text. Geschichten- und Bildergalerie, Raster, dekorative Trennlinien und lange Einführungstexte sind entfernt. Drei korrigierte Ritualweg-Cover zeigen die kanonischen Stationen und bestanden den abschließenden Story-, UI- und Repräsentationsreview. GitHub Pages meldete `d01847a` als `built`; sechs Karten, zwei Motivfamilien, sieben Readerstationen und die Kindererklärung wurden öffentlich beobachtet.

### 2026-08-31 veröffentlicht die subagent-geprüfte Arbeitsfassung

- Quelle: Nutzerauftrag zur vollständigen Optimierung und erneuten GitHub-Pages-Veröffentlichung nach unabhängiger Prüfung
- Ziel: [chpollin/floras-rituale](https://github.com/chpollin/floras-rituale) und [GitHub Pages](https://chpollin.github.io/floras-rituale/)
- Ergebnis: Commit `407140c` veröffentlicht drei überarbeitete Buchvarianten, 31 Story-Doppelseiten, sieben Ritualprotokolle, neun anatomisch geprüfte Bilder, die vollständige Wissensbasis und `AGENTS.md`. GitHub Pages meldet den Build als `built`; Buchregal, Geschichten, Rituale, Reader und Galerie wurden auf der öffentlichen Adresse beobachtet.

### 2026-08-31 korrigiert die Bildbedeutung von Auslassen

- Quelle: unabhängiger Bildreview der drei Bibliotheksbilder
- Ziel: [[image-prompts]], `assets/manifest.json`, `assets/books/ritualwerkstatt/` und die öffentlichen Bildkopien
- Ergebnis: Eine fehlerhafte wörtliche Übersetzung von `skip` als Springen oder Springseil wurde durch eine umgedrehte leere Karte und ein leeres Feld im Ablaufplan ersetzt. Personen-, Hand- und Falzbilanzen blieben unverändert.

### 2026-08-31 integriert storyspezifische Bildwelten und Ritualprotokolle

- Quelle: Nutzerauftrag zur vollständigen Überarbeitung von Bildern, Geschichten, Ritualwissen und öffentlicher Website
- Ziel: [[story]], [[rituale]], [[ritual-theory]], [[characters]], [[image-prompts]], [[design]], `assets/manifest.json` und `docs/`
- Ergebnis: Die Bibliothekswerkstatt und die sieben Türen besitzen eigene, mit ihren vollständigen Geschichten übereinstimmende Cover und Doppelseiten. Alle publizierten Szenen verwenden feste Figuren- und Handbilanzen. Sieben Ritualprotokolle veröffentlichen Anlass, Ablauf, Wahl und Ausstieg unter stabilen Stations-IDs.

### 2026-08-31 refaktoriert Bildprompts nach Anatomiefehlern

- Quelle: Nutzerhinweise auf eine körperlose Zeichenhand und eine Randhand mit zwei Daumen
- Ziel: [[image-prompts]], [[characters]], [[design]] und `assets/manifest.json`
- Ergebnis: Scene Census, Figurenanker, Handbilanz und anatomische Ausschlüsse bilden jetzt verbindliche Promptblöcke. Zwei fehlerhafte Assets besitzen den Status `rejected`. Der neue Ritualatlas zeigt auf dem Cover keine Hände, auf der Alltagsdoppelseite vier zugeordnete Hände und auf der Übergangsdoppelseite sechs zugeordnete Hände.

### 2026-08-31 ausgearbeitet drei vollständige Geschichten

- Quelle: Nutzerauftrag zu unterschiedlichen Schreibstilen und einer öffentlichen Geschichtengalerie
- Ziel: [[story]] und `docs/data/stories.json`
- Ergebnis: *Flora und der Faden nach draußen*, *Floras Ritualwerkstatt* und *Sieben Türen für Flora* besitzen unterschiedliche Altersfoki, Erzählstimmen, Konflikte, Wendepunkte, vollständige Doppelseitenfolgen und Leseproben.

### 2026-08-31 integriert Ritualdefinition und Typologie

- Quelle: Nutzerfrage nach Definition, bekannten Ritualformen, Einordnung und den Motiven des neuen Covers
- Ziel: [[ritual-theory]], [[rituale]] und `docs/data/rituals.json`
- Ergebnis: Fachquellen aus Ritualforschung, Familienforschung, UNESCO und UN-Rechtsrahmen stützen eine graduelle Arbeitsdefinition. Sechs funktionale Ritualgruppen, sechs zusätzliche Einordnungsachsen und acht ritualfähige Covermotive sind dokumentiert. Die sieben Projektstationen besitzen konkrete, veränderbare Protokolle.

### 2026-08-31 refaktoriert öffentliche Leseoberfläche

- Quelle: konkrete Designkritik zu Coverausrichtung, Kontrast, Metadaten, Typografie und Interaktion
- Ziel: `docs/` und [[design]]
- Ergebnis: Einheitliche Coverrahmen, dunklere Grautöne, Variantenbezeichnungen, feste Metadaten, ganze verlinkte Buchkarten und eine aus dem Coverlettering abgeleitete Wortmarke strukturieren das Regal. Geschichten- und Ritualseiten ergänzen Buchansicht und Galerie. Vergleich, Notizbuch und Bearbeitung bleiben entfernt.

### 2026-08-31 veröffentlicht öffentliche Arbeitsfassung

- Quelle: Nutzerauftrag zur Erstellung eines öffentlichen Repository und einer teilbaren GitHub-Pages-Adresse
- Ziel: [chpollin/floras-rituale](https://github.com/chpollin/floras-rituale) und [GitHub Pages](https://chpollin.github.io/floras-rituale/)
- Ergebnis: Die reduzierte Website wurde aus einem eigenständigen öffentlichen Repository veröffentlicht. Startseite, Buchnavigation, Galerie und Bildauslieferung wurden auf der öffentlichen Adresse beobachtet. Referenzbilder und interne Arbeitscover sind nicht Bestandteil des Repository.

### 2026-08-31 reduziert öffentliche Website und geöffnet Ritualentwicklung

- Quelle: Nutzerentscheidung gegen Vergleich, Notizbuch und Bearbeitungsmodus sowie Hinweis auf die noch ausstehende Ausarbeitung der Rituale
- Ziel: `docs/`, [[specification]], [[design]], [[project]] und [[rituale]]
- Ergebnis: Die Website zeigt nur noch Buchregal, Buchansicht und Bildergalerie. [[rituale]] beschreibt Funktion, Kernhandlung, Mitbestimmung, Material und offene Arbeit für sieben vorläufige Ritualideen.

### 2026-08-31 implementiert und lokal beobachtet Kinderbuchwerkstatt

- Quelle: spezifizierte Buch-, Vergleichs- und Feedbackfunktionen
- Ziel: `docs/`, [[specification]] und lokale Browserprüfung
- Ergebnis: Drei Buchvarianten sind als durchblätterbare Cover und Doppelseiten umgesetzt. Galerie, Stationsvergleich, lokale Redaktionsnotizen und Markdown-Export funktionieren im Desktop- und schmalen Layout. Die fachliche Prüfung und Nutzerabnahme stehen aus.

### 2026-08-31 integriert digitales Kinderbuchregal

- Quelle: Nutzerauftrag zur GitHub-Pages-Webseite und zur durchblätterbaren Darstellung mehrerer Kinderbuchvarianten
- Ziel: [[project]], [[specification]] und [[design]]
- Ergebnis: Das Arbeitstool ist als digitales Buchregal mit Buchansicht, Ritualstationsvergleich und redaktioneller Feedbackschleife spezifiziert.

### 2026-08-31 integriert kritische Prüfung der Ritualstationen

- Quelle: Nutzertranskript und erneute Prüfung des ausgewählten Halbprofil-Covers
- Ziel: [[story]] und [[design]]
- Ergebnis: Bestehende Alltag- und Jahresrituale wurden geordnet. Explizite Anerkennung eines Übergangs sowie Sammeln und Erfinden eigener Rituale wurden als fehlende Stationen ergänzt.

### 2026-08-31 integriert drei Bild- und Erzählpfade

- Quelle: generierte Cover- und Doppelseitenvarianten sowie parallele dramaturgische und gestalterische Prüfung
- Ziel: [[story]], [[design]] und `assets/manifest.json`
- Ergebnis: Aquarell, Papiercollage und Druckgrafik tragen drei konsistente Buchvarianten mit jeweils eigener Erzählstimme.

### 2026-08-31 verworfen generische Visualisierung indigener Rituale

- Quelle: Transkriptwunsch nach Beispielen aus verschiedenen indigenen Gemeinschaften
- Ziel: [[governance]]
- Verwerfungsgrund: Ohne konkret benannte Gemeinschaft, gemeinschaftsnahe Quellen und Prüfung wäre die Darstellung unspezifisch und kulturell nicht verantwortbar.
