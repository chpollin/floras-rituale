---
type: specification
title: Governance
project:
  name: Floras Rituale
  repository: https://github.com/chpollin/floras-rituale
method:
  name: Promptotyping
  url: https://dhcraft.org/Promptotyping/
created: 2026-08-31
updated: 2026-08-31
tags: [writing, promptotyping, ai-ethics]
status: draft
related: [project, story, rituale, design, specification, handoff, journal, INDEX]
query-topics: [floras-rituale-governance, kulturvergleich, bildrechte, publikationsstatus, critical-expert]
---

# governance

Dieses Dokument regelt fachliche Autorität, kulturelle Sorgfalt, Bildrechte und Veröffentlichungsstatus. Es entscheidet über die Zulässigkeit eines Inhalts oder Assets; [[story]], [[design]] und [[specification]] tragen seine jeweilige fachliche Ausformung.

## Autorität und Prüfung

Die menschliche Projektverantwortung entscheidet über Buchpfad, inhaltliche Aufnahme und Veröffentlichung. Agents dürfen Varianten erzeugen, Quellen zusammentragen, Inkonsistenzen benennen und vorläufige Bewertungen formulieren. Nutzerabnahme, kulturelle Prüfung und Publikationsfreigabe bleiben menschliche Entscheidungen.

## Status externer Beobachtungen

Rückmeldungen aus Gesprächen oder schriftlichen Nachrichten sind persönliche Beobachtungen mit dem Status `unreviewed`. Ein sachlich prüfbarer Hinweis wird als Handoff-Punkt aufgenommen. Nach Prüfung wird sein dauerhafter Gehalt in das zuständige Wissensdokument integriert oder begründet verworfen. [[journal]] weist das Ergebnis nach; der erledigte Punkt wird aus [[handoff]] entfernt.

## Kulturell spezifische Rituale

Ein kulturell spezifisches Ritual wird erst für eine Veröffentlichungsfassung erwogen, wenn folgende Angaben vorliegen:

- konkret benannte Gemeinschaft, Ort und zeitlicher Kontext
- belastbare und möglichst gemeinschaftsnahe Quelle
- gegenwärtiger Status der Praxis
- Einordnung als öffentlich beschreibbar, eingeschränkt oder geschützt
- dokumentierte fachliche oder gemeinschaftliche Prüfung
- klare Trennung zwischen Beschreibung und Einladung zur eigenen Anwendung

Heilige Gegenstände, Zeremonialkleidung, identitätsgebundene Muster und geschützte Handlungen werden nicht als dekoratives Material oder Familienbastelei übernommen. Eigene Familienrituale übersetzen Funktionen wie Anerkennung, Zugehörigkeit und Übergang in neu entwickelte Formen.

## Kinderschutz und Übergänge

Übergangsrituale im Buch beruhen auf Zustimmung, Vorbereitung und beobachtbarer Anerkennung. Sie enthalten keine Mutprobe, Demütigung, körperliche Gefährdung oder überraschende Prüfung. Das Kind benennt mit, was es selbstständig kann und wobei Unterstützung weiter gewünscht ist.

## Bildrechte und Assetstatus

Jedes veröffentlichbare Bildasset braucht einen Eintrag in `assets/manifest.json`. Der Eintrag nennt Erstellungsweise, verwendete Eingabebilder, Rechtezustand und Publikationsstatus.

Die Statuswerte bedeuten:

- `draft` kennzeichnet interne Entwürfe ohne Publikationsfreigabe.
- `preview` kennzeichnet eine von der Projektverantwortung freigegebene öffentliche Arbeitsfassung. Der Status erteilt keine Lizenz zur Weiterverwendung und ersetzt keine abschließende Rechteprüfung.
- `cleared` kennzeichnet fachlich und rechtlich geprüfte Assets für die öffentliche Site.
- `restricted` kennzeichnet Assets, die im Arbeitsbestand bleiben und nicht nach `docs/` kopiert werden dürfen.

Referenzbilder belegen Stilbeobachtungen und erhalten dadurch keine Publikationsfreigabe. Fiktionale Figuren sind der Standard. Reale Kinder werden nur mit dokumentierter Einwilligung der Sorgeberechtigten dargestellt.

## Publikationsgrenze

GitHub Pages veröffentlicht ausschließlich den Inhalt von `docs/`. Eine Datei wird erst nach `docs/assets/` übernommen, wenn ihre Aufnahme bewusst entschieden wurde. Die Projektverantwortung hat am 31. August 2026 die Veröffentlichung der aktuellen Website als öffentliche Arbeitsfassung beauftragt. Referenzbilder bleiben außerhalb des Repository-Exports. Das öffentliche Repository erhält vorerst keine offene Lizenz.
