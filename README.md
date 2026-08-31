# Floras Rituale

*Floras Rituale* ist eine statische Kinderbuchwerkstatt mit einer gemeinsamen Kernhandlung und sechs stilistischen Buchfassungen. Zwei Coverfamilien und drei Bild- und Schreibstile zeigen dieselben sieben Ritualstationen als Innenwelt und Ritualweg. Jede Buchfassung enthält Ritualerklärung, vollständige Leseprobe, Handlungsarchitektur, Cover und zwei bebilderte Doppelseiten. Eine zusammenhängende Wissensseite definiert Rituale, ordnet bekannte Beispiele ein und veröffentlicht sieben veränderbare Protokolle mit Quellen.

Der aktuell veröffentlichte Datenstand mit Bibliotheks- und Waschküchenhandlung ist technisch funktionsfähig und inhaltlich überholt. `plan.md` beschreibt die verbindliche Umstellung auf die gemeinsame Ritualgeschichte.

- Website: https://chpollin.github.io/floras-rituale/
- Repository: https://github.com/chpollin/floras-rituale

## Lokale Vorschau

Run a static server from the project directory:

```text
python -m http.server 8000 --directory docs
```

Danach `http://localhost:8000` öffnen.

## GitHub Pages

Die kanonische Anwendung liegt in `docs/`. Für die Veröffentlichung werden deren Inhalte in die Wurzel des eigenständigen öffentlichen Repository gespiegelt. Die Anwendung verwendet relative Pfade und keinen Build-Schritt.

## Struktur

- `docs/` enthält die veröffentlichbare statische Anwendung.
- `docs/data/books.json` führt im Zielstand eine Kernhandlung, zwei Motive, drei Stilrichtungen, sechs Buchfassungen und die Bildproben.
- `docs/data/stories.json` führt im Zielstand die gemeinsame Handlungsarchitektur und stilistisch unterschiedlichen Leseproben, die direkt in den Büchern erscheinen.
- `docs/data/rituals.json` führt Definition, Einordnung, Protokolle und Quellen.
- `knowledge/` enthält die Promptotyping-Wissensbasis.
- `assets/manifest.json` dokumentiert generierte Bilder, Prompts und Publikationsstatus.
- `assets/references/` enthält nicht veröffentlichte Arbeitsreferenzen.

Die Bilder und Geschichten bilden eine öffentliche Arbeitsfassung. Das Repository erteilt keine Lizenz zur Weiterverwendung. Rechte- und Kulturbedingungen stehen in `knowledge/governance.md`.
