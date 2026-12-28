# Gemeinsame Mathematikbühne

Nach `npm ci` erzeugt `npm run math:studio` drei Seiten im lokalen Ordner `.look/math/`. Sie laufen im Browser ohne Server. In `gallery.html` lassen sich sechs Szenen mit einem gemeinsamen Regler vor- und zurückspulen. In `studio.html` liegen die Kiesel zum Ausprobieren. **`components.html` ist das Verzeichnis der Bausteine**. Zum Prüfen `npm run test:math` und mit installiertem Chromium `npm run math:tour` aufrufen.

## Vorhandene Bausteine finden

- Suche nach einer Lernhandlung wie „Etwas konstruieren“, einer Funktion wie `track`, einem Thema, einer Werk-ID oder einem MSC-Code wie `97I50`. Bereich und Jahrgang grenzen die Ergebnisse ein. „Nur direkte Verwendung“ zeigt, welche Werke den Baustein selbst einbinden.
- Wähle eine Datei. Die Importzeile ist für `src/<id>/main.js` gedacht. Entferne alle Namen, die du nicht brauchst. Die Vorschaubilder verlinken auf die vollständigen Titelbilder. Über die Werk-ID gelangst du zum Quelltext. „Bausteine des Werks“ zeigt alle verwendeten Dateien einer Produktion.
- Beispiel für zwei Bildwelten mit demselben Material ist `components.html#material/crystal.js`. Die Glasoberfläche taucht im [Kugelschnitt](../../src/m13e04/main.js) und im [Wassertropfen](../../src/m13l01/main.js) auf. Der optische Brechungsindex gehört zum Material, der Schnittkreis zur Geometrie, die Kamerafahrt zur Szene.
- Vor einer Änderung die Importwege ansehen. Nach der Änderung erzeugt der zweite Aufruf alle betroffenen Pakete neu. Bei mehreren Eingabedateien genügt ein gemeinsamer Aufruf.

```sh
npm run math:uses -- material/crystal.js
npm run math:uses -- --build material/crystal.js
node tools/math/dependencies.js --json core/motion.js tasks/handles.js
```

Der [Index](../../tools/math/dependencies.js) verwendet die aufgelösten Importe von esbuild vor dem Entfernen ungenutzten Codes. Er berücksichtigt Stylesheets und die vom Build eingefügten Grunddateien. Pro Werk zeigt er einen kürzesten Weg zu einer der angegebenen Dateien. Ein geänderter Export kann unbenutzt sein und das Paket dadurch bytegleich bleiben. Bei Änderungen am Build, an Metadaten oder beim Entfernen von Importen den vollständigen Build ausführen. Nach Änderungen am Quelltext das Atelier neu erzeugen.

## Maßstäbe und Kamerafahrten

Im Bausteinverzeichnis nach „Jahreskarte“ suchen und die Vorschau öffnen. Den Ring auf ein Gefäß setzen und den Regler bewegen. Für die sieben Schuljahre im Player `npm run mathematics` starten und die lokale Adresse mit `#tal/7` öffnen. `node tools/math/guide-tour.js` prüft die Navigation samt Suche, Rückkehr und der Variante ohne Hintergrundzeichnung.

- [Kartenfenster](models/map-window.js) arbeiten in Metern nach Osten und Süden. In `mapWindow([4.5,2.5])(k)` bezeichnet k die Zoomstufe ab null. `at([x,y])` liefert die relative Bildlage, `world([u,v])` den Ort. Bei doppelter Breite und Höhe viertelt sich der Bildanteil eines festen Gegenstands. `mapFlight` hält bei fehlenden Auflösungen die letzte vollständige Ansicht und startet auch Richtungswechsel am sichtbaren Ort.
- [Kartenebenen](view/map-layers.js) zeichnen die Nachbarauflösungen im selben Koordinatensystem und blenden nur im überstehenden Rand über. Für ein einzelnes Werk genügt `mapLayers` mit einem kleinen Speicher. Für die [Jahreskarte](../../tools/math/guide-art.js) zeichnet ein [Worker](../../tools/math/guide-map.js) die sieben Raster einmal. Die Kamerafahrt verwendet nur diese Bilder. Ohne Bewegungen springt die Darstellung direkt zur Zielstufe. Es laufen keine Animationen weiter, wenn das Bild steht.
- Die [Landschaft](scenes/catchment-map.js) ist ein gezeichnetes Modell. Fläche und Maßstab beziehen sich auf die waagerechte Projektion. Das Dach bleibt an der Stelle (0, 0), während Pflanzen, Wege und die Umgebung hinzukommen. Die Grundfläche von 3 m² entspricht der Regensituation in 7L. Der sichtbare Ausschnitt ist anfangs 11,25 m² und zuletzt 46 080 m² groß.

## Ein Werk bauen

- Das [Fachverzeichnis](../../vision/mathematik/faecher.json) und der [Plan](../../vision/mathematik/README.md) liefern die Metadaten. `descriptor(id, summary, description)` erzeugt das deutsche `about.json`. Ein Werk hat eigene Texte, Aufgaben, Szenen und eine Vorschau in `src/<id>`. Die Prüfliste, Lösungen anderer Werke und Produktionsdaten werden nie in das Paket kopiert.
- Der Einstieg exportiert nichts. Er importiert nur die benötigte Bühne und ruft sie auf. `bundle(id)` schreibt das eigenständig spielbare Paket, überprüft Klassifikation, Format und Dauer, übernimmt die zwei lokalen Schriftdateien samt Lizenz und lässt ungenutzten Code weg.
- `stage/mount.js` liefert Überschrift, Bedienleiste, Abschluss und die Verbindung zu Ascent. Es gibt keine Lernkonten, externen Dienste oder Lesemarken mit Antworten. Das lokale Bild eines Werks darf in einer neutralen Marke stehen.
- Bei Eingriffen in gemeinsam benutzte Dateien alle abhängigen Pakete neu erzeugen, die Prüfbilder vergleichen und mit dem Quellcode zusammen einchecken. Erst nach fachlicher und technischer Abnahme mit `node tools/math/progress.js <Auftrag> "<Beleg>"` die [Arbeitsliste](../../vision/mathematik/fortschritt.json) aktualisieren.

## Darstellung variieren

Das Modell enthält mathematische Größen mit Einheiten. Die Darstellung übersetzt sie in Bildkoordinaten. Zeichnen darf keine Modellwerte ändern. Die [sechs Beispiele](scenes/tasting.js) verwenden dieselben Aufrufkonventionen, aber sehr verschiedene Bilder.

| Baustein | Gemeinsames Verhalten |
|---|---|
| `core/numbers.js`, `units.js` | Gekürzte rationale Zahlen, exakte Dezimaleingabe und Skalen, reproduzierbare Texturen |
| `core/expression.js` | Polynome in einer Variablen bis Grad 12 in begrenzter Schulnotation. Ein Wertetest widerlegt, der Koeffizientenvergleich begründet Gleichheit. Nenner mit freien Variablen bleiben ohne automatische Bewertung. |
| `core/time.js`, `motion.js`, `reel.js` | Sekundengenaue Schnitte, absolute Schlüsselbilder, verzögerte Bewegungen, kontrollierte Flugbahn, pausierbare Zeit und alternative Zustände bei reduzierter Bewegung |
| `models/` | Verteilung, Packung, Kreisgefäße, Überlauf, Koordinaten, Projektion, diskrete Verteilungen und Kennzahlen |
| `material/` | Farbrollen für Papier, Wasser, Dämmerung, Lehm, Nacht und Wiese. Reproduzierbare Schichten für Holz, Kiesel, Farn, Wald und Berglicht. |
| `view/` | Flächen mit Auflösungsanpassung, Kurven mit expliziten Definitionslücken, Achsen, Zahlenstrahl, Flächenstücke, Vektoren, verdeckte Kanten, Gefäße, Bruchstreifen und bewegliche Terme |
| `stage/film.js` | Feste Laufzeit aus dem Werkplan. Eine Schnittmarke enthält Zeit `at`, deutschen Text `say` und optional `math`, `spoken`, `alt` sowie einen eigenen Zeichner. Im Transkript kann man zu jedem Bild springen. |
| `tasks/` | Felder für exakte Antworten, Näherungswerte, Terme, Auswahl und offene Begründungen. `exercise` kombiniert sie mit unabhängigen Zeichnern oder eigenen interaktiven Werkzeugen. Nur prüfbare Antworten werden automatisch beurteilt. |
| `stage/tray.js` | Beispiel eines eigenständigen Spielraums mit Drag, Tippen, Tastatur, Gruppen, Umkehrung und abschaltbaren Kontaktgeräuschen |

Die Zeichenfunktion erhält `{ctx, w, h, p, m, model}`. `p` enthält die Farbrollen. `m.range(2, 5)` ist vor Sekunde 2 null, ab Sekunde 5 eins und dazwischen ein weicher Übergang. Bei reduzierter Bewegung springt es zwischen den Endzuständen. Erst nach dem Zeichnen wird auf die tatsächliche Bildschirmgröße skaliert. Für exakte Winkel gilt in `plane` immer `sameScale=true`. Ausschlüsse einer Funktion einzeln mit `exclude` setzen. Ein Schnitt oder Sprung darf keine verdeckten Datenpunkte erzeugen.

## Bausteine nach Lernziel

| Lernhandlung | Einstieg in den Quellcode | Entscheidende Eigenschaft |
|---|---|---|
| Jahreskarte und Maßstäbe | [Vorschau](../../tools/math/map-preview.js) | `mapWindow`, `mapTiles` und `mapFlight` halten Ortsangaben während der Fahrt in Metern fest. `mapTile`, `showMap` und `mapLayers` verwenden dieselbe Projektion für benachbarte Auflösungen. |
| Jahreskarte zeichnen | [Vorschau](../../tools/math/map-preview.js) | `catchmentMap` verbindet `gardenPlan`, `rosette`, `rainBarrel` und `glassRoof` mit `meadowFloor`, `grove` und `watercourse`. `raster` funktioniert auch im Worker. |
| Jahreskarte bebauen | [Vorschau](../../tools/math/map-preview.js) | `pitchedRoof`, `rail`, `footbridge`, `gravel` und `lilyPool` verwenden Meter für Länge und Breite. |
| Eine Vermutung durch Spielen entwickeln | [Wasserteiler](../../src/m07d01/main.js), [Insel im Glas](../../src/m07e01/main.js) | `live` verbindet diskrete Schalter mit der Simulationszeit. `observe` nimmt auch dieselben Instrumente wie ein späteres Arbeitsblatt an. `instrument` trennt Ziel und bewegte Anzeige. |
| Einen Vorgang in Ruhe ansehen | [Wasserportionen](../../src/m07d02/main.js), [Grundwert](../../src/m07e04/main.js) | `sequence` schneidet Kapitel aus derselben Zeitleiste. `shot.t` bezeichnet Filmzeit, `m.t` Kapitelzeit, `beat.t` Zeit seit Beginn der Zeile. Alle drei lassen sich direkt anspringen. |
| Etwas konstruieren | [Steg](../../src/m07d04/main.js) | `handles` nimmt die Griffposition in Bildkoordinaten entgegen und schreibt über dieselben Felder wie Tastatur und Regler. Prüfe für die Abgabe die Modellwerte. |
| Einen Griff nach einem Fehlversuch bewegen | [Zeitstreifen](../../src/m12d06/tour.js) | `drag` in `tools/math/drag.js` zieht im Ascent-Fenster per Maus oder Touch. Prüfe auch aus einer gescrollten Fehlermeldung heraus. `handles` hält die Höhe der Aufgabe während der Geste stabil. Die [Lupe](../../src/m11c01/tour.js) prüft zusätzlich einen Ortswechsel ohne Zwischenereignis. |
| Erst vorhersagen, dann beobachten | [Wasserstand](../../src/m07e03/main.js) | `afterAnswer` spielt eine Folge der bestätigten Konstruktion ab. Eine Änderung der Werte nimmt die Bestätigung zurück. `reveal` kann schon nach einem fachlichen Fehlversuch visuell helfen. |
| Eigene Zahlen miteinander vergleichen | [Quotient oder Produkt](../../src/m07d06/main.js) | `columns` kombiniert `table` mit einer Prüfzeile aus den eingegebenen Brüchen. Ein leerer Eintrag hat keinen Zahlenwert. |
| Einen Beweis legen oder formulieren | [Fünf gute Beispiele](../../src/m07f06/main.js) | `proof` speichert Abhängigkeiten zwischen Schritten. Offene Texte bleiben der Auswertung am Kriterienraster vorbehalten. |
| Einen Wertebereich begründen | [Letzter zulässiger Wert](../../src/m07g07/main.js) | `interval`, `ray` und `segment` unterscheiden Grenze, Zugehörigkeit, Richtung und gegebenenfalls das diskrete Sachproblem. |
| Exakte Winkel mit Bewegung verknüpfen | [Gefalteter Flügel](../../src/m07h04/main.js) | `angles` leitet die Markierungen aus den Strahlen ab. Vorzeichen und Innenwinkel in den mathematischen Koordinaten prüfen, dann erst auf die Zeichenfläche projizieren. |
| Ein Objekt aus Bedingungen konstruieren | [Brunnen](../../src/m07i06/main.js), [Außerhalb](../../src/m07i07/main.js) | `sketch` und `board` speichern den Konstruktionsweg. `commitment` übernimmt eine eigene Entscheidung in den nächsten Versuch. |
| Aus Messwerten eine Aussage ableiten | [Achse](../../src/m07j05/main.js) | `bars` und `bar-entry` übersetzen die angegebene Messskala in dieselbe Höhe für Zeichnung, Berührung und Tastatur. |
| Möglichkeiten vollständig erfassen | [Zwei Farben](../../src/m07k04/main.js) | `outcomes`, `pair-grid` und `matrix` trennen ein geordnetes Paar von seiner Summe. `trials` zeigt Einzelversuch und Häufigkeiten. |
| Den Übergang von einer Einheit zur anderen zeigen | [Ein Millimeter](../../src/m07l02/main.js) | `stack` liefert Körper zu jeder Filmzeit. `solid` projiziert die Kanten und Flächen. Tests prüfen Volumenerhalt und Kollisionen während des Umbaus. |
| Eine Entscheidung durch Gegenbeispiel kippen | [Beet](../../src/m07l06/main.js) | `catchment` trennt Regen, Sammelverlust, Vorrat und Überlauf. `budget` hält die Einheit für alle Streifen konstant. Das Gegenbeispiel wird mit der eigenen Messung geprüft. |
| Felder in Säulen überführen | [Paare zweier Würfel](../../src/m07k04/main.js) | `lanes` verschiebt in zwei Schritten ganze Zeilen, dann ganze Spalten. Vorab Start- und Zielmitten sowie Mindestabstand einschließlich Rand angeben. Zwischenstände sind zu jeder Zeit in beiden Richtungen abrufbar. |
| Werte mit ihrem Ursprung bewegen | [Fünf Regentage](../../src/m07j04/main.js) | `orderedBars` lässt die Messskala ruhen, während sich Werte und Namen zu Paaren sammeln. `rankTransit` setzt die Paare über `rankPaths` um. Für `sort` die Zeit linear führen. Die einzelnen Schritte bremsen selbst ab. Bei `sort = 0` und `sort = 1` zeigen die Säulen wieder echte Höhen. |
| Messwerte sichtbar sortieren | [Glockenblumen](../../src/m08j01/main.js) | `rankPaths` lässt nur direkte Nachbarn auf gegenläufigen Halbkreisen tauschen. Gleiche Werte behalten ihre Reihenfolge. Eine Einheit ist der Platzabstand. In beiden Richtungen gleich skalieren und eine halbe Einheit über und unter jeder Reihe freilassen. |
| Einen Pfad seinem Ergebnis zuordnen | [Keimlinge](../../src/m10h02/main.js) | `seedLaw` führt eine Spur von der Zeile zur passenden Säule. Überdeckungen mit anderen Säulen vermeiden. Segmente immer an der berechneten Höhe erscheinen lassen. |

### Bildfolgen gestalten

Eine Szene darf eine eigene Kamera, Lichtstimmung und Zeit erhalten. Das mathematische Modell bleibt wiederverwendbar. Im [Gewächshaus](../../src/m07l01/main.js) gehören die Wolken, die Dachhaut und das Gewächs zu einer einmal gezeichneten Schicht. Regen, Rohr und Füllstand folgen der Zeit. Auf der [Fensterbank](../../src/m07l07/main.js) erscheinen dieselben Beziehungen als stille Nahaufnahme. Für den Rückgriff in späteren Jahren zeichnen `staff` und `glass` die Kerbe und die Innenform erneut aus den tatsächlichen Maßen.

1. Skizziere für jeden Schnitt zuerst den Gegenstand, die unveränderte Größe und die Veränderung. Der Text benennt den Zusammenhang, das Bild macht ihn nachprüfbar.
2. Benutze `layer` für unbewegliche Strukturen und eine feste Zufallsfolge für Maserung, Blätter oder Stichproben. Eine neue Bildwiederholung darf weder die Aufgabe ändern noch eine neue Stichprobe ziehen.
3. Lege jeden Übergang mit `track`, `range` oder `stagger` fest. Eine zeitversetzte Bewegung braucht auch bei einem Sprung im Transkript ein eindeutiges Bild. Bei reduzierter Bewegung die wesentlichen Zustände und Beschriftungen erhalten.
4. Bei einer offenen Erkundung darf die Ansicht auf jeden Versuch reagieren. Bei einer Vorhersage trenne Eingabe und Auflösung. Zahlenwert und Begründung dürfen unterschiedliche Rückmeldungen brauchen. Eine Selbstkontrolle bleibt erkennbar.

### Eine Darstellung mit einer anderen verbinden

Aus derselben Größe lassen sich mehrere Ansichten gewinnen. Im [Film über Raten](../../src/m07d03/main.js) geht eine konstante Rate über die Funktion `supply` in den Wasserstand ein. Eine Uhr, eine Tabelle und eine Gerade zeigen daraufhin Zeit, Menge und deren Verhältnis. Die beiden Achsen können verschiedene Einheiten verwenden. Das [Beet](../../src/m07e02/main.js) dagegen behält seine festen Zellen, während `frame` den Grundwert wechselt. Dieselbe Auswahl liefert zwei Anteile.

Mathematisch wesentliche Größen haben eigene Tests. Beispiele sind alle 64 Wehrstellungen, die Grenze des Durchflusses, der Bezugswert null und die Unterscheidung zwischen jährlicher Rundung und reiner Anzeige in Cent. `core/transitions.js` interpoliert nur Bewegungen. Eine neue Einstellung beginnt am gerade sichtbaren Bild. Die Gegenrechnung verwendet das exakte Ziel.

### Wiederverwendung ab Klasse 8

| Lernhandlung | Beispiel | Worauf es ankommt |
|---|---|---|
| Eine Formel kopieren | [Die Werkstatt spart](../../src/m08a05/main.js) | `sheet` übersetzt relative Bezüge. Die Rechenregel wird an den Ausdrücken und den tatsächlichen Zellen geprüft. |
| Ein Stück drehen oder auseinanderziehen | [Quadrat](../../src/m08b02/main.js) | `models/dissection` trennt starre Bewegung und Flächeninhalt. `view/pieces` hält die Beschriftung beim Drehen lesbar. |
| Messpunkte verschieben | [Pegelschreiberin](../../src/m08c06/main.js) | `graph` verwendet dieselbe Skala für Zeichenfläche und Zeiger. `lineChart` beschreibt nur das erfasste Intervall und erhält waagerechte Teilstücke. |
| Zwei Bedingungen verknüpfen | [Saatgut](../../src/m08d07/main.js) | `solvePair` unterscheidet einen Punkt, eine Gerade, die ganze Ebene und die leere Menge. `equation` prüft äquivalente lineare Gleichungen. Die Bedeutung der Lösung gehört in die Aufgabe. |
| Ausgeschlossene Werte sichern | [Offener Punkt](../../src/m08e06/main.js) | `reciprocal` trennt die Äste. `excluded` hält gesperrte Werte auch nach dem Kürzen fest. |
| Grenzen und Näherungen unterscheiden | [Drei sichere Stellen](../../src/m08f07/main.js) | `roots` liefert rationale Schranken und Heron-Schritte. `radical` und `piTerm` prüfen exakte Ausdrücke unabhängig von der Anzeige gerundeter Zahlen. |
| Lagen vergleichen | [Boot](../../src/m08g01/main.js), [Streckung](../../src/m08h02/main.js) | `orbitGrip` überführt eine Kreisbewegung in einen Winkel, `coordinates` koppelt die Zeichnung an exakte Felder. Für die eigenen Punktnamen Platz an den Achsen lassen. |
| Abhängige Ereignisse untersuchen | [Jeder Ast](../../src/m08i02/main.js) | `urn` liefert für jeden Weg bedingte Anteile und die Pfadwahrscheinlichkeit. Die Beschriftung stammt aus demselben Knoten wie der gezeichnete Ast. |
| Einen Versuch beurteilen | [Wiesenvergleich](../../src/m08j07/main.js) | `sample` zieht mit der gewählten Regel. Die Aufgabe bleibt bei der realisierten Stichprobe, bis ein neuer Versuch ausdrücklich ausgelöst wird. |
| Ein Netz in Bewegung setzen | [Rindenhaus](../../src/m08k01/main.js), [Dose](../../src/m08k04/main.js) | `plate` trägt die Textur im eigenen Koordinatensystem. `painterOrder` schneidet Polygone zur Verdeckung. Beim Zylinder ist die Bogenlänge die Modellgröße, die Zahl der gezeichneten Streifen steuert die Auflösung. |
| Eine Anordnung prüfen | [Würfelmodell](../../src/m08k07/main.js) | `blocks` nimmt Stapelhöhen entgegen. `voxelField` zählt Volumen und Außenflächen. Auch die räumliche Lage prüfen, wenn nur ein bestimmter Bauplan zulässig ist. |
| Dasselbe Wasser auf drei Skalen verfolgen | [Fass](../../src/m08l03/main.js), [Überlauf](../../src/m08l07/main.js) | `storage` rechnet in Minuten, Litern und dm². Die Füllhöhe erscheint in cm. `knots` hält die Knickzeit bei Erreichen der Kapazität oder beim Leerlaufen exakt fest. |

Für eine neue räumliche Szene zuerst Scharniere, Kantenpaare und die Längen der Flächen im Modell testen. Die Kamera aus `fit` projiziert danach auch Hilfslinien und Schatten. Eine gerade Kante bleibt beim Drehen gerade. Maßzahlen lesbar in Bildkoordinaten setzen. Werden die Kreise eines Zylindernetzes zum Rechnen benutzt, gilt der analytische Umfang auch während des Abrollens.

Eine Antwort kann aus einem Bauplan, einer Zeichnung und einer Rechnung bestehen. Ein Schritt mit `validate` prüft zusätzlich zur Rechnung die Konstruktion. Mit `afterAnswer` lässt sich danach die physische Konsequenz zeigen. Die Abnahmetour sollte auch eine richtige Rechnung mit einer falschen Zeichnung versuchen und die Rückmeldung prüfen.

### Werkzeuge ab Klasse 9

| Was soll sichtbar werden? | Einstieg | Gemeinsam verwendete Teile |
|---|---|---|
| Von einer Bewegung zum Beweis | [Seil](../../src/m09a01/main.js), [Fußpunkt](../../src/m09a04/main.js) | `rope` erhält die Länge des Seils. `pythagoras` setzt Projektionen und Höhe aus derselben rechtwinkligen Figur zusammen. Geometrie vor der Projektion prüfen. |
| Messen und Runden | [Rampe](../../src/m09b06/main.js) | `trig` liefert die Seiten und den Winkel. `measured` wertet trigonometrische Ausdrücke im gewählten Winkelmaß aus. Den Toleranzbereich in der jeweiligen Einheit festlegen. |
| Größenordnungen und Potenzen | [Ziffer](../../src/m09c02/main.js), [Exponent](../../src/m09c08/main.js) | `decades` hält Dezimalstellen exakt. `notation` setzt Brüche, Potenzen und Wurzeln verschachtelt mit gemeinsamer Mittelachse. |
| Denselben Graphen wiedererkennen | [Drei Namen](../../src/m09d05/main.js) | `quadratic` erlaubt drei Ausgangsformen. `parabola` zeichnet einen exakten Bézierbogen. `asVertex` prüft, ob die verlangte Form tatsächlich vorliegt. |
| Welche Lösungen sind möglich? | [Diskriminante](../../src/m09e04/main.js), [Wurzeln](../../src/m09e07/main.js) | `discriminant` entscheidet über die Anzahl exakt. `exactRoot` vergleicht auch unterschiedlich geschriebene Wurzelterme. |
| Schranken oder Messungen am Kreis | [Vielecke](../../src/m09f03/main.js), [Ufer](../../src/m09f07/main.js) | `circle-bounds` vergleicht ein- und umbeschriebene Vielecke. `chord` bestimmt die beiden Blickrichtungen direkt aus den Kreispunkten. |
| Drehkörper und Schnitte | [Drehbank](../../src/m09g01/main.js), [Kugel](../../src/m09g06/main.js), [Papier](../../src/m09g03/main.js) | `revolution` liefert Radius und Normalen. `turned` zeichnet mit Tiefenpuffer auch offene Ausschnitte. Bei Papiermodellen mit `seams`, `folding` und `wire` echte Kanten und Nachbarschaften abfragen. |
| Eine unzulässige Umkehrung | [Rückweg](../../src/m09h05/main.js) | `equivalences` trennt Folgerung und Äquivalenz. Bei jeder Umformung die zulässigen Werte und die Richtung festlegen. |
| Folge, Summe und Tabelle | [Saison](../../src/m09i03/main.js), [Summe](../../src/m09i05/main.js) | `series` unterscheidet den Startindex vom Zähler der Summanden. `ledger` verwendet dieselben Eingabefelder und Prüfungen wie das Übungsblatt. |
| Reihenfolge oder Auswahl | [Vögel](../../src/m09j03/main.js), [Fernglas](../../src/m09j07/main.js) | `counting` zählt mit ganzen Zahlen. `arrange` vertauscht Objekte. `collection` hält die einzelnen Entscheidungen für eine nächste Aufgabe fest. |
| Vom Versuch zum allgemeinen Argument | [Uferwechsel](../../src/m09k02/main.js), [Lagen](../../src/m09k04/main.js) | `observations` protokolliert unterschiedliche Messpunkte. `splitSight` trennt Innenlage, Außenlage und Randfall. Beim Beweis mehrere zulässige Reihenfolgen berücksichtigen. |
| Höhen, Volumina und Zeiten verknüpfen | [Skala](../../src/m09l03/main.js), [Uhr](../../src/m09l05/main.js) | `basin` erweitert das Gefäß aus Klasse 7. `gauge` setzt zwei Marken, `levelCurve` verbindet sie mit `storage` aus Klasse 8. Das Diagramm wird in gleichmäßigen Höhen abgetastet, damit die steile Anfangsphase erhalten bleibt. |

Ein [Kurztest](../../src/m09l06/main.js) führt nach der ersten Lösung mit `shortTest` zu einer unabhängigen Probe. Variiere neben den Zahlen auch die Blickrichtung oder die gesuchte Größe. Die zweite Probe beginnt ohne eingeblendete Hilfen der ersten. Bei der Abnahme beide Aufgaben richtig und mit einem typischen Irrtum durchspielen.

Die [Zeitkurve](models/level-curve.js) zeigt den Übergang von der Rechnung zur Darstellung. Einen `Fraction`-Wert erst an der Grenze zur Zeichnung mit `.number()` umwandeln. Ein Bruch wie `27/2` ist als Zeichenkette ein mathematischer Ausdruck. Die reine JavaScript-Zahlenumwandlung kann ihn nicht lesen.

Auch wenn Zähler und Nenner einzeln den Zahlenbereich der Darstellung übersteigen, rundet `Fraction.number()` den Quotienten als Ganzes auf die nächstgelegene darstellbare Zahl. Bei halbem Abstand entscheidet die gerade letzte Binärstelle. Damit bleibt etwa die Wahrscheinlichkeit für null Treffer bei 256 unabhängigen Versuchen mit je 1 % Trefferchance als Balkenhöhe nutzbar. Sehr kleine positive Werte können bei der Umwandlung zu null werden. Für Grenzentscheidungen, Vergleiche und Lösungen bis zuletzt die exakten Brüche verwenden.

### Werkzeuge ab Klasse 10

| Was sollen Lernende tun? | Einstieg | Gemeinsam verwendete Teile |
|---|---|---|
| Eine Regel auf ein lebendiges Bild anwenden | [Farn](../../src/m10a01/main.js), [Vergleich](../../src/m10l01/main.js) | `rounds` enthält den Zustand vor und nach jedem Schritt. Die Blätter in `unfurl` benutzen dieselben Gelenke für Austrieb und ruhige Darstellung. Die gezählte oder gemessene Größe im Text ausdrücklich benennen. |
| Eine Umkehrung nachvollziehen | [Spiegelung](../../src/m10b02/main.js) | `exponential` liefert Wert und Umkehrung. `expPath` zeichnet nur im zulässigen Bereich. Bei einer Spiegelung an y = x müssen beide Achsen dieselbe Einheit auf dem Bildschirm haben. |
| Drehen oder eine Bewegung messen | [Mühlrad](../../src/m10c01/main.js), [Feder](../../src/m10k01/main.js) | `instrument` koppelt Handbewegung, Tastatur, Einzelschritt und Ruhemodus. `drum` hält einen laufenden Zeitabschnitt fest, `drift` alle vollen Sekunden bis zum Ende. Mit `finished` bleibt ein vollständiger Messstreifen stehen. |
| Terme konstruieren | [Nullstellen](../../src/m10d07/main.js) | `schoolPolynomial` rechnet mit rationalen Koeffizienten. `polynomialWith` prüft Grad, Vielfachheiten und vorgegebene Werte. Bedingungen einzeln rückmelden, ein richtiges Beispiel allein legt die Lösungsmenge selten fest. |
| Symmetrien erkennen und prüfen | [Frost](../../src/m10e01/main.js) | `sketchpad` bildet den Strich auf die gewählten Symmetrien ab. `testLine` macht sichtbar, welche Stellen denselben Wert haben. `rootRule` prüft den gewählten Umkehrzweig. |
| Einen Zustand wiederholt einsetzen | [Fixpunkt](../../src/m10f04/main.js) | `affineStep`, `stairs` und `orbitOfRule` verknüpfen die Übergangsvorschrift mit dem Anfangswert. Ein Fixpunkt kann auch abstoßen. Die Richtung der Änderung für Nachbarwerte separat prüfen. |
| Die Bezugsgruppe wechseln | [Wahrscheinlichkeitsbänder](../../src/m10g04/main.js) | `contingency` hält dieselben Zellzahlen für Baum, Tabelle und Bänder bereit. Für Wahrscheinlichkeiten `models/probability-flow.js` nehmen. `models/flow.js` beschreibt Wasser in einem Kanal. |
| Eigene Verteilungen vergleichen | [Waage](../../src/m10h01/main.js), [Obstwiese](../../src/m10h06/main.js) | `distribution` normalisiert nur mit der Option `counts`. `lawTable` verlangt genau die Summe eins und erlaubt rationale Anteile. `deviationSquares` kodiert Abstände durch Seitenlänge, Gewichte durch Flächenanteile. |
| Ein Beobachtungspaar verfolgen | [Wettergruppen](../../src/m10i03/main.js) | `paired` bewahrt alle Paare. `scatter` bewegt ganze Paare von der Tabelle in das Diagramm. `errors` zeigt beobachteten Wert minus Modellwert. Vermutete Wirkungen in `causes` als Hypothese kennzeichnen. |
| Ein Muster beweisen | [Mosaik](../../src/m10j01/main.js), [Rand](../../src/m10j07/main.js) | `gnomon` zählt den Eckstein einmal. `growSquare` projiziert dieselben Kacheln in wechselnden Ansichten. `truthLine` unterscheidet falsche Aussagen von Punkten außerhalb des Bereichs. |
| Die lokale Steigung untersuchen | [Zeitfenster](../../src/m10k05/main.js), [Knick](../../src/m10k07/main.js) | `secant` verlangt verschiedene Stellen und behält die Vorzeichen bei. `secantView` und `slopeLine` verwenden dieselbe Skala wie der Kurvenzug. Eine Tangente erst nach eigener Begründung zeichnen. |
| Vorhersagen prüfen | [Messdeckel](../../src/m10l03/main.js), [neues Modell](../../src/m10l06/main.js) | `firstPair` kennt nur die Startmessungen. `sealed` gibt die Beobachtung erst nach korrekter Modellrechnung frei. Text, Bildbeschreibung und Hilfe vor der Freigabe auf ungewollte Hinweise prüfen. `approachLimit` liefert exakte Brüche aus drei neu vereinbarten Startwerten. |

Ein Bild kann im Lauf eines Jahres seine Aufgabe ändern. Der Farn beginnt als frei veränderbares Zahlenspiel. Bei der Rückkehr zeichnen sich konkurrierende Kurven auf dem Glas ab. Die Blätter bleiben vertraut, die Argumentation gewinnt eine neue Ebene. Für solche Wiederaufnahmen die Geometrie in `models`, die Oberfläche in `material` und das konkrete Messverfahren in `scenes` oder im Werk getrennt halten.

### Werkzeuge ab Klasse 11

Bei gekoppelten Ansichten zuerst entscheiden, welche Größe beiden Bildern gemeinsam ist. Ein Punkt auf dem Weg und ein Punkt im Ratendiagramm teilen sich den Zeitpunkt. Im Differenzenquotienten wird dagegen die Schrittweite zur eigenen Achse. Zwei Messmarken erlauben eine unabhängige Wahl nur dann, wenn die Aufgabe tatsächlich zwei verschiedene Stellen verlangt.

| Was sollen Lernende tun? | Einstieg | Gemeinsam verwendete Teile |
|---|---|---|
| Einen Grenzwert absichern | [Inseln](../../src/m11a01/main.js), [Band](../../src/m11a06/main.js) | `islandCamera` zieht zuerst exakte Koordinaten voneinander ab. `band` prüft offene Ränder auch für kleinste Abstände. `inverseTail` unterscheidet den ersten sicheren Index von einer bloß ausreichenden Schranke. |
| Zwei Seiten vergleichen | [Naht](../../src/m11b03/main.js), [Wasserstand](../../src/m11b05/main.js) | In `seam` sind Punktwert und beide Grenzwerte eigene Angaben. `bisection` liefert die nächste Klammer. Stetigkeit und Eindeutigkeit der Nullstelle jeweils gesondert begründen. |
| Tangente und Normale bauen | [Punkt und Geraden](../../src/m11c05/main.js) | `localFrame` definiert die Richtungen im Modell. `pencilLines` akzeptiert verschiedene zweite Punkte auf derselben Geraden. Winkel ausschließlich bei gleichem Maßstab beider Achsen zeichnen. |
| Von der Kurve zur Ableitung wechseln | [Pinsel](../../src/m11d01/main.js), [Skizze](../../src/m11d05/main.js) | `brushTrail` zeichnet eine Spur bis zum gewählten Parameter. `quarterWave` hält die vier Stützwerte der Skizze fest. Offenlegen, welche Verbindungen das Modell zwischen den Stützstellen annimmt. |
| Vorzeichen begründen | [Wendestelle](../../src/m11e05/main.js) | `signChart` prüft die Vollständigkeit der Nullstellen und ihre Vielfachheiten. `signStrips` lässt die offenen Intervalle einzeln kennzeichnen. `extremes` vergleicht auch die Ränder und behält Gleichstände. |
| Aus einem Bild in den Raum greifen | [Nest](../../src/m11f03/main.js), [Schatten](../../src/m11g05/main.js) | `spaceFrame` projiziert und rechnet einen Bildpunkt auf einer gewählten Ebene zurück. `spacePoints` verbindet diese Ebene mit der Eingabe eines Tripels. `relative3` prüft Geraden im Raum unabhängig vom Kamerawinkel. Bei Differenzen ist `difference(a,b)` der exakte Wert a − b, `delta3(a,b)` der Gleitkommavektor von a nach b. |
| Einen festen Messwert hervorheben | [Verdopplungen](../../src/m13b05/main.js) | `fixedBar` erwartet linke und rechte Kante, Nulllinie und Endhöhe in Bildkoordinaten. `phase` verstärkt Farbe und Kontur. Auch beim Anhalten bleibt jede Höhe ablesbar. Bei einem veränderlichen Wert die Endhöhe für jede Zeit im Modell berechnen und aus diesem Wert auch die Beschriftung ableiten. |
| Einzelereignisse zu Flächen bündeln | [Keimzahlen](../../src/m11h05/main.js), [Grenzen](../../src/m11i05/main.js) | `binomialLaw` berechnet Gewichte als Brüche. `unitBins` gibt jeder Säule die Breite eins. `combined` erhält die Fläche beim Zusammenfassen. `histRange` wählt inklusive ganzzahlige Grenzen. Vor der Berechnung strikte Vergleiche übersetzen. |
| Gleichungssysteme umformen | [Gauß-Tafel](../../src/m11j03/main.js), [Messkurve](../../src/m11l02/main.js) | `rowStep` bewahrt zu jeder erlaubten Operation ihre Umkehrung. `rowLab` nimmt jeden gültigen Weg zur verlangten Form an. `gauss` bestimmt Rang und Lösungsraum. In `glassPlanes` werden durchscheinende Ebenen an ihren Schnittlinien geteilt. |
| Fläche als Änderung verstehen | [Strom malen](../../src/m11k01/main.js), [Rechtecke setzen](../../src/m11k03/main.js) | `strips` summiert positive und negative Beiträge getrennt. `endpointSums` rechnet exakt. Erst die Monotonie begründet die Einordnung als Unter- und Obersumme. `stock` wendet physikalische Grenzen bei jedem Abschnitt an. |
| Raten mit Vorräten verbinden | [Steg](../../src/m11l01/main.js), [Messmarken](../../src/m11l04/main.js) | `quadraticStock` trennt Trapeze an der Nullstelle der Rate. `stockPanels` koppelt die Diagramme. Mit `curveMarks` bekommt jeder übereinanderliegende Graph eine eigene Skala für Maus, Finger und Tastatur. |

Ein [Kurztest](../../src/m11l05/main.js) mit `shortTest` führt nach einer Lösung mit Hilfe zu einer neuen, separat bewerteten Probe. Die neue Aufgabe braucht alle eigenen Daten. Mit `nextCase` auf dem Telefon den direkten richtigen Weg und am Schreibtisch einen weiteren Irrtum prüfen. Bei [freien Begründungen](../../src/m11l04/main.js) bleibt der Vergleich mit Kriterien eine Selbstprüfung.

### Werkzeuge ab Klasse 12

Ein gutes Motiv darf mehrere Jahrgänge begleiten. Die Skala am Messglas kann eine Höhe, ein Volumen oder einen Fehler zeigen. Jedes Mal müssen Nullpunkt, Einheit und die abgelesene Größe im Bild und in der Textalternative zusammenpassen. Für Film, Gegenbeispiel und Aufgabe dieselbe fachliche Rechnung verwenden. Die Lösung in einem Test erst nach dem eigenen Versuch oder auf Wunsch sichtbar machen.

| Was sollen Lernende tun? | Einstieg | Gemeinsam verwendete Teile |
|---|---|---|
| Wachstum verfeinern | [Pflanzengläser](../../src/m12a01/main.js), [Jahresringe](../../src/m12a03/main.js) | `compoundYear` hält Endwert und Zwischenzustand zusammen. `yearDigits` sichert Rundungen mit zwei rationalen Grenzen. `exponentialRate` verwendet für kleine Differenzen `expm1`. |
| Eine Ableitungsregel aufbauen | [Rechteck](../../src/m12b02/main.js), [Mühle](../../src/m12b04/main.js) | `productChange` bewahrt den gemischten Term bis nach der Division. `chain` enthält die inneren Werte und lokalen Faktoren. `openBelt` berechnet die Berührpunkte beider Räder. `elementaryTerm` und `rationalTerm` prüfen verschiedene Ausdrucksklassen. Bei Quotienten die Definitionslücken ausdrücklich festhalten. |
| Bedingungen in eine Kurve übersetzen | [Bogen](../../src/m12c03/main.js), [Newton](../../src/m12c06/main.js) | `interpolatePolynomial` akzeptiert auch Ableitungswerte und liefert den Rang. `newton` trennt waagerechte Tangente und schon erreichte Nullstelle. Einen kleinen Rest nur dann in eine Entfernung übersetzen, wenn es dafür eine Begründung gibt. |
| Integrale eingrenzen und addieren | [Treppen](../../src/m12d02/main.js), [Bäche](../../src/m12d05/main.js) | `darboux` prüft die kritischen Stellen in jedem Teilintervall. `currents` verfeinert die Zeitachsen aller `stream`-Modelle gemeinsam. Gesamtdurchsatz, Bewegung am Anschluss und Nettoänderung können drei verschiedene Größen sein. |
| Bestand und Ableitung verknüpfen | [Flächenkurve](../../src/m12e02/main.js), [Teich](../../src/m12l03/main.js) | `accumulation` bewahrt die Orientierung, `meanStrip` behandelt auch negative Schritte. `polynomialSketch` passt die Kurve durch echte Stützstellen. Für Ausschnitte ohne Ursprung `drawAxes:chart` übergeben und den Ausschnitt ausdrücklich nennen. |
| Flächen umformen | [Inseln](../../src/m12f01/main.js), [Tiefe](../../src/m12f06/main.js) | `between` prüft die Schnittstellen einschließlich Berührungen vor der Betragsbildung. `axisChange` führt Grenzen und Differential mit. In `meanLevel` bleibt die Fläche beim Einebnen erhalten. `integralLine` setzt Integrale und Auswertungsklammern mit getrennten Grenzen. |
| Winkel und Schatten im Raum sehen | [Fichte](../../src/m12g01/main.js), [Segel](../../src/m12g05/main.js) | `vectorProducts` und `projectOnto` rechnen mit Brüchen. `spatialArc` und `rightCorner3` konstruieren im Raum vor der Projektion. Den Winkel im Bild niemals als Messwert ausgeben. |
| Eine Ebene unterschiedlich beschreiben | [Schiefer](../../src/m12h01/main.js), [Felswand](../../src/m12h06/main.js) | `spacePlane` nutzt die Konvention ax + by + cz = d. `meetLine` und `meetPlanes` unterscheiden Lagefälle. `planeCover` prüft die Sichtbarkeit am endlichen Flächenstück. `planeEquation` akzeptiert äquivalente Skalierungen. |
| Senkrechte und Abstand unterscheiden | [Libelle](../../src/m12i01/main.js), [Zelt](../../src/m12i03/main.js), [Flug](../../src/m12i07/main.js) | `planeFoot` hält Lot, Fußpunkt und Spiegelpunkt fest. `orientedView` wechselt das lokale Bezugssystem. `commonNormal` lässt Geradenparameter unabhängig. Für zwei zeitgleiche Bewegungen `timedPath` und denselben Zeitpunkt benutzen. |
| Stichproben mit ihrem Modell vergleichen | [Gärten](../../src/m12j02/main.js), [Prognose](../../src/m12j05/main.js) | `sampleShares` trennt gemessene von theoretischer Streuung. `sharePrefixes` zählt in jedem Zwischenbild die ersten m wirklich simulierten Gruppen. Für mehr Wiederholungen in `batches` denselben Anfang der Messreihe behalten. `coverage` liefert beide ausgeschlossenen Ränder und die eingeschlossene Masse exakt. |
| Von Klassen zu Dichten wechseln | [Wiese](../../src/m12k01/main.js), [Glocke](../../src/m12k05/main.js) | `classify` teilt die relative Häufigkeit durch die Klassenbreite. `refine` bewahrt beim Aufteilen die Fläche. `normal` integriert auch kleine Randbereiche direkt. `bellBand` und `normalTable` koppeln geometrische Auswahl und Rechnung über die angegebenen Einheiten. |
| Ein Modell an Grenzen prüfen | [Rohr](../../src/m12l01/main.js), [Messfehler](../../src/m12l04/main.js), [Überlauf](../../src/m12l07/main.js) | `waterParcel` verfolgt ein Volumen im vollen Rohr ohne Vermischung. `stockBand` hält eine Abweichung für den ganzen Zeitraum fest und prüft Randzeiten. `reservoir` zieht verlorenes Wasser für die spätere Entleerung ab. Das Fehlerband beschreibt mögliche Verläufe. Wahrscheinlichkeiten erfordern zusätzliche Annahmen. |

Für die Sichtprüfung eines Films ergänzend zum normalen Durchlauf gezielt Zwischenbilder anfordern, etwa mit `node tools/math/look.js m12l01 --at=13,32,45,50`. Beim Vergrößern müssen die Messmarken lesbar bleiben. Mit `--all-cues` lassen sich alle Textwechsel vergleichen.

### Werkzeuge ab Klasse 13

Eine Vergrößerung kann einen Unterschied sichtbar machen. Ob die behauptete Grenze gilt, klären Rechnung und Gegenbeispiel. Die beiden [Lupen am Speicher](../../src/m13l07/main.js) zeigen zum Beispiel dieselbe Bedarfshöhe. Der Abstand zum jeweiligen Rand stammt aus der Rechnung in Zentimetern. Das Bild dient der Rückübersetzung.

| Was sollen Lernende tun? | Einstieg | Gemeinsam verwendete Teile |
|---|---|---|
| Einen lokalen Fehler auflösen | [Pass](../../src/m13a01/main.js), [Vergleich](../../src/m13a04/main.js) | `closeUp` und `fieldGlass` zeichnen im kleineren Modellfenster neu. `expGap` berechnet die Abweichung von der Tangente auch bei sehr kleinen Schritten. Die Lupe hat eine eigene Maßangabe. |
| Einen Körper aus Querschnitten aufbauen | [Drechselbank](../../src/m13b01/main.js), [Trichter](../../src/m13b04/main.js) | `powerCup` liefert Radius, Normalen, Scheiben und eingeschlossenes Volumen. Mit `powerTail` und `powerHorn` den endlichen Schnitt von der Aussage über den Grenzwert unterscheiden. |
| Entwicklungsgesetze vergleichen | [Lichtung](../../src/m13c01/main.js), [Feld](../../src/m13c05/main.js) | `growth` legt die Rate für jeden Zustand fest. `eulerPath` wertet die Näherung und die exakte Lösung an denselben Zeiten aus. Lokale Richtung und langfristige Entwicklung gesondert untersuchen. |
| Einen Prozess umkehren | [Austausch](../../src/m13d01/main.js), [Inverse](../../src/m13d05/main.js) | `exchange` führt die Verteilung mit Spaltenvektoren fort. `multiplication` hält alle Einzelsummanden fest. In `rowLab` lassen sich mehrere rechte Seiten mit denselben Zeilenoperationen bearbeiten. |
| Einen Ort im Raum konstruieren | [Schwerpunkt](../../src/m13e02/main.js), [Kugel](../../src/m13e04/main.js) | `triangleFrame` prüft Gewichte und liefert Seitenmitten. `sphere` entscheidet Schnitt, Berührung oder leere Menge über exakte Quadrate. Die Brechung in `crystal` betrifft das Umgebungsbild. Die mathematische Zeichnung bleibt maßhaltig. |
| Beobachtung und Parameter trennen | [Brief](../../src/m13f03/main.js), [Thermometer](../../src/m13f04/main.js) | `meanProcedure` trennt Prognose und Schätzung bei bekanntem σ. `meanTrials` hält das Experiment reproduzierbar. `scoreProcedure` und `scoreCoverage` verbinden die Testumkehr beim Anteil mit der tatsächlichen Überdeckung. |
| Ein Entscheidungsrisiko planen | [Verwerfungsbereich](../../src/m13g03/main.js) | `criticalCounts` setzt den Schwellenwert für ein gegebenes Niveau. `decision` verwendet inklusive Randwerte. Die Rechnung mit Brüchen dient der Entscheidung, die numerische Auswertung dem Zeichnen einer Kurve. |
| Eine Drehung wiederholen | [Bach](../../src/m13h01/main.js), [Kreis](../../src/m13h05/main.js) | `turnOrbit` trennt volle Schritte von der Bewegung dazwischen. Die Periode wird arithmetisch geprüft. `complex` rechnet mit rationalen Real- und Imaginärteilen. |
| Bild und Urbild unterscheiden | [Draht](../../src/m13i01/main.js), [Farn](../../src/m13i02/main.js) | `tube` und `marble` erzeugen räumliche Modelle mit gegenseitiger Verdeckung. `vectorMap` hält Rang, Kern, Bildbasis und Lösungsraum fest. `preimageLine` akzeptiert auch umgekehrte und verschobene Parametrisierungen. |
| Ein Verfahren absichern | [Steg](../../src/m13j01/main.js), [Zyklus](../../src/m13j07/main.js) | `halvingLog` bewahrt vor und nach jedem Schnitt beide Randwerte. `halfBounds` trennt Breite und Fehlerradius. `safeguarded` schützt eine Vorzeichenklammer vor ungeeigneten Tangentenschritten. |
| Messlücken beurteilen | [Messbuch](../../src/m13k01/main.js), [Fächer](../../src/m13k05/main.js), [Grenzfall](../../src/m13k07/main.js) | `levelEnvelope` schneidet die Bedingungen aller Messungen unter einer gemeinsamen Änderungsschranke. Vor dem Aufruf von `envelopePlot` auf Widersprüche prüfen. Die stückweise linearen Hüllen dürfen Knicke haben. |
| Eine Entscheidung verteidigen | [Tropfen](../../src/m13l01/main.js), [Maßstab](../../src/m13l03/main.js), [Entwurf](../../src/m13l07/main.js) | `overflowRun` unterscheidet Randkontakt, Überlauf, tatsächliche Entnahme und Restmenge. `spillBench` und `overflowTrace` teilen sich Höhe und Zeit. `linearStaff` prüft Maßstab und Einzelmarke getrennt. `rimGlass` löst die beiden benachbarten Maße vor dem Rückrechnen in Milliliter auf. |

Bei abhängigen Eingaben liest die Prüffunktion alle zur Entscheidung benötigten Werte aus ihrem zweiten Argument. So kann `evaluate` nach einer Änderung gezielt die veralteten Rückmeldungen zurücknehmen. Eine korrekte Antwort zu einem anderen, unabhängigen Teil bleibt stehen. Im [Gegenbeispiel zum Pegel](../../src/m13k06/main.js) hängt der richtige Term von der selbst gewählten Höhe ab. Die Prüfung umfasst verschiedene richtige Konstruktionen.

### Zeigen und ziehen

Zuerst die per Tastatur erreichbare Eingabe bauen. Dann die Bewegung auf denselben Wert führen. Im [Regenversuch](../../src/m07j01/main.js) wählt die Hand den Messort. Beim [Farn](../../src/m12a01/main.js) steuert sie die Zahl der Schritte. Die [Pegelmarken](tasks/gauge.js) dürfen aneinander vorbeilaufen.

- `pointer` stellt eine einzelne ganzzahlige Skala bereit. `drag` verbindet ein bereits vorhandenes Instrument mit einem Regler. Bei mehreren Griffen entscheidet `handles` am Anfang der Bewegung, welche Felder dazugehören. `setTick` lässt den Regler seine Grenzen anwenden und löst nur bei einer Änderung ein Eingabeereignis aus.
- `figurePoint` rechnet die Fensterposition in dieselben Bildkoordinaten wie `picture` zurück. Das gilt auch bei freien Rändern oder einer gescrollten Seite. Bei einer unsichtbaren Fläche wartet man auf die nächste messbare Größe. Erst die jeweilige Aufgabe entscheidet über zulässige Positionen.
- Für eine eigene Eingabe liefert `withStroke(canvas,view,select)` eine Ansicht mit gemeinsamer Aufräumfunktion. `select(x,y)` wählt genau einmal eine Schreibfunktion für das weitere Ziehen. Wenn die Rückmeldung im Ziehen eine Zeile gewinnt oder verliert, bleibt der Ursprung der Skala bis zum Loslassen stehen. Bei einem Abbruch bleibt die letzte echte Eingabe erhalten. Auch sehr schnelle Bewegungen ohne Zwischenmeldung berücksichtigen den Loslasspunkt. `captureDrag` übernimmt dieselbe Folge für Elemente außerhalb einer Zeichenfläche.
- Das [Lichtraster](../../src/m08a01/main.js) ergänzt fehlende Zellen mit `gridLine`. Vorwärts und rückwärts werden dieselben Zellen berührt. Die Anfangszelle entscheidet, ob der ganze Strich Licht setzt oder löscht.

In der Bedienprobe bringt `pauseAmbient(frame)` ein beim Start bewegtes Instrument zur Ruhe. Bei reduzierter Bewegung muss es schon stillstehen. Die [Lichter auf der Wiese](../../src/m08a01/tour.js) vergleichen dafür auch das Bild vor und nach einem bewussten Start.

`node tools/math/pointer-tour.js` unterdrückt im Testfenster absichtlich alle Bewegungsmeldungen zwischen Drücken und Loslassen. Die Probe prüft Maus, Touch, Abbruch, Tastatur, die Höhe der Seite und den letzten Punkt im räumlichen Zeichenfeld.

### Längen anlegen, zerlegen und wieder zusammensetzen

Die [Leisten](view/lengths.js) teilen sich eine Maserung und einen Maßstab.
`unit` gibt die Breite einer Einheit im Bild an. Die Einkerbungen am Rand
gehen immer in Einerschritten. `part` setzt eigene Schnittmarken quer dazu.
`offset` verschiebt nur den Ausschnitt der Holztextur. Beim Abtragen des
Rests behält das Holz so seine Maserung.

Im [euklidischen Algorithmus](../../src/m07a04/main.js) bekommt `measureRods`
jeweils eine Zeile von `remainders`, die längere Leiste oben. Der erste
Fortschritt legt gleich lange Kopien an, der zweite führt den Rest auf die
untere Bahn. Die ganze Länge steht links außerhalb der Teilstücke. Dieselben
Kerben helfen beim [Gegenbeispiel](../../src/m07a06/main.js), eine verbleibende
Lücke auch ohne Farbe zu erkennen.

Bei den [Glocken](../../src/m07a08/main.js) wechselt `brook` den Himmel über
einer einzigen Messspur. Eine Sandtextur gehört hinter die Marken. So bleibt
die Zeitachse auch mitten in der Dämmerung lesbar.

### Ablesbare Bewegung

Wenn eine Zahl im Bild als Eingabe nachgerechnet werden kann, dieselbe Größe an Rechnung, Beschriftung und Zeichnung übergeben. Beispielsweise liest die [Uferlinie](../../src/m10a05/main.js) die Zeit auf Hundertsteltage ab.

```js
const day = decimalTrack(2, [0, 0], [9, 1], [17, 2])
const level = exponential(6, .5, 2)
const t = m.at(day)
const h = level.value(t)
const timeText = "Tag " + decimal(t, 2)
const levelText = readout(h, 4, { unit: "dm" })
```

`decimalTrack` gilt für eine skalare Spur. Zeitmarken bleiben in Filmsekunden. Der erste Parameter bestimmt die Auflösung der bewegten Zahl. Liegt ein entscheidendes Ereignis zwischen zwei Schritten, als eigenes Schlüsselbild festlegen. Bei der [ersten Berührung des Randes](../../src/m13l01/main.js) bleibt so die berechnete Kontaktzeit 4 − √2 als eigene Marke erhalten. Vorher und nachher bleibt der angezeigte Zeitschritt auf der richtigen Seite. Zwei verschiedene Ereignisse im selben Intervall verlangen eine feinere Teilung. `readout` kennzeichnet gerundete Werte mit ≈. Für eine bekannte rationale Zahl einen `Fraction` übergeben. So rundet etwa `readout(new Fraction(1079, 200), 2)` direkt aus dem Bruch auf ≈ 5,4. Der Umweg über eine binäre Näherung kann genau an der Rundungsgrenze ein falsches Ergebnis liefern. In der [Wasserbilanz](view/overflow-values.js) bekommen die vielen Kurvenpunkte eine schnelle Näherung, die gerade abgelesene Stelle bei Dezimalzeiten die exakte Rechnung. Für Messwerte und Schätzungen `approximate: true` setzen, auch wenn sie zufällig auf einer Marke liegen.

Bei der [Eichenlatte](material/staff.js) bezeichnet `y` die Bezugshöhe. Jeder Eintrag `[Abstand, Beschriftung]` in `ticks` liegt vom Bezugspunkt aus nach oben. Ein Eintrag mit `null` ergibt nur einen Teilstrich. Der Holzrand reicht unter die Null, ohne die Skala zu verschieben. Wellen und Hilfslinien zuerst zeichnen. Mit `water` die y-Koordinate der Wasserlinie an die Latte übergeben. Die nasse Maserung endet unter der hellen Einlage.

### Lernbelege prüfen

Eine noch leere Zeile oder ein unlesbarer Ausdruck fordert zur Eingabe auf. Wenn in derselben Abgabe eine andere Zeile bereits einen fachlichen Hinweis erhält, ist der neue Versuch unterstützt. Das gilt auch nach dem Lesen der Lösung oder beim Wechsel von einer aufgedeckten Begründung zu Beweiskarten. Eine revidierte Selbstprüfung muss neu erfolgen. Jeder Aufgabenschritt führt seine eigene Vorgeschichte. `node tools/math/evidence-tour.js` prüft diese Fälle und die angezeigte Rückmeldung direkt im Player.

### Beschriftungen und Lesedauer messen

```sh
npm run math:inspect -- m08d01 m12e04
npm run math:inspect -- --device wide --calm 7F
npm run math:inspect -- --device phone --at 14.1,17.9 m08d01
```

Der [Prüfer](../../tools/math/inspect-film.js) liest im echten Ascent-Fenster die Zeichenpositionen der Hauptleinwand, die Filmtexte und die Lage der Bedienelemente. Ohne Zeitangaben nimmt er zwei Stichproben je Einstellung, bei reduzierter Bewegung eine. Zulässig sind Film-IDs, Themen und Klassen. Geräte sind `desktop`, `phone`, `narrow`, `wide`, `mini` und `pad`. Die JSON-Berichte unter `.look/math/sight/` enthalten auch kleine Schriften in CSS-Pixeln. Sie gehören nicht zum Werk.

- Ab 18 Zeichen pro Sekunde im Text oder 20 einschließlich der Formel wird die Einstellung zum Gegenlesen markiert. Das sind interne Suchhilfen. Eine schon bekannte Formel, ein neuer Fachbegriff und eine stumme Bildfolge verlangen verschiedene Lesezeiten.
- Mögliches Überdecken oder Abschneiden am Rand anhand eines Bildes prüfen. Später gezeichnete Ebenen, gedrehte Beschriftungen, Schrift in vorbereiteten Texturen und bewegte Übergänge erfordern einen eigenen Blick. Dafür etwa `node tools/math/look.js --at=17.9 m08d01` verwenden. Bei Überbreite, Skriptfehlern oder Ausgaben wie `NaN` meldet das Werkzeug einen Fehler.
- Ein [gezielter Versuch](../../tools/math/film-probe.js) kann mit `inspectFilm(frame,{at:[14,17.9]})` die tatsächlich gezeichneten Werte am Anfang und Ende einer Gleichung prüfen. Der Aufruf hält den Film an und lässt ihn bei der letzten geprüften Zeit stehen. Er verändert die Ausgabe des Werks nicht.

### Im Ascent-Fenster prüfen

`npm run mathematics` startet lokal den nach Jahrgang und Thema geordneten Player. Ein einzelnes Werk prüft `node tools/math/look.js m07e03`. Mit `--cover` schreibt die Desktopansicht nach dem Laden der lokalen Schriften ein neues Vorschaubild. `node tools/math/playlist-tour.js 7E` prüft die Folge bis zum Ende, die Rückkehr, das Begleitblatt und das Verhalten beim Drucken. `node tools/math/year-tour.js 7` öffnet die zwölf Listen und jedes Werk im Jahreslauf, wechselt an allen Themengrenzen automatisch und prüft Jahresbeweis, Rückwege und gegebenenfalls den Anschluss an das nächste Jahr. Die Testdateien liegen unter `.look/`. Die deutsche Fassung bleibt auch bei englischer Hostsprache deutsch.

Vor der Produktion die [Bildsprache und mathematischen Verträge](../../vision/mathematik/Bibliothek.md) und die [Abnahmeregeln](../../AGENTS.md) lesen.
