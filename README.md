# Floras Rituale

*Floras Rituale* ist eine statische Kinderbuchwerkstatt mit drei eigenständigen Geschichten und sechs Buchfassungen. Zwei Coverfamilien zeigen dieselben drei Geschichten als Innenwelt und als Weg durch sieben Ritualstationen. Jede Buchfassung enthält Ritualerklärung, vollständige Leseprobe, Handlungsarchitektur, Cover und zwei bebilderte Doppelseiten. Eine zusammenhängende Wissensseite definiert Rituale, ordnet bekannte Beispiele ein und veröffentlicht sieben veränderbare Protokolle mit Quellen.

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
- `data/books.json` führt drei Geschichten, zwei Motive, sechs Buchfassungen und die Bildproben.
- `data/stories.json` führt die vollständigen Handlungsarchitekturen und Leseproben, die direkt in den Büchern erscheinen.
- `data/rituals.json` führt Definition, Einordnung, Protokolle und Quellen.
- `knowledge/` enthält die Promptotyping-Wissensbasis.
- `assets/manifest.json` dokumentiert generierte Bilder, Prompts und Publikationsstatus.
- `assets/references/` enthält nicht veröffentlichte Arbeitsreferenzen.

Die Bilder und Geschichten bilden eine öffentliche Arbeitsfassung. Das Repository erteilt keine Lizenz zur Weiterverwendung. Rechte- und Kulturbedingungen stehen in `knowledge/governance.md`.
