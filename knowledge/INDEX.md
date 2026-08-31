---
type: knowledge
title: Index
project:
  name: Floras Rituale
  repository: https://github.com/chpollin/floras-rituale
method:
  name: Promptotyping
  url: https://dhcraft.org/Promptotyping/
template:
  name: Vorlage Index
  version: 0.4
  url: https://dhcraft.org/Promptotyping/promptotyping-document/index
created: 2026-08-31
updated: 2026-08-31
tags: [writing, promptotyping, knowledge]
status: draft
related: [project, specification, story, characters, ritual-theory, rituale, design, image-prompts, governance, journal, handoff]
query-topics: [floras-rituale-index, knowledge-base, routing, glossary]
---

# INDEX

Diese Wissensbasis beschreibt Buchinhalt, Gestaltung, Arbeitstool, Publikationsgrenzen und Entscheidungsprovenienz von *Floras Rituale*. Sie richtet sich an die menschliche Projektverantwortung, redaktionelle Mitwirkende und Agents. Laufzeitdaten der Website liegen in `docs/data/`, Bildartefakte in `assets/` und veröffentlichte Kopien in `docs/assets/`.

## Dokumente

| Pfad | Funktion | Routing Question | Aktualisierung |
|---|---|---|---|
| [[project]] | Charter | Welches Buch- und Arbeitssystem entsteht und wozu? | bei Änderung von Identität oder Scope |
| [[specification]] | Specification | Was muss das Frontend beobachtbar leisten? | bei Anforderungs-, Feature- oder Entscheidungsänderung |
| [[story]] | Story | Welche Erzählarchitektur, Figurenlogik und Ritualstationen gelten? | bei inhaltlicher oder literarischer Änderung |
| [[characters]] | Characters | Welche wiederkehrenden Figuren, Beziehungen und visuellen Anker gelten? | bei Figuren- oder Repräsentationsänderung |
| [[ritual-theory]] | Research | Was gilt als Ritual, wie werden Rituale eingeordnet und welche Covermotive sind ritualfähig? | bei fachlicher Definition, Taxonomie oder Quellenänderung |
| [[rituale]] | Content | Wie sind die einzelnen Rituale funktional und praktisch ausgearbeitet? | bei jeder inhaltlichen Präzisierung eines Rituals |
| [[design]] | Design | Welche Bildsprachen und Interaktionsmuster gelten? | bei visueller oder gestalterischer Änderung |
| [[image-prompts]] | Image Prompt Specification | Wie werden Figurenkontinuität, Anatomie und Repräsentation in Bildprompts gesichert? | vor und nach jeder Bildgenerierung |
| [[governance]] | Governance | Unter welchen fachlichen, kulturellen und rechtlichen Bedingungen darf veröffentlicht werden? | bei Regel- oder Freigabeänderung |
| [[handoff]] | Handoff | Welche eingegangenen Deltas warten auf Prüfung? | bei Eingang oder Verarbeitung eines Handoff-Punkts |
| [[journal]] | Provenance | Welche Übergänge wurden integriert, verworfen oder korrigiert? | nach einem sachlich zusammengehörigen Übergang |

## Ablagezonen

- `knowledge/` enthält die dauerhaft gepflegten Promptotyping Documents.
- `assets/` enthält Referenzen und generierte Arbeitsartefakte mit Metadaten.
- `docs/` enthält ausschließlich die statische GitHub-Pages-Anwendung und bewusst übernommene Publikationsassets.

## Lesepfade

- Sessionstart folgt [[INDEX]] → [[handoff]] → [[project]] → aufgabenrelevantes Dokument.
- Inhaltsarbeit folgt [[ritual-theory]] → [[story]] → [[rituale]] → [[governance]] → [[journal]].
- Bildarbeit folgt [[design]] → [[image-prompts]] → [[governance]].
- Frontendarbeit folgt [[design]] → [[specification]] → [[governance]].
- Externes Feedback folgt [[handoff]] → zuständiges Wissensdokument → [[journal]].

## Konvention

Die Wissensbasis folgt der [Konvention für Promptotyping Documents](https://dhcraft.org/Promptotyping/#konvention-v0.1). Die lokale Vault-Governance verlangt das Reifevokabular `idea`, `draft`, `stub`, `complete`, `reviewed` oder `released`; fortlaufende Process Documents tragen deshalb hier `status: draft`.

## Begriffe

### Kernhandlung und Buchfassung

Die Kernhandlung ist die verbindliche Folge von Floras Beobachtungen, Fragen und eigener Übergangserfahrung. Sie verbindet Alltagsrituale, Jahresrituale und Übergangsrituale in einer Geschichte. Eine Buchfassung übersetzt diese gemeinsame Handlung in eine festgelegte Bildsprache, Erzählstimme und sprachliche Komplexität. Zwei Covermotivfamilien und drei Stilrichtungen ergeben sechs Fassungen desselben Buchkonzepts.

### Erprobungsentwurf

Ein Erprobungsentwurf prüft eine mögliche Erzähl- oder Bildlösung, besitzt jedoch keinen kanonischen Status. Die früheren Handlungen zum Bibliotheksumzug und zur Schließung einer Waschküche bleiben als dokumentierte Versuche erhalten. Sie dürfen nicht als Zielinhalt in neue Buchdaten oder Bilder übernommen werden.

### Critical Expert

Der Critical Expert ist die menschliche Instanz, die fachliche Angemessenheit, kulturelle Sorgfalt und Akzeptanz eines Ergebnisses verantwortet.

### Ritualstation

Eine Ritualstation ist eine stabile inhaltliche Funktion der gemeinsamen Kernhandlung. Sie bleibt in allen sechs Fassungen in Bedeutung und Handlungsfolge erhalten und wird stilistisch unterschiedlich erzählt und illustriert.

### Promptotype

Ein Promptotype ist eine überprüfbare Verbindung zwischen gepflegtem Projektwissen, identifizierbaren Artefakten, einem lauffähigen Werkzeug und dokumentierten Akzeptanzgründen.
