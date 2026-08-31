# Plan zur inhaltlichen Korrektur

## Geltungsstand

Die öffentliche Website funktioniert technisch. Ihr aktueller Inhalt mit drei eigenständigen Erzählwelten ist fachlich überholt und besitzt keine Nutzerabnahme. Bibliotheksumzug und Waschküchenabschied bleiben als dokumentierte Erprobungsentwürfe erhalten. Sie gehören nicht zur Zielfassung des Kinderbuchs.

## Zielbild

Eine gemeinsame Kernhandlung erklärt Rituale anhand von Floras Beobachtungen im Alltag, im Jahreslauf und an Übergängen. Die Handlung beginnt mit der Frage nach dem Geburtstagslied und führt über den Vergleich mit einer Routine zu Floras eigenem Entwicklungsschritt. Flora bereitet einen selbstständigen Weg zum Gemeinschaftsgarten vor, reagiert auf eine Baustelle und nutzt einen vereinbarten Hilfepunkt. Die Gemeinschaft erkennt ihre Vorbereitung, Entscheidung und ihr Hilfeholen an. In einer Ritualwerkstatt entsteht daraus eine freiwillige und veränderbare Form für künftige neue Verantwortungen.

Das Regal zeigt sechs stilistische Fassungen dieser Handlung. Drei Bild- und Schreibstile werden jeweils mit den Covermotiven `Innenwelt` und `Ritualweg` verbunden. Die Ereignisfolge und die Bedeutung der sieben Ritualstationen bleiben in allen Fassungen gleich.

## Zu bewahrende Bestandteile

- die Navigation mit `Bücher` und `Rituale`
- das Regal mit zwei Reihen und je drei Fassungen
- die integrierten Leseproben, Bilder und Handlungsarchitektur
- die belegte Ritualseite mit Definition, Einordnung und Quellen
- die sieben stabilen Ritual-IDs
- die drei Bildsprachen Graphit und Gouache, Papiercollage und Gouache sowie Linolschnitt und Risograph
- die Promptregeln für Figurenkontinuität, Handbilanz, Anatomie und kulturelle Darstellung
- die ruhige Oberfläche ohne Raster, dekorative Trennlinien, Vergleichsmodus, Notizbuch oder Bearbeitungsmodus

## Zu ersetzende Bestandteile

- die drei voneinander getrennten Handlungsarchitekturen in `docs/data/stories.json`
- die Zuordnung der sechs Bücher zu Bibliothek, Waschküche und Gartenweg in `docs/data/books.json`
- Cover und Innenbilder, deren erzählerischer Gegenstand Bibliotheksumzug oder Waschküchenabschied ist
- Readertexte, die einen Ortswechsel ohne nachvollziehbaren Ritualanlass als Ritual behandeln
- Metadaten und Tooltips, die unterschiedliche Erzählwelten anstelle unterschiedlicher Stilfassungen ankündigen

## Umsetzung

1. Die zwölf Doppelseiten der Kernhandlung werden als gemeinsame Storystruktur in `docs/data/stories.json` angelegt.
2. Drei literarische Fassungen werden aus dieser Struktur entwickelt. Sie variieren Erzählperspektive, Satzbau, Wortschatz und Verdichtung.
3. `docs/data/books.json` erhält sechs Ausgaben aus drei Stilrichtungen und zwei Covermotiven.
4. Für jede Bildsprache werden Cover und mindestens zwei Doppelseiten aus denselben kanonischen Szenen erzeugt. Scene Census, Figurenanker und Handbilanz werden vor jeder Generierung festgelegt.
5. Buchregal und Reader werden auf die neue Datenstruktur umgestellt. Die Ritualseite bleibt als eigenständiger belegter Text erhalten.
6. Daten, JavaScript, Tastaturbedienung, responsive Ansichten und Assetpfade werden geprüft.
7. Storyverständlichkeit, kulturelle Darstellung, Anatomie und Hauptnavigation erhalten einen unabhängigen Review. Danach folgt die Nutzerabnahme vor der nächsten inhaltlichen Veröffentlichung.

## Akzeptanzkriterien

- Jede der sechs Fassungen beantwortet dieselbe zentrale Frage nach Form, Wiederholung und Bedeutung eines Rituals.
- Geburtstagslied und Zähneputzen erklären den Unterschied zwischen Ritual und Routine in einer konkreten Szene.
- Alltag, Jahreslauf und Übergang sind innerhalb einer zusammenhängenden Handlung erkennbar.
- Floras eigener Übergang beruht auf einer realen, vorbereiteten Verantwortung und einer freiwilligen Anerkennung.
- Hilfeholen wird als Teil verantwortlicher Selbstständigkeit dargestellt.
- Kulturell oder religiös gebundene Beispiele besitzen konkrete Bezeichnung, Kontext und Quellen. Flora führt diese Formen nicht nach.
- Bibliotheksumzug und Waschküchenabschied erscheinen in keinem öffentlichen Buchreader der Zielfassung.
- Bild- und Schreibstile unterscheiden die Fassungen. Ereignisfolge und Ritualbedeutung bleiben gleich.
- Jede öffentliche Illustration besteht die dokumentierte Figuren-, Hand-, Anatomie- und Repräsentationsprüfung.
- Der öffentliche Status wechselt erst nach technischer Beobachtung, fachlicher Prüfung und Nutzerabnahme von `preview` zu einer freigegebenen Fassung.
