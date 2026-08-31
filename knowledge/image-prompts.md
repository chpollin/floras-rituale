---
type: specification
title: Image Prompts
project:
  name: Floras Rituale
  repository: https://github.com/chpollin/floras-rituale
method:
  name: Promptotyping
  url: https://dhcraft.org/Promptotyping/
created: 2026-08-31
updated: 2026-08-31
tags: [writing, promptotyping, image-generation, quality-assurance]
status: draft
related: [design, characters, story, rituale, governance, INDEX]
query-topics: [floras-rituale-image-prompts, anatomy, character-continuity, representation, image-qa]
---

# Image Prompts

Dieses Dokument spezifiziert Aufbau und Prüfung der Bildprompts. Es reagiert auf zwei beobachtete Anatomiefehler. Die erste Fassung der neuen Alltagsdoppelseite zeigte eine körperlose zusätzliche Hand am Notizbuch. Flora hatte zugleich eine Hand am Ohr und eine Hand auf dem Fensterbrett. Eine Coverfassung zeigte am unteren Bildrand mehrere abgeschnittene Hände, darunter eine Hand mit zwei Daumen. Beide Fehler entstanden durch erzählerisch nicht zugeordnete Gesten.

## Ursachenanalyse

Der fehlerhafte Doppelseitenprompt kombinierte Hören, Zeichnen und räumliches Überblenden. Zugleich verlangte er zahlreiche Personen mit gegenläufigen Gesten. Die Formulierung zu ineinanderfließenden Linien war in unmittelbarer Nähe zu Armen und Händen platziert. Das Modell behandelte die zeichnende Hand als eigenständiges Erzählzeichen.

Der fehlerhafte Coverprompt verwendete ein von vielen Händen gehaltenes Band als Gemeinschaftssymbol. Die Hände waren dekorative Randmotive ohne Figurenidentität, Armverlauf oder räumlichen Körperbezug. Diese offene Zahl ähnlicher Greifformen begünstigte doppelte Daumen und uneindeutige Handgelenke. Hände dürfen deshalb keine anonymen Symbole oder Rahmenelemente bilden.

## Promptarchitektur

Jeder neue Prompt enthält die folgenden Abschnitte in dieser Reihenfolge.

1. `Visual system` beschreibt Medium, Palette, Papier, Kontur und Detailhierarchie.
2. `Scene census` legt die exakte Zahl sichtbarer Personen fest und lässt keine unbenannten Hintergrundfiguren zu.
3. `Character anchors` hält wiederkehrende Gesichter, Proportionen, Kleidung und erkennbare Merkmale aus [[characters]] fest.
4. `Scene geometry` beschreibt Format, Bildzonen, Blickführung und freie Bereiche.
5. `Cast and action ledger` weist jeder sichtbaren Person genau eine primäre Handlung zu.
6. `Hand and object ledger` ordnet jede sichtbare Hand einer Person, einem Arm und einer Handlung zu.
7. `Representation constraints` regelt Beziehungen, Kleidung, physiognomische Variation und kulturelle Grenzen.
8. `Invariants and avoid` nennt bewahrte Eigenschaften und konkrete Ausschlüsse.

## Figuren- und Handbilanz

Vor jeder Generierung wird eine Tabelle ausgefüllt.

| Figur | Position | Primäre Handlung | Linke Hand | Rechte Hand | Sichtbare Hände |
|---|---|---|---|---|---:|
| Flora | linke Bildhälfte am Fenster | hört drei Geräusche | liegt auf dem Fensterbrett | berührt das Ohr | 2 |
| Bezugsperson A | rechte Bildhälfte am Tisch | reicht eine Schale | stützt die Schale | hält die Schale | 2 |
| Bezugsperson B | rechte Bildhälfte am Tisch | hört zu | unterhalb der Tischkante | liegt auf dem Tisch | 1 |

Eine Person erhält pro Bildzone eine primäre Handlung. Zeichnen, Hören, Greifen und Zeigen werden nicht gleichzeitig derselben Figur zugewiesen. Hände außerhalb des Bildausschnitts oder unterhalb einer Tischkante werden ausdrücklich als unsichtbar festgelegt. Metaphorische Übergänge verlaufen durch Haare, Fäden, Dampf, Pflanzen, Architektur oder Wege. Sie kreuzen keine Handgelenke, Finger oder Gesichter.

Angeschnittene Hände am Bildrand sind ausgeschlossen. Eine Hand erscheint nur, wenn die zugehörige Figur benannt ist und Handgelenk, Unterarm, Ellenbogen sowie Schulter im Bild oder durch eine einzige eindeutige Verdeckung nachvollziehbar bleiben. Banner, Bänder, Karten und Rahmen werden nicht von einer Reihe körperloser Hände getragen. Gruppenbeteiligung wird über Blickrichtungen, Sitzordnung, wiederkehrende Gegenstände und gemeinsam genutzte Räume dargestellt.

Ein Cover darf Floras Gesicht, Hals, Schulter und Oberkörper anschneiden. Unterarme und Hände bleiben vollständig außerhalb des Ausschnitts, sofern der Prompt keine konkrete Handlung mit Händen vorsieht. Bekleidete Schulterflächen zählen nicht als anonyme Gliedmaßen. Der Prompt benennt diesen erlaubten Anschnitt ausdrücklich.

## Personenzahl und Staffelung

Eine komplexe Doppelseite zeigt höchstens vier Personen mit vollständig sichtbaren Händen. Weitere Menschen werden angeschnitten, von hinten gezeigt oder mit verdeckten Händen dargestellt. Gemeinsame Tischszenen vermeiden viele überkreuzte Arme. Übergabehandlungen werden mit einer einzelnen Schale oder Karte inszeniert.

## Repräsentation

Wiederkehrende Figuren erhalten spezifische individuelle Merkmale. Variation entsteht über Physiognomie, Haartyp, Hauttöne, Alter, Körperform und sichtbare Alltagserfahrung. Kleidung bleibt zeitgenössisch und funktional. Beziehungen werden durch Vertrautheit, geteilte Aufgaben, Blickkontakt und räumliche Nähe erzählt.

Der Prompt vermeidet eine aufgereihte Mustergruppe, ethnisch codierte Kleidung, exotisierende Räume und stereotype Familienrollen. Die Bezugsgemeinschaft wird über mehrere Bilder hinweg mit denselben Personen erzählt. Unterschiedliche Hauttöne dienen nicht als alleinige Figurenmerkmale.

Formulierungen wie `culturally neutral` werden nicht verwendet. Sie erzeugen häufig ein unmarkiertes europäisches oder nordamerikanisches Standardmilieu. Der Prompt benennt stattdessen das konkrete Quartier, die wiederkehrenden Beziehungen und alltagspraktische Gegenstände. Keine Person wird allein wegen eines demografischen Merkmals ergänzt.

## Coverfamilie Ritualweg

Die zweite Coverfamilie zeigt dieselben sieben kanonischen Stationen als zusammenhängenden Weg. Dadurch wird die Ritualfolge unmittelbar lesbar, während die erste Coverfamilie die Gegenstände und Orte einer einzelnen Geschichte in Floras Innenwelt bündelt. Die Stationen bleiben über alle drei Techniken konstant: Morgenfenster, gemeinsames Geburtstagsessen, vier Jahreszeitenzeichen, Lichtweg, gemeinsames Vorlesen, freiwillige Anerkennung und Ritualwerkstatt.

Für komplexe Cover gilt eine Zonenbilanz statt einer globalen Handbilanz. Jede Station besitzt eine klar begrenzte Bildinsel mit höchstens einer Handlung. Kleine Gruppen werden über Körperhaltung, Blickrichtung und einen gemeinsamen Gegenstand verbunden. Körperlose Hände, angeschnittene Randfiguren und Reihen gleicher Greifgesten bleiben ausgeschlossen. Beim gemeinsamen Vorlesen betrachten ein Kind und eine erwachsene Person dasselbe Buch. Die Anerkennungsstation zeigt Flora mit zwei vertrauten Erwachsenen, einem unberührten Erinnerungszeichen und einer leeren Wahlkarte. Die Ritualwerkstatt verwendet Karten und Stifte in einer körperteilfreien Aufsicht.

Die drei generierten Fassungen verwenden dieselbe Semantik in verschiedenen visuellen Systemen:

| Fassung | Technik | Kompositionsprinzip |
|---|---|---|
| D | Graphit, Farbstift und Gouache | organischer Rundweg mit sieben nummerierten Szenen |
| E | Papiercollage und Gouache | sieben nummerierte Papierinseln entlang einer Punktspur |
| F | Linolschnitt und Risograph | sieben nummerierte Torfelder auf einer kreisförmigen Route |

Die Produktionsprompts und Korrekturen stehen mit sichtbaren Prüfkriterien in `assets/manifest.json`. Eine erste Ritualweg-Serie verwechselte vertraute Lebenslaufbeispiele mit den sieben kanonischen Projektstationen und zeigte Vorlesen sowie Mitbestimmung unzureichend. Die ersetzte Serie ordnet jeder Station eine eigene Bildzone zu und macht gemeinsames Lesen, freiwillige Anerkennung und Ritualwerkstatt sichtbar.

## Basistemplate

```text
Use case: illustration-story
Asset type: [cover or double-page spread]
Input images: [role of each reference]

Visual system: [medium, paper, contour, palette, detail hierarchy]

Character anchors:
- Flora: [stable face, body, hair, clothing]
- Care figure A: [stable individual description]
- Care figure B: [stable individual description]

Scene census: exactly [number] people. List every character ID. No unnamed background people.

Scene geometry: [format, zones, gutter, negative space, transition materials]

Cast and action ledger:
- Flora: [one position and one primary action]
- Figure A: [one position and one primary action]
- Figure B: [one position and one primary action]

Hand and object ledger:
- Flora left hand: [location and object]
- Flora right hand: [location and object]
- Figure A left hand: [location and object]
- Figure A right hand: [location and object]
- Hidden hands: [person and reason]
- Total visible hands: [number]

Representation constraints: recurring care circle; relationships shown through actions; contemporary everyday clothing; specific individual physiognomies; no staged diversity markers; no cultural shorthand.

Invariants: [what must remain identical]
Constraints: every visible hand connects continuously to one visible wrist and arm; exactly two arms per person; no merged bodies; no duplicated face; no disembodied body part; no text unless quoted verbatim; no logo; no watermark.
Avoid: cropped hands entering from any image edge; anonymous hands used as border decoration; repeated gripping gestures; unclear thumb count; [composition-specific risks]
```

## Reparaturprompt

Eine lokale Korrektur benennt genau den fehlerhaften Bereich und sperrt alle übrigen Bildeigenschaften.

```text
Use case: precise-object-edit
Input images: Image 1 is the edit target.
Primary request: remove only [precise defect] and reconstruct [occluded material].
Anatomy lock: [person] has exactly two arms and two hands. [Left-hand assignment]. [Right-hand assignment]. No other limb may appear in this zone.
Invariants: preserve characters, faces, poses, clothing, composition, palette and medium.
Constraints: change only the named defect and its immediately occluded background; add no person, limb, object or text.
```

## Qualitätsprüfung

Jedes Bild wird vor der Übernahme in Website oder Buchdaten in vier Schritten geprüft.

1. Die Gesamtansicht prüft Blickführung, Hierarchie, Weißraum und Seitenfalz.
2. Eine Figurenprüfung zählt pro Person Kopf, Arme, Hände, Fingeransätze und erkennbare Gelenkverbindungen. Jede sichtbare Hand wird bis zur zugehörigen Schulter verfolgt.
3. Eine Objektprüfung kontrolliert Griff, Blickrichtung, Berührung und Übergabe.
4. Eine Repräsentationsprüfung bewertet Rollenverteilung, wiederkehrende Identitäten, Kleidung, Raum und mögliche kulturelle Kurzschlüsse.

`qualityCriteriaDate` datiert die festgelegten Prüfkriterien. `qualityCriteria` führt sie aus. `qualityReview` dokumentiert anschließend Datum, Ergebnis und ausschließlich sichtbare Beobachtungen. Ein nicht sichtbares oder nicht sicher zählbares Merkmal erhält keine positive Feststellung.

Ein Bild mit unverbundener Hand, zusätzlichem Arm, doppeltem Daumen, verschmolzenem Gesicht oder unklarer Übergabe erhält den Status `rejected`. Eine reparierte Fassung wird als eigenes Asset gespeichert. Das verworfene Bild bleibt mit Fehlergrund nachvollziehbar und wird nicht veröffentlicht.

## Geprüfte Fassungen

Der visuelle Abschlussreview der eingebauten V2-Dateien erfolgte am 31. August 2026 in Originalauflösung. Die Dateien unter `assets/books/` sind mit den jeweiligen V2-Arbeitsdateien unter `assets/concepts/` identisch.

| Buchpfad und Asset | Sichtbare Personen | Sichtbare Hände | Beobachtete Komposition | QA-Ergebnis |
|---|---:|---:|---|---|
| A, `cover.png` | 1 | 0 | Gesicht, Hals, Schulter und Oberkörper Floras; keine Unterarme | pass |
| A, `spread-alltag.png` | 2 | 4 | Flora am Fenster, `CARE_A` mit Schale; freie Falzzone; keine Straßenfiguren | pass |
| A, `spread-uebergang.png` | 4 | 6 | Flora zeichnet, `CARE_B` hält die Karte, `NEIGHBOR_01` sitzt mit Stock; freie Falzzone | pass |
| B, `cover.png` | 1 | 0 | Bibliothek, Bücherwagen, vier Tätigkeitskarten und eine umgedrehte leere Karte in Floras Locken | pass |
| B, `spread-alltag.png` | 2 | 4 | Flora zeichnet im Werkstattheft, `FRIEND_01` hält eine Tätigkeitskarte; umgedrehte Karte für Auslassen; freie Falzzone | pass |
| B, `spread-uebergang.png` | 3 | 6 | Flora hält eine Katalogkarte, `CARE_B` einen Ablaufplan mit leerem Ausstiegsfeld, `FRIEND_01` eine Sprechkarte; umgedrehte Karte; freie Falzzone | pass |
| C, `cover.png` | 1 | 0 | Waschküche, Archiv, Aufnahmegerät, Wegekarte und mobile Raumelemente in Floras Locken | pass |
| C, `spread-alltag.png` | 2 | 4 | Flora hält ein Aufnahmegerät, `NEIGHBOR_01` sitzt mit erreichbarem Stock; freie Falzzone | pass |
| C, `spread-uebergang.png` | 3 | 6 | Flora zeichnet Wege, `CARE_A` hält ein gerolltes Stoffstück, `NEIGHBOR_01` sitzt mit Stock; freie Falzzone | pass |
| D, `cover-ritualweg.png` | wiederkehrende Figuren in drei getrennten Szenen | keine anonyme Randhand | sieben kanonische Stationen auf einem organischen Rundweg; gemeinsames Lesen, Anerkennung mit Wahlkarte, körperteilfreie Werkstattaufsicht | pass |
| E, `cover-ritualweg.png` | wiederkehrende Figuren in drei getrennten Szenen | keine anonyme Randhand | sieben kanonische Papierinseln auf einer Punktspur; gemeinsames Lesen und freiwillige Anerkennung | pass |
| F, `cover-ritualweg.png` | wiederkehrende Figuren in drei getrennten Torfeldern | keine anonyme Randhand | sieben kanonische Torfelder; gemeinsames Lesen, freiwillige Anerkennung und Werkstatt | pass |

Die V1-Fassungen von B und C bleiben als `superseded` erhalten. Ihre Gruppenszenen und Ritualmontagen entsprechen nicht mehr den eigenständigen Geschichten Bibliotheksumzug und Waschküchen-Abschied. Die vollständigen Produktionsprompts, Kriterien und datierten Ergebnisse stehen in `assets/manifest.json`.

Die erste V2-Fassung von B übersetzte die Beteiligungsoption `skip` bildlich als Springen oder Springseil. Diese Bedeutungsverschiebung wurde verworfen. Die veröffentlichte Fassung verwendet eine umgedrehte leere Karte und im Ablaufplan ein leeres Feld. Deutsche Funktionsbegriffe wie `auslassen`, `warten` oder `aussteigen` werden in Bildprompts künftig durch eine sichtbare Zustandsbeschreibung ergänzt.
