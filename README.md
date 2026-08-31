# Floras Rituale

*Floras Rituale* ist eine statische Kinderbuchwerkstatt mit drei eigenständigen Erzähl- und Bildpfaden. Jede Variante verbindet eine vollständige Handlungsarchitektur, eine Leseprobe, ein Cover und zwei bebilderte Doppelseiten. Eine eigene Wissensseite definiert Rituale, ordnet sie ein und veröffentlicht sieben veränderbare Protokolle.

- Website: https://chpollin.github.io/floras-rituale/
- Repository: https://github.com/chpollin/floras-rituale

## Lokale Vorschau

```text
python -m http.server 8000
```

Danach `http://localhost:8000` öffnen.

## GitHub Pages

GitHub Pages veröffentlicht die Wurzel dieses Repository. Die Anwendung verwendet relative Pfade und keinen Build-Schritt.

## Struktur

- `index.html`, `assets/` und `data/` bilden die statische Anwendung.
- `data/books.json` führt die Buch- und Bildproben.
- `data/stories.json` führt die vollständigen Geschichten.
- `data/rituals.json` führt Definition, Einordnung, Protokolle und Quellen.
- `knowledge/` enthält die Promptotyping-Wissensbasis.
- `assets/manifest.json` dokumentiert generierte Bilder, Prompts und Publikationsstatus.
- `assets/references/` enthält nicht veröffentlichte Arbeitsreferenzen.

Die Bilder und Geschichten bilden eine öffentliche Arbeitsfassung. Das Repository erteilt keine Lizenz zur Weiterverwendung. Rechte- und Kulturbedingungen stehen in `knowledge/governance.md`.
