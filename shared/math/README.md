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

## Im Szenenbuch gestalten und vergleichen

Mit [math:frames](../../tools/math/inspect-frames.js) prüfst du am aktuellen Szenenbuch jede über den Filmregler erreichbare Zehntelsekunde, exakte Schnittzeiten und das letzte Bild. Die Auswahl erfolgt nach Werk, Thema, Jahr oder mit `film`, `drawing` und `primer`. Für kurze Übergänge lassen sich mit `--rate 60` mehr Zwischenbilder zeichnen. Nach jedem Abschnitt wird sein Anfang erneut gezeichnet und pixelweise mit dem ersten Durchlauf verglichen. Zeichenfehler und Abweichungen beim Zurückspringen lassen die Prüfung scheitern. Überschneidungen, abgeschnittene Schrift und schnelle Folgen verschiedener Standbilder bei reduzierter Bewegung sind Hinweise zum Nachsehen in `.look/math/frames/`. Die Prüfung erfasst keine Sprechpausen oder inhaltlichen Missverständnisse.

Für das [Szenenbuch](../../tools/math/scene-book.js) einmal `npm run math:scenes` mit Playwright und Chromium ausführen. Das erzeugt die drei Seiten der Werkstatt und `.look/math/scenes.html`. Anschließend laufen alle vier Seiten im vorhandenen Checkout offline. Nach dem Ändern der Quellen erneut bauen. `npm run math:studio` alleine aktualisiert nur die drei kleineren Seiten.

Beim erneuten Aufbau übernimmt das [Szenenverzeichnis](../../tools/math/scene-cache.js) die Einträge unveränderter Werke aus `.look/math/scene-index.json`. Eine Änderung in einem indirekten Import genügt, damit der Eintrag neu entsteht. Die Zeichenfunktionen werden bei jedem Aufruf aus den aktuellen Quellen gebaut. Ein unterbrochener Aufruf lässt sich mit demselben Befehl fortsetzen. `npm run math:scenes -- --fresh` liest alle Szenen neu ein.

1. In der Bausteinsuche ein Beispiel öffnen und „Zum Szenenbuch“ wählen. Im Szenenbuch kannst du direkt nach Text, Formel, Werk-ID, MSC-Code oder einer importierten Datei suchen. Begriffe aus demselben Werk und derselben Einstellung gehören zusammen. „7F Stein weniger“ führt zur zweiten Einstellung von *Der Stein in der Mitte*.
2. Filmzeit oder Aufgabe wählen. Mit „Bild festhalten“ den aktuellen Stand sichern. Im anderen Bild eine zweite Szene suchen oder dieselbe Aufgabe nach dem Lösen betrachten. In beiden Bildern ist die Lupe verfügbar. „Tauschen“ macht das festgehaltene Bild wieder beweglich.
3. Über „Adresse zeigen“ einen Verweis auf die Stelle oder das Paar erhalten. Die Adresse verweist auf den eigenen Checkout. Nach dem `#` stehen nur Werk, Schritt oder Filmzeit und Anzeigeoptionen. Ein Beispiel für einen Vergleich ist `scenes.html#m07f08/1/erfolg/3.6~m07f08/2/erfolg/6.8`.
4. Unter „Im Quelltext“ das Werk oder einen seiner direkten Importe öffnen. Dort die anderen Einsätze desselben Bausteins vergleichen. Bei „Farbwelt“ wird das gewählte Papier der Szene berücksichtigt. Ein gemalter Hintergrund kann es ganz verdecken.

Die [Vorschau](../../tools/math/scene-definition.js) verwendet die tatsächlichen Zeichenfunktionen der Werke. Sie setzt am Aufruf von `film` oder `exercise` an. `filmClip` und `solutionClip` liefern für jede Zeit dieselben Bildzustände wie im Player. Die [Aufgabenansichten](../../tools/math/drawing-states.js) verwenden feste Beispiellösungen, soweit hinterlegt. Eigene Eingaben, freie Experimente, Bedienung und Lernbelege im vollständigen Werk prüfen. Für den Rundgang im Szenenbuch nach dem Erstellen `node tools/math/scene-tour.js` aufrufen. Einzelne Prüfbreiten wie `390 1280` sind möglich.

Für einen genauen Schnitt auf die Zeitangabe klicken. `68,25` und `1:08,25` bezeichnen dieselbe Stelle. Mit den Tasten **−0,1 s** und **+0,1 s** die Ankunft eines Objekts prüfen. Die Anzeige rundet auf Hundertstel. Die Adresse erhält die genaue Abspielposition, damit auch kurz vor dem nächsten Abschnitt dieselbe Erklärung erscheint.

## Vorwissen anschaulich machen

Im lokalen Player führt `#vorwissen/7F` zum Piloten. Für jede direkte Voraussetzung eines Themas gibt es eine kurze Frage. Das erste Kürzel ist das Ziel, das zweite die Herkunft. In `7F/7C` wird aus dem fehlenden Stein bei −8 ein Gedanke über die Mitte dreier Zahlen. In `7F/V8` wird aus einer verdeckten Masse eine Unbekannte. In `7F/6C` wird aus drei und zwei Achtelmetern der Term für fünf gleiche Längen. Die [Aufgaben](../../tools/math/primer/07.js) haben getrennte Entwürfe. Der [Vergleich](tasks/brief-check.js) unterscheidet falsche, leere und unlesbare Eingaben, Antworten mit und ohne Hilfe sowie die bloße Ansicht der Lösung. Wer ein Beispiel oder eine Kurzprobe öffnet, kann zur Frage zurückkehren. Die Entwürfe leben im Speicher des Tabs und verschwinden beim Neuladen.

1. Im [Register](../../tools/math/primer/index.js) den Jahrgang öffnen. Im Jahresmodul ein direktes Themenpaar aus `requires` als eigenen Eintrag anlegen. Alle Importe an den Anfang, das exportierte Objekt ans Ende stellen. `source` muss auf das konkret hilfreiche Werk im früheren Thema zeigen. Der zugehörige MSC-Code und die Reihe Science → Mathematics kommen aus dem Plan.
2. Mit `goal`, `task` und ein bis drei `fields` genau eine Fähigkeit abfragen. Jedes Feld braucht eine Rückmeldung zur fachlichen Hürde. In `hint` den ersten Schritt anbieten, in `solution` den Zusammenhang begründen und in `transfer` zeigen, wofür er im Zielthema gebraucht wird.
3. Für `picture` zuerst eine Szene aus dem Verzeichnis prüfen. [`unfold`](scenes/unfold.js) verbindet die Ausgangszeichnung und eine kurze Erklärung. `body` reserviert Platz für das Bild, `foot` für die Formel. `progress` läuft von 0 bis 1. `done` wechselt erst am Ziel. Die Aussage unter dem Bild und die Bildbeschreibung haben jeweils eine Anfangs- und eine Endfassung. Vor der Antwort darf das Bild keine Lösung vorwegnehmen. Ein Hinweis allein lässt die Zeichnung unverändert.
4. Eine neue Erklärung einmal vorwärts, rückwärts, mit der Lupe und ohne Bewegung ansehen. Die letzte Zeichnung muss für sich lesbar sein. In `components.html` nach `vor-7F-7C` suchen. [Die Werkstatt](../../tools/math/primer/library.js) löst die Importe für jede Frage einzeln auf. Die Datei eines anderen Einstiegs aus dem gleichen Jahr erscheint dadurch nur bei tatsächlicher Verwendung. Im Szenenbuch nach „Vorwissen“ filtern. `scenes.html#vor-7F-7C/1/erfolg~vor-7F-V8/1/erfolg` stellt beide Beispiele nebeneinander.

```sh
npm run math:uses -- --primer material/greenhouse.js
npm run math:primer -- --width 320 --ink 7F
npm run math:drawings -- --draft --layers --frames 36 m06j05
npm run math:answers -- --draft --extended m06j05
npm run math:drawings -- --primer --layers --width 348 --frames 17 7F
npm run math:drawings -- --primer --png --at 0,1.3,1.9,3 7F/7C
node tools/math/primer-tour.js
node tools/math/primer-library-tour.js
```

Mit `--draft` lassen sich einzelne geplante Aufgaben vor der Abnahme direkt aus ihrer Quelle prüfen. Die Option setzt eine oder mehrere Werk-IDs voraus und verändert keinen Produktionsbeleg.

Ohne Auswahl prüfen `math:primer` und `math:drawings -- --primer` alle Einstiege. `V` wählt die Brücken, `7` die ganze siebte Klasse. Die [Feldprobe](../../tools/math/primer-fields.js) besucht jede Aufgabe, gibt eine richtige Antwort, verändert ein Feld und prüft das Zurücksetzen. `--ink` speichert die Zeichnungen, `--png` ganze Seiten. Die [Rundreise](../../tools/math/primer-tour.js) prüft zusätzlich Hilfe, Tastatur, Lupe, Rückkehr und direkte Themenwahl. Nach dem Erzeugen des Szenenbuchs vergleicht die [Bildprobe](../../tools/math/primer-library-tour.js) pro Frage fünf Ansichten mit dem vollständigen Player-Modul, einschließlich eines Zwischenbilds und der reduzierten Bewegung. Die Option `--build` bei `math:uses` bleibt den Werkpaketen vorbehalten. Für die Navigation den Player neu starten, für die lokale Werkstatt `npm run math:scenes` wiederholen.

## Maßstäbe und Kamerafahrten

Im Bausteinverzeichnis nach „Jahreskarte“ suchen und die Vorschau öffnen. Den Ring auf ein Gefäß setzen und den Regler bewegen. Für die acht Schuljahre im Player `npm run mathematics` starten und die lokale Adresse mit `#tal/6` öffnen. `node tools/math/guide-tour.js` prüft die Navigation samt Suche, Rückkehr und der Variante ohne Hintergrundzeichnung.

- [Kartenfenster](models/map-window.js) arbeiten in Metern nach Osten und Süden. In `mapWindow([2.25,1.25])(k)` bezeichnet k die Zoomstufe ab null. `at([x,y])` liefert die relative Bildlage, `world([u,v])` den Ort. Bei doppelter Breite und Höhe viertelt sich der Bildanteil eines festen Gegenstands. `mapFlight` hält bei fehlenden Auflösungen die letzte vollständige Ansicht und startet auch Richtungswechsel am sichtbaren Ort.
- [Kartenebenen](view/map-layers.js) zeichnen die Nachbarauflösungen im selben Koordinatensystem und blenden nur im überstehenden Rand über. Für ein einzelnes Werk genügt `mapLayers` mit einem kleinen Speicher. Für die [Jahreskarte](../../tools/math/guide-art.js) zeichnet ein [Worker](../../tools/math/guide-map.js) die acht Raster einmal. Die [Nahansicht](scenes/roof-survey.js) zeigt ein Messquadrat im waagerechten Grundriss über dem geneigten Dach. Die Kamerafahrt verwendet nur diese Bilder. Ohne Bewegungen springt die Darstellung direkt zur Zielstufe. Es laufen keine Animationen weiter, wenn das Bild steht.
- Die [Landschaft](scenes/catchment-map.js) ist ein gezeichnetes Modell. Fläche und Maßstab beziehen sich auf die waagerechte Projektion. Das Dach bleibt an der Stelle (0, 0), während Pflanzen, Wege und die Umgebung hinzukommen. Die Grundfläche von 3 m² entspricht der Regensituation in 7L. Der sichtbare Ausschnitt ist anfangs 11,25 m² und zuletzt 46 080 m² groß.

## Den ersten Blick und den Ton planen

Jedes Werk stellt beim Öffnen seinen Anlass vor. Bei einer Aufgabe gehört die Leitfrage zum ersten Versuch. Bei einem Film bleibt das gewählte Bild stehen, bis jemand **Film starten** drückt. Später holt **Worum geht’s?** die Frage zurück, ohne Eingaben oder Filmzeit zu verlieren. **Kinomodus** vergrößert das Bild im vorhandenen Ascent-Fenster und legt es auf einen dunklen Grund. Lupe, Mitlesen, Ton und Zeit bleiben zugänglich.

Die [Regie](../../vision/mathematik/einstiege/index.js) ist nach Jahrgängen getrennt. Der Bau übernimmt nur den Eintrag zu diesem Werk. Während der Redaktion greift die Bühne für noch offene Einträge auf die deutsche Kurzbeschreibung zurück. Für ein neues Werk zwei Fragen klären. Wofür braucht jemand jetzt genau diese Mathematik? Was im ersten Bild hilft, das Problem zu bemerken? Beim Kurztest den Rechenweg offenlassen. Bei einem Film eine sichtbare Sache zum Verfolgen anbieten.

```js
// Interaktiver Einstieg
m07f01: "Drei Kinder teilen sich 15 Kiesel. Können alle gleich viele bekommen, wenn du nur einen Stein umlegst?",
// Film mit Standbild bei 4 s und Wassergeräusch bei 8 s, hier gekürzt
m07b01: ["Darfst du nach der Wasserhöhe entscheiden, wer mehr zu trinken hat?", 4,
  [0, "wind", -.43, .45, .65], [8, "water", -.06]]
```

Hinter der Filmfrage steht die Zeit des Standbilds in Sekunden. Darauf folgen Einträge der Form `[Sekunde, Klang, Ort, Zielort, Pegel, Abspielrate]`. Die ersten beiden Angaben genügen. Links ist −1, die Mitte 0, rechts 1. Beim Vorführen ordnet die [Tonspur](audio/sync.js) die Einträge der Filmzeit zu. Sprünge, Pausen und Tempowechsel verwerfen vorgemerkte Ereignisse. Eine Lücke im Plan darf still bleiben. Eine sichtbare Handlung wie die Landung eines Kiesels ist ein guter Grund für einen Klang. Ein Untertitelwechsel allein reicht nicht.

| Anlass | Verfügbare Klänge |
|---|---|
| Berührung, Stein und Verriegelung | `tap`, `stone`, `scatter`, `lock` |
| Papier, gezeichnete Linie, Flug, Drehung | `paper`, `line`, `wing`, `turn` |
| Wasser und Luft | `drop`, `water`, `flow`, `wind` |
| Erste Sicht, kleiner Lichtreflex | `reveal`, `glint` |
| Bestätigung, Abschluss, Selbstkontrolle und Hilfe | `check`, `close`, `compare`, `show` |

Die [Materialien](audio/material.js) verbinden vier kurze Aufnahmen von Sound mit berechneten Schwingungen und Raumreflexionen. [take-sound.js](../../tools/math/take-sound.js) schneidet, filtert und komprimiert die Geräusche bei der Herstellung einmalig. Die Aufnahme dauert nach dem Schnitt insgesamt 1,094 s. Gespeichert sind 9 846 Byte ADPCM in [takes.js](audio/takes.js). Jedes fertige Werk verwendet das gleiche eigenständige Modul `sound.js`. Git speichert denselben Dateiinhalt einmal. Im Player bleibt der Tonschalter beim Werkwechsel im selben Tab erhalten. Eine richtige Antwort, eine Selbstprüfung und eine geöffnete Lösung sind unterschiedliche Ereignisse. Fehler lösen kein Warnsignal aus. Sämtliche Informationen sind auch stumm zugänglich.

Die mitgelieferten Schriften Tal Sans und Tal Text sind Teilmengen der vorhandenen OFL-Schriften. Die [Herstellung](../../tools/math/typefaces.py) erhält die verwendeten Zeichen, die variablen Strichstärken und bei Tal Text die optischen Größen. Die Dateinamen und internen CSS-Kürzel bleiben für die vorhandenen Zeichenfunktionen stabil. Beide Original-Lizenzdateien werden beigelegt. Für den normalen Bau braucht es weder Python noch FFmpeg.

```sh
node --test shared/math/tests/direction.test.js shared/math/tests/sound.test.js
node tools/math/sound-tour.js chromium
node tools/math/sound-tour.js firefox 390 1280
node tools/math/sound-tour.js webkit 390 1280
```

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
| Dieselbe Bohne neu bündeln | [6A01](../../src/m06a01/main.js), [6A02](../../src/m06a02/main.js) | `seedBundles` und `packingTable` bewahren einzelne Wege. `transferTen` und `transferCase` setzen den Tausch sichtbar fort. |
| Zahlenschrift selbst bilden | [6A03](../../src/m06a03/main.js) | `baseCards` zeichnet den eingegebenen Code und `triads` gliedert lange Ziffernfolgen. `numeral` prüft die Schreibweise in der gewählten Basis. |
| Übertrag und Entbündeln | [6A04](../../src/m06a04/main.js), [6A07](../../src/m06a07/main.js) | `columnWork` und `columnTrades` koppeln Bestand und Rechenpapier. `throughZero` zeigt denselben Umtausch als kurze Auflösung. |
| Ein Produkt im Feld verfolgen | [6A05](../../src/m06a05/main.js) | `fieldProduct` zerlegt das Rechteck. `cutBed` öffnet Wege, ohne eine Pflanze zu verändern. |
| Rest an der nächsten Stelle verwenden | [6A06](../../src/m06a06/main.js), [6A07](../../src/m06a07/main.js) | `longDivision`, `writtenDivision` und `sharingTiles` führen dieselben Restmengen. `shareAgain` lässt sie nach der Antwort erneut ablaufen. |
| Gemeinsame Grenzen zählen | [6A08](../../src/m06a08/main.js), [6A10](../../src/m06a10/main.js) | `stickFence` ordnet Stäbe mehrfachen Nachbarschaften zu. `squareBorder` besucht die gemeinsame Ecke genau einmal. |
| Vom Quadrat in die dritte Richtung | [6A09](../../src/m06a09/main.js) | `stackSquare` erhält die Würfel bei der Kameradrehung. `factors` zeigt die Faktoren neben dem räumlichen Modell. |
| Teiler mit und ohne Rest | [6A11](../../src/m06a11/main.js), [6A12](../../src/m06a12/main.js), [6A14](../../src/m06a14/main.js) | `nines` erklärt die Quersumme am Hunderter. `shortSides` sucht die Teiler bis zur Quadratgrenze. `packingTest` prüft ganze Lieferungen. |
| Uhrzeit und Transport verbinden | [6A13](../../src/m06a13/main.js), [6A15](../../src/m06a15/main.js) | `timeJump` zerlegt den Weg an vollen Stunden. `cargoCrossings` und `cableFerry` führen Last, Richtung und Übergabe zusammen. |
| Ganzes, Teil und Bruch als Zahl | [6B01](../../src/m06b01/main.js), [6B02](../../src/m06b02/main.js), [6B03](../../src/m06b03/main.js) | `bench` trägt die Entdeckung mit zwei Schiebern und einem Perspektivwechsel. `loaf` schneidet jede Scheibe an ihren ursprünglichen Positionen aus der gleichen Kruste. `equalParts` behält neben dem exakten Wert die sichtbare Einteilung, `recoverWhole` berechnet das Ganze. `equalSharing` hält fest, wem jedes Stück gehört. |
| Auf dem Seil und am Band | [6B04](../../src/m06b04/main.js), [6B06](../../src/m06b06/main.js), [6B09](../../src/m06b09/main.js) | `pondRope` teilt Koordinaten mit `pointer`. `wovenScale` zeichnet eine zweite Einteilung auf dieselbe Länge. `repartition`, `mixedLengths` und `beanGroups` zeigen die Rechnung in beiden Richtungen. `lostCord` ergänzt die fehlenden Stücke erst nach dem Lösen. |
| Bruchschreibweise oder Lage prüfen | [6B06](../../src/m06b06/main.js), [6B08](../../src/m06b08/main.js) | Für reine Zahlwerte genügt `number`. `writtenFraction` kann eine bestimmte Schreibweise verlangen und auf eine noch mögliche Kürzung hinweisen. `betweenFractions` nimmt jeden inneren Bruch an. `fractionWindow` entscheidet vor der Umrechnung in Bildpunkte, `enlargedGap` trennt die Zahl vom Bildausschnitt. |
| Flächengleiche Formen | [6B12](../../src/m06b12/main.js) | `tileBoard` prüft Kantenzusammenhang und Deckung bei Verschieben, Drehen und Spiegeln. `moves` erhält jede Einzelkachel, `tileRows` sortiert sie nach Merkmal. `glazed` zeichnet die Keramik aus `mosaic` direkt unter die Schaltflächen von `pins`. Die vier Reliefs unterscheiden die Farben. |
| Anteile und Bezugsflächen | [6B07](../../src/m06b07/main.js), [6B10](../../src/m06b10/main.js) | `compareLengths` legt normierte Bänder nebeneinander. In `bedPlan` haben die Beete verschiedene Größen, die einzelne Zelle behält ihren Flächeninhalt. `flowerBeds` liefert die Werte der jeweils gewählten Konstruktion. |
| Wege und Einheiten am Steg | [6C01](../../src/m06c01/main.js), [6C02](../../src/m06c02/main.js), [6C04](../../src/m06c04/main.js) | `measuringPier` hält Kerben, Wege und Kamera an denselben Stellen. `leafBeetle` bewegt die Beine nach Wegstrecke. `sharedUnit` bewahrt im gemeinsamen Maßstab die Ausgangseinteilungen. |
| Gemeinsame Skala konstruieren | [6C03](../../src/m06c03/main.js), [6C07](../../src/m06c07/main.js) | `alignedGrid` prüft jeden Strich auf ganzzahlige Lage. `gauge` stellt Treffer und Lücken auch über Formen dar. `fractionMove` versetzt bei Summe und Differenz je eine Strecke, ohne ihre Länge zu ändern. |
| Vom Ring zur Messleiste | [6C10](../../src/m06c10/main.js) | `loopRuler(length,opening)` erhält die Länge auf der Mittellinie, während ein geschlossener Ring zum geraden Band wird. `sample(u,offset)` gibt für jede Marke Position und Richtung an. Den Kameramaßstab während des Aufrollens festhalten. `commonFactors(a,b)` ordnet die Primfaktoren in Spalten und führt gemeinsam nutzbare Kopien nur einmal in der Ergebniszeile. |
| Eine Rechnung am Material prüfen | [6C05](../../src/m06c05/main.js), [6C06](../../src/m06c06/main.js), [6C08](../../src/m06c08/main.js), [6C09](../../src/m06c09/main.js) | `pourPair` unterscheidet einen vermuteten Stand vom Wasser. `nurseryOrder` verfolgt einzelne Töpfe auch rückwärts. `trimmedBand` führt zwei Schnitte aus. Bei `twoPortions` muss der Bezug des zweiten Anteils angegeben werden. `beanDays` markiert die Gruppen am Vorrat. |
| Die gesuchte Größe selbst erkennen | [6D12](../../src/m06d12/main.js) | `cordOrder` unterscheidet den Teil, den Unterschied, zwei Längen hintereinander, die Zahl der Muster und die unbekannte ganze Länge. `ropeTable` benutzt den exakten Bruch bis zum Zeichnen. |
| Den Anteil eines Anteils zeigen | [6D01](../../src/m06d01/main.js), [6D02](../../src/m06d02/main.js), [6D03](../../src/m06d03/main.js) | `overlap` berechnet die Schnittfläche und trennt die beiden Bezugsmengen. `shadeBed` teilt dieselbe Ansicht zwischen Werkstatt und Film. `leafScale` misst nur die Spreite eines Blatts. |
| Verteilen und Abmessen unterscheiden | [6D04](../../src/m06d04/main.js), [6D05](../../src/m06d05/main.js), [6D06](../../src/m06d06/main.js), [6D09](../../src/m06d09/main.js) | `distribute` kennt die Anzahl, `measureCups` die Portionsgröße. Der Rest in Litern und der Anteil einer Füllung bleiben getrennt. `juiceGlass` verwendet eine lineare Skala, `measuringShelf` bewegt die gemeinsamen Teilstücke einzeln. Im Modell haben alle Gefäße die gleiche Tiefe. |
| Vom Bedarf zum Einkauf | [6D10](../../src/m06d10/main.js) | `timberFence` streicht nur die gleich großen Rechteckflächen zwischen den beiden Pfosten. `recoverWhole` berechnet aus einem bekannten Anteil den Gesamtbedarf, `measureCups` den Bedarf in Dosen nach Abzug der offenen Dose. |
| Nachkommastellen untersuchen | [6E01](../../src/m06e01/main.js), [6E02](../../src/m06e02/main.js), [6E03](../../src/m06e03/main.js), [6E04](../../src/m06e04/main.js) | `placeText` setzt das Komma in ganze Anzahlen kleiner Einheiten. `decimalLens` und `millimetre` halten die genaue Marke auch an Abschnittsgrenzen fest. `decimalDivision` bestimmt die erste Rückkehr eines Rests. `writtenDecimals` schreibt die Rechenschritte und den Periodenstrich. `writtenDecimal` prüft bei Bedarf auch die Stellenzahl. |
| Den letzten Strich vorhersagen | [6E13](../../src/m06e13/main.js) | `tenPairs` zerlegt den gekürzten Nenner, ergänzt fehlende Zweien oder Fünfen und berechnet die kürzeste Dezimalschreibweise. `decimalMarks` liefert benachbarte Striche und den exakten Abstand als Bruchteil einer Einheit. `sluiceGauge` vergrößert diesen Bereich. Auf `brassDesk` setzt `twins` die Faktoren zu Zehnern zusammen. |
| Eigene Skalen konstruieren | [6E14](../../src/m06e14/main.js) | `decimalStaff` ermittelt die regelmäßigen Abstände aller inneren Kerben mit endlicher Dezimaldarstellung. `workedTour` in `tools/math/worked-tour.js` prüft Tastatur, Berührung, die eigene Konstruktion im Lösungsbild und die Sichtbarkeit ohne Bewegung. |
| Eine Ziffer unter dem Periodenstrich | [6E15](../../src/m06e15/main.js) | `repeatingDigit` führt Vorperiode, Neuntel, exakten Wert, Divisionsrest und den Verschnitt für neun Bänder zusammen. `oneBar` beschriftet das Modell. `lanternGarden` zeichnet bis zu zehn Papierlaternen mit einzeln steuerbarem Licht. Mit `workedScene` teilen sich Frage und Auflösung eine Zeichnung, auf Wunsch mit eigenem Eingabewerkzeug. |
| Die Messung an vielen gleichen Lagen | [6F13](../../src/m06f13/main.js) | `paperStack` trennt Blatt, Seite, Dicke in Metern und Messung in Millimetern. `averageBand` gibt den Bereich möglicher Mittelwerte nach einer Rundung an. `bookTools` zeichnet die Kanten und lässt das unterste Zehntel einer Skala bis auf ein einzelnes Blatt anwachsen. |
| Zwei Papiere vergleichen | [6F14](../../src/m06f14/main.js) | `stackTest` berechnet für jede Bündelzahl beide Höhen und die Bereiche der gerundeten Anzeigen. `bookTools` zeichnet die Papierlagen im selben Maßstab. Der Versuch wertet die Vorhersage für die selbst gewählte Blattzahl aus. |
| Größen auf dem Rechenblatt | [6E05](../../src/m06e05/main.js), [6E06](../../src/m06e06/main.js), [6E07](../../src/m06e07/main.js), [6E08](../../src/m06e08/main.js), [6E10](../../src/m06e10/main.js) | `cashDrawer` verbindet dieselben Tauschschritte wie in 6A mit ganzen Cent. `halfCloth` legt vier gleich große Streifen um. `ribbonOrder` berücksichtigt den Gesamtverlust beim Zuschnitt genau einmal. `receiptBook` zeigt eingegebene Einzelbeträge und trennt sie von der Erklärung. |
| Welche Werte wurden gerundet? | [6E09](../../src/m06e09/main.js), [6E11](../../src/m06e11/main.js) | `readingWindow` gibt den Bereich nichtnegativer Messwerte an, die bei kaufmännischer Rundung dieselbe Anzeige ergeben. `twinScales` zeichnet den gemeinsamen Bereich oder die Lücke auf einer festen Skala. |
| Stand, Änderung und Bezugsmarke | [6F01](../../src/m06f01/main.js), [6F02](../../src/m06f02/main.js), [6F04](../../src/m06f04/main.js), [6F06](../../src/m06f06/main.js), [6F10](../../src/m06f10/main.js), [6F11](../../src/m06f11/main.js) | `alpineLake` hält Ufer und Spiegelung zusammen. `weatherDial` und `signedGauge` trennen Stand und Pfeil. `turningStaff` dreht die Skala um ihre Nullmarke. `lakeStaves` zeichnet eine gemeinsame Wasserlinie neben einer oder zwei Pegellatten. Ein positiver Versatz erhöht den Zahlenwert der rechten Ablesung und senkt deren Nullpunkt. |
| Terme lesen und umkehren | [6F05](../../src/m06f05/main.js), [6F08](../../src/m06f08/main.js), [6F09](../../src/m06f09/main.js) | `markedTerm` klammert nach der Antwort einen oder zwei Bereiche typografisch ein. `machineEquation` akzeptiert beide Leserichtungen und gleichwertige Terme auf jeder Seite, erkennt jedoch auch den Unterschied zwischen einer ursprünglichen Maschinengleichung und ihrer Lösung. Für die Gleichung nach beliebigen Äquivalenzumformungen stattdessen `equation` verwenden. |
| Stoff und Außenrand | [6I13](../../src/m06i13/main.js) | `rightPanel` prüft die drei Messwerte und markiert die gewählte Naht. `joined` dreht die zweite Hälfte um die Kantenmitte und liefert Außenweg, Naht und Gesamtband. `shadeStudy` zeigt beide Entwürfe im selben Maßstab. `triangularTiling` ordnet kleine Dreiecke zu vollständigen Reihen. |
| Höhe und Weg auseinanderhalten | [6F12](../../src/m06f12/main.js) | `liftPath` legt Wegpunkte in Zentimetern an und nutzt `journey` für die Abschnitte. `after` findet die genaue Höhe nach einem Bruchteil des Wegs, auch beim Rückweg. `lampStudy` führt bis zum Fotopunkt. Zwei Bezugshöhen lassen sich an derselben ruhenden Lampe vergleichen. |
| Dieselbe Mischung, verschiedene Gesamtmengen | [6G01](../../src/m06g01/main.js), [6G02](../../src/m06g02/main.js), [6G05](../../src/m06g05/main.js), [6G09](../../src/m06g09/main.js) | `bench` kann mit `views` je Regler nur die gerade nötigen Eingaben anzeigen. Ein Ansichtswechsel erhält den gespeicherten Wert. `shareLine` zeichnet Anteile auf dieselbe Breite, auch für verschiedene Gruppengrößen. `equalGrids` ordnet dieselben Gegenstände nacheinander in mehrere vollständige Rechtecke um. Die Zuordnung wird an den Übergängen beibehalten. |
| Zwei Größen und eine Uhr | [6G03](../../src/m06g03/main.js), [6G04](../../src/m06g04/main.js), [6G06](../../src/m06g06/main.js), [6G08](../../src/m06g08/main.js) | `pumpComparison` speist beide Schaugläser aus `supply` und stoppt jedes Fass bei seiner Füllgrenze. `trip` rechnet mit rationalen Abschnittsdauern in Sekunden und Geschwindigkeiten in m/s. Eine Pause ist ein Abschnitt mit Tempo null. Die Zeit nach Ankunft gehört nicht zur Reise. |
| Plan, Gelände und Maßstab | [6G07](../../src/m06g07/main.js), [6G08](../../src/m06g08/main.js), [6G12](../../src/m06g12/main.js) | `drawingScale` rechnet Planzentimeter und echte Meter exakt um. `enlarge` ändert die Papiergröße mit der dazugehörigen Maßstabszahl. Ein Bildschirmzoom bleibt davon unabhängig. `forestRoute` verankert Hof, Steg und Waldtor auf demselben Weg, auch bei anderem Kameraausschnitt. |
| Vom Gegenstand zur Messung | [6H02](../../src/m06h02/main.js), [6H03](../../src/m06h03/main.js), [6H05](../../src/m06h05/main.js) | `shears` hält das Gelenk fest, `angleFace` zeigt die durchlaufene Öffnung einschließlich 0° und 360°. `setSquare` nutzt für beide Zahlenkränze dieselben Teilstriche. `rayTick` wählt Fünferschritte. `guides` und `underPrint` erlauben parallele Hilfslinien und Konstruktionen unter der Skala. |
| Achsen, Falten und Einordnen | [6H06](../../src/m06h06/main.js), [6H07](../../src/m06h07/main.js), [6H09](../../src/m06h09/main.js), [6H10](../../src/m06h10/main.js) | `features` berechnet die Eigenschaften streng konvexer Drei- und Vierecke aus ihren Ecken. `tiles` verwendet dieselben Daten für Seitenstriche, Winkel und Parallelzeichen. `house` liest Pfeile vom Sonderfall zur Familie. Die Spitze der Kerbe von `notchedLeaf` ist ein konstruierbarer Punkt. `paperFold` hält die Faltkante auch während der Bewegung fest. |
| Mittelsenkrechte und Winkelhalbierende | [6H13](../../src/m06h13/main.js) | `equalDistance(a,b)` liefert die Mittelsenkrechte und unterscheidet mit `cuts(r)` Lücke, Berührung und zwei Schnittpunkte gleich großer Kreise. `pins` verbindet im Bild gekennzeichnete Punkte mit Tastatur und Berührung. Die Aufgabe prüft beide möglichen Markenpaare am Weg. |
| Lage und Abstand auf einer Karte | [6H04](../../src/m06h04/main.js), [6H08](../../src/m06h08/main.js), [6H11](../../src/m06h11/main.js), [6H12](../../src/m06h12/main.js) | `canal` leitet Steg und Länge aus den gleichen Uferpunkten ab. `treasure` hält die Schrittweite auch in der Punktlupe fest. `benchLine` bestimmt die möglichen Plätze mit `lineCircle`, einschließlich Berührung, leerer Menge und nicht ganzzahliger Positionen. |
| Grundlinie, Höhe und Schnitt | [6I01](../../src/m06i01/main.js), [6I03](../../src/m06i03/main.js), [6I04](../../src/m06i04/main.js), [6I06](../../src/m06i06/main.js) | `tiedBed` trennt Randstücke und Einheitsquadrate. `squareUnit` zählt in zwei Richtungen. `stripCut` zerlegt auch Schräglagen mit außen liegendem Lot. `twinPatch` wendet eine Kopie um die Seitenmitte, mit Deckseite null auch beim Dreieck. Beim Filmen den gesamten Drehbogen freihalten. |
| Ufer mit Loten aufnehmen | [6I14](../../src/m06i14/main.js), [6I15](../../src/m06i15/main.js) | `shoreSurvey` rechnet mit exakten Stationsabständen und Breiten. `at` liefert die Vorhersage auf der Geraden. `insert` zerlegt die Änderung mit Vorzeichen in zwei Dreiecke, auch bei außermittiger Teilung. `shoreChart` hält den Maßstab beider Achsen gleich. `reedBed` malt das unveränderte Ufer unter allen Karten. |
| Markierung am Rad und Kreissektoren | [6I07](../../src/m06i07/main.js), [6I08](../../src/m06i08/main.js) | `woodRound` dreht die Jahresringe im Werkstück mit. `rollCircle` liefert Berührpunkt, Spur und Randmarke bei schlupffreiem Rollen nach rechts. `sectorRow` hält Schnittkanten, Sehnen und Bogenlängen getrennt. `woodSectors` legt gerade Anzahlen von Stücken abwechselnd und zeigt eine innere und eine äußere Vergleichsfigur. Die Rechteckform ist ein Grenzfall. |
| Zusammengesetzte Gartenpläne | [6I09](../../src/m06i09/main.js), [6I10](../../src/m06i10/main.js), [6I11](../../src/m06i11/main.js) | `gardenPlans` zeichnet Pflanzfläche, Messlinien und die äußere Spur. `endBed` berechnet für einen oder zwei Halbkreise genaue Kästchenschranken bei ganzzahligem Radius. `readingWindow` und `imageRange` bilden Rundungsgrenzen ohne Zwischenrunden von der Höhe auf die Fläche und den Saatbedarf ab. |
| Körper, Schatten und Schrägbild | [6J01](../../src/m06j01/main.js), [6J03](../../src/m06j03/main.js), [6J04](../../src/m06j04/main.js) | `studySolid` und `village` trennen den Körper von seiner Projektion. `towerPlan` verknüpft den Bauplan mit `stackYard`. `silhouettes` nimmt entlang jeder Blicklinie das Maximum, `voxelField` zählt Volumen und Außenfläche. Das Schrägbild in `cabinetBox` hat eine eigene Projektionsregel. |
| Von der Kante zum Netz | [6J05](../../src/m06j05/main.js), [6J06](../../src/m06j06/main.js), [6J07](../../src/m06j07/main.js) | `foldingBox` faltet die Flächen starr. Mit `tabEdge` und `sameEdge` lassen sich auch entgegengesetzt durchlaufene Kanten vergleichen. `boxStudio` zeichnet die Abwicklung, `mantles` zeigt auch gekrümmte Mantelflächen. |
| Schichten, Füllstand und Klebestellen | [6J08](../../src/m06j08/main.js), [6J09](../../src/m06j09/main.js), [6J11](../../src/m06j11/main.js), [6J12](../../src/m06j12/main.js) | `unitYard` speichert gekachelte Ansichten und zeichnet nur sichtbare Quaderseiten. `aquarium` rechnet mit den Innenmaßen, `waterCase` zeigt die Wandstärke. `stepBlock` dreht den oberen Quader um die gemeinsame Kante und lässt beide Berührflächen sichtbar werden. Für die Hälfte der Drehung und für beide Endlagen Platz lassen. |
| Wasserstand beim Eintauchen | [6J14](../../src/m06j14/main.js) | `sectionSolid` integriert auch angeschnittene Schichten mit linear veränderlicher Querschnittsfläche. `polished` zeichnet denselben Körper anhand der elliptischen Querschnitte. `immersion` bilanziert Wasser, eingetauchtes Volumen und Überlauf in einem quaderförmigen Gefäß. `measuringTank` liest die Höhe aus diesem Modell. Benutze beim Herausheben nach einem Überlauf die verbliebene Wassermenge. |
| Eine Messung selbst kontrollieren | [6J15](../../src/m06j15/main.js) | `measurementRow` verwaltet die Ablesungen und den Entwurf der Rechnung. `withMeasurementChoices` merkt sich getrennt für Beispiel und eigene Messung auch die gewählten Antwortoptionen. Ein Wechsel darf weder eine fehlende Kontrolle zur Null machen noch eine vorherige Antwort für die neue Reihe bestätigen. |
| Zählrahmen und Erhebung | [6K01](../../src/m06k01/main.js), [6K02](../../src/m06k02/main.js), [6K03](../../src/m06k03/main.js) | `quadrats` rechnet Randpunkte genau einem Feld zu. `daisySurvey` hält die Blüten während der Rahmenbewegung an denselben Stellen. `tally` zeichnet jeden fünften Strich quer. Beim Wechsel zur Häufigkeitstabelle die Zähleinheit neu nennen. |
| Vier Diagramme aus einer Liste | [6K05](../../src/m06k05/main.js), [6K06](../../src/m06k06/main.js) | `countParts` leitet Prozent und Winkel aus demselben Bruch ab. `leafColumns`, `leafBars`, `leafStrip` und `leafCircle` verwenden dieselbe Reihenfolge und zusätzliche Beschriftungen. `shareGrid` prüft Summen und kopiert Anteile für drei Kategorien. `copyShares` liest Zelladressen und berechnet die Anteile, ohne Benutzereingaben als Programm auszuführen. |
| Ausgleichen und sortieren | [6K07](../../src/m06k07/main.js), [6K08](../../src/m06k08/main.js) | `meanTransfer` plant einzelne Umfüllungen bei gleichem Querschnitt. Jeder Zeitpunkt erhält die Gesamtmenge. `rainCups` stellt die Höhen dar. Mit `rankPaths` behalten auch gleiche Werte die Zuordnung zum Tag. Median an den mittleren Plätzen und Mittelwert als Ausgleich getrennt zeigen. |
| Fehlendes Wasser eingrenzen | [6L11](../../src/m06l11/main.js) | `rainEvidence` prüft den Zu- und Überlauf in der Gegenrichtung zu `catchment`. Eine volle Tonne ohne Messwert für den Überlauf liefert eine Spanne. `observeRain` verwendet die Befüllung aus `daily-rain`. `spillStudy` zeigt beide Grenzfälle und bei einer Messung auch den Stand im Eimer. |
| Eigene Messreihe | [6K13](../../src/m06k13/main.js) | `measurementRow` trennt Beispiel und eigene Eingaben. `readTenth` unterscheidet den Messwert null, die ausdrücklich markierte Lücke, eine leere Zelle und einen ungültigen Eintrag. `summarizeTenths` rechnet in Zehnteln und liefert für Mittelwert und Median exakte Brüche. Die Lösung entsteht aus den aktuellen Messungen. Beim Umfüllen bleibt die Skala fest. |
| Messwerte gruppieren | [6K14](../../src/m06k14/main.js) | `herbarium` liefert die Zeichenfläche, `pressed` hält Anfang und Spitze bei der Messung fest. `halfOpenTable` verwendet durchgehend Klassen von der unteren Grenze bis **unter** die obere. Außerhalb des Bereichs muss eine neue Klasse angelegt werden. `atLeast` gibt die kleinste und größte mögliche Anzahl für eine Schwelle allein aus der Tabelle zurück. Bei `classify` im Histogramm gehört der letzte Endpunkt noch zur letzten Klasse. |
| Den Boxplot aus einzelnen Beobachtungen entwickeln | [6K15](../../src/m06k15/main.js) | `boxSources` gibt für jede Marke die beteiligten Plätze der geordneten Reihe und die ursprünglichen Indizes zurück. Bei gleichen Messungen bleiben die Karten unterscheidbar. Mit `arrange` die Reihe ordnen, mit `pins` die inneren Plätze wählen und mit `boxEditor` die Marken auf der Skala setzen. |
| Eine Meldung nachrechnen | [6G14](../../src/m06g14/main.js) | `countReport` hält Zähler und Gesamtzahl neben dem gekürzten Verhältnis fest. `twoReports` trennt Anzahländerung, Prozentpunkte und relativen Anstieg. `reportsFor` rekonstruiert alle passenden Gruppengrößen innerhalb der Grenzen. `schoolPress` und `schoolYard` setzen Zeitung und Sitzplan. `labelFade` hält zwei wechselnde Texte auf derselben Zeile auseinander. |
| Eine Vorlage drucken | [6G15](../../src/m06g15/main.js) | `pins` übernimmt die Markierungen in die Auflösung von `workedScene`. Die Wiederholung derselben acht Felder zeigt die Zusammensetzung der ganzen Gruppe. `ledger` berechnet die Zinsen für das selbst gewählte Gegenbeispiel. |
| Anteile und Zufall | [6K04](../../src/m06k04/main.js), [6K09](../../src/m06k09/main.js), [6K10](../../src/m06k10/main.js), [6K11](../../src/m06k11/main.js) | `trialPair` zeichnet dieselben Beobachtungen als Beete und als Streifen. Bei `equal:0` steht ein Platz für einen Samen, bei `equal:1` ist die Gesamtbreite gleich. `seedDraw` hält das Protokoll und den Beutelbestand getrennt. Das Wahrscheinlichkeitsmodell kommt aus `urn`, die konkrete Folge aus `series`. |
| Regenschicht und Skala | [6L01](../../src/m06l01/main.js), [6L02](../../src/m06l02/main.js), [6L04](../../src/m06l04/main.js) | `waterShape` verändert die Grundfläche bei festem Inhalt. `rainPlane` projiziert die Wasserschicht und die Wellen auf dieselbe Ebene. Die gezeichneten Tropfen dienen der Orientierung. `rainGauge` unterscheidet Öffnung und inneren Querschnitt. `rainScale` koppelt die Zeichnung des Randes und die Zeigerposition an dieselbe Teilung. |
| Vom Stapel zurück zur Fläche | [7L/6L](../../tools/math/primer/07.js) | `rainStack` löst vier Platten in umgekehrter Stapelreihenfolge. Der Faktor für die vergrößerte Höhe ist nur zum Zeichnen da. Bei der Volumenrechnung gilt der Maßstab 1. |
| Der goldene Quadratdezimeter | [6L03](../../src/m06l03/main.js), [6L05](../../src/m06l05/main.js) | `litreView` folgt den hundert Teilen von `stackTiles`. `paintLitre` fasst erst nach dem Landen die Seitenflächen eines Stapels zusammen. Die oberste Platte bleibt sichtbar. Im ruhigen Modus erscheint der nächste Zustand nach dem Aufsetzen. Beim Beweis die Reihenfolge der beiden unabhängigen Argumente freilassen. |
| Wetterliste und Speicher | [6L06](../../src/m06l06/main.js), [6L07](../../src/m06l07/main.js), [6L08](../../src/m06l08/main.js), [6L09](../../src/m06l09/main.js) | `dailyRain` verwendet `catchment` in der angegebenen Reihenfolge. Eine frühere Fehlmenge bleibt sichtbar, auch wenn am Ende noch Wasser da ist. `eventLevel` schneidet erst am Rand ab. `waterLog` nimmt Bruchwerte für die Tabelle und die Messlatte. Bei Null, Lücke und Überlauf verschiedene Zeichen setzen. |
| Verschiebbare Trennwand | [6L12](../../src/m06l12/main.js) | [rainDivider](models/rain-divider.js) gibt für beide Beete Fläche, Zulauf, Vorrat und Portion je Pflanze als Brüche zurück. Bei null Gießwasser ist jede Stellung möglich. [partitionTray](material/partition-tray.js) zeichnet die Wand maßstäblich, [adjust](tasks/adjust.js) speichert die Eingabe in ganzen Zentimetern. Das Bild und die Rückmeldung verwenden dieselbe Stellung. |
| Vom Messfeld zum Dach | [6L10](../../src/m06l10/main.js) | `roofSurvey` und `mapLayers` teilen den Maßstab mit der Jahreskarte. `rainSection` bestimmt die Auftreffstelle für senkrechten Regen am Giebel. Bei höherem First die beiden Traufen und das waagerechte Maß festhalten. |
| Kamera und Schnittfläche gekoppelt halten | [13B](../../src/m13b04/main.js) | `stills` zeigt bei reduzierter Bewegung eine gemeinsame Momentaufnahme aller beteiligten Größen. |
| Verschachtelte Schreibweisen lesen | [9H](../../src/m09h02/main.js), [9J](../../src/m09j04/main.js), [12F](../../src/m12f04/main.js) | `parens`, `frac`, `binomialIdentity` und `integralLine` liefern die Form und die Position der einzelnen Teile für die Lesefassung. |
| Eine Summe auswerten | [10H](../../src/m10h04/main.js), [12D](../../src/m12d04/main.js) | `sumSign` trennt den Summanden von einer folgenden Gleichheit und deren Ergebnis. |
| Jahreskarte und Maßstäbe | [Vorschau](../../tools/math/map-preview.js) | `mapWindow`, `mapTiles` und `mapFlight` halten Ortsangaben während der Fahrt in Metern fest. `mapTile`, `showMap` und `mapLayers` verwenden dieselbe Projektion für benachbarte Auflösungen. |
| Jahreskarte zeichnen | [Vorschau](../../tools/math/map-preview.js) | `catchmentMap` verbindet `gardenPlan`, `rosette`, `rainBarrel` und `glassRoof` mit `meadowFloor`, `grove` und `watercourse`. `raster` funktioniert auch im Worker. |
| Jahreskarte bebauen | [Vorschau](../../tools/math/map-preview.js) | `pitchedRoof`, `rail`, `footbridge`, `gravel` und `lilyPool` verwenden Meter für Länge und Breite. |
| Eine Erklärung an eine Antwort binden | [7I/7H](../../tools/math/primer/07.js), [7L/V7](../../tools/math/primer/07.js) | `unfold` hält beim Startbild, reserviert eine Zeile für die Formel und wechselt erst am Ende zur neuen Lesart. |
| Gleich große Portionen und einen Rest legen | [V2/V1](../../tools/math/primer/bridges.js), [V3/V2](../../tools/math/primer/bridges.js) | `matchClouds` ordnet austauschbare Stücke den Zielplätzen zu. `portions` wählt aus dem kleinsten Abstand die Größe. `nutPortions` zeigt den Rest, `beanBowls` erhält beide Farben. |
| Eine Teilung verfeinern | [V4/V3](../../tools/math/primer/bridges.js), [V5/V3](../../tools/math/primer/bridges.js) | `measureStrip` zieht zusätzliche Linien im selben Ganzen. `fillMark` setzt die Messmarke und die Oberfläche mit derselben Volumenskala. |
| Länge beim Biegen und Vergrößern erhalten | [V5/V1](../../tools/math/primer/bridges.js), [V6/V5](../../tools/math/primer/bridges.js) | `metreBand` lädt zum Abzählen einzelner Zentimeter ein. `bend` dreht das freie Stück in `bentWire` um eine feste Ecke. |
| Gleichheit, Gegenzahlen und Mitte | [7F/7C](../../tools/math/primer/07.js), [7F/V8](../../tools/math/primer/07.js) | `equalGaps` setzt den Abstand in beide Richtungen an. `missingLoad` vergleicht zwei beladene Waagschalen. |
| Messen mit und ohne freien Zufluss | [7B/V5](../../tools/math/primer/07.js), [7L/7J](../../tools/math/primer/07.js) | `glassGap` zeigt die Differenz zwischen zwei Füllständen. `openRain` legt Dach, Becher, Baum und Zeitfenster zusammen. |
| Beobachtete und mögliche Ergebnisse unterscheiden | [7K/7J](../../tools/math/primer/07.js), [7K/7A](../../tools/math/primer/07.js) | `diceRows` sortiert die Würfe der Aufzeichnung mit `gridTransit`. In `divisorCards` zeigt eine unvollständige Gruppe den Rest. |
| Längen und Flächen auseinanderhalten | [V7/V6](../../tools/math/primer/bridges.js), [8B/7F](../../tools/math/primer/08.js), [8F/7A](../../tools/math/primer/08.js) | `tileBed` stellt Umfang oder Flächeninhalt heraus. Bei `glazedParts` lassen sich beide Seitenlängen, die Zerlegung und die Formel beschriften. |
| Von beiden Achsen aus ablesen | [8C/V6](../../tools/math/primer/08.js), [8D/8C](../../tools/math/primer/08.js), [8H/8C](../../tools/math/primer/08.js) | `readAxes` folgt über `readingPath` einem Lot zum Datenpunkt und dem anderen zur Skala. Beim Rückwärtslesen kehrt sich der Weg um. |
| Winkel und Seiten aufeinander beziehen | [7H/V6](../../tools/math/primer/07.js), [9B/9A](../../tools/math/primer/09.js), [9G/9F](../../tools/math/primer/09.js) | `splitAngle` macht Teilwinkel lesbar. `rightRope` zeichnet am selben Maßstab und hält die Beschriftung vom Seil fern. `sectorSteps` setzt Kreisanteile ein. |
| Wachstum am Lebewesen deuten | [10A/7E](../../tools/math/primer/10.js), [10A/9I](../../tools/math/primer/10.js) | `leafChange` verbindet Längenfaktor und Blattfläche. `coverSteps` zeigt diskrete Anteile im Teich und blendet während des Übergangs das Datum aus. |
| Stichproben vergleichen | [10G/8J](../../tools/math/primer/10.js), [10H/8J](../../tools/math/primer/10.js), [13K/12J](../../tools/math/primer/13.js) | `seedShares` und `twoSamples` machen die Bezugsgruppe sichtbar. `missingPlants` ergänzt dieselben Beobachtungen zu zwei möglichen Grundgesamtheiten. |
| Summen als Fläche verstehen | [10J/9I](../../tools/math/primer/10.js) | `stairPair` dreht eine Kopie der Treppe neben dem Original und ergänzt beide zu einem Rechteck. |
| An einen Grenzwert heranfahren | [11A/10F](../../tools/math/primer/11.js), [11B/11A](../../tools/math/primer/11.js), [13H/11A](../../tools/math/primer/13.js) | `plotFlight` und `zoomPlot` verändern die Achsen in Modellkoordinaten. `rootScales` berechnet die nächsten Dezimalstellen mit `radicalScale`. |
| Räumliche Längen unverzerrt ablesen | [11G/11F](../../tools/math/primer/11.js), [12G/11F](../../tools/math/primer/12.js) | `componentPath` legt die Reihenfolge der Teilwege vor der Kamerafahrt fest. `directedStep` erhält die Richtung. `hingeLength` dreht die Ansicht mit `hingeFrame`. |
| Volumina durch Zerlegen vergleichen | [13B/9G](../../tools/math/primer/13.js) | `cylinderParts` zerlegt beide Körper in gleich große Teile. `pairedCylinders` stellt die Scheiben und Sektoren mit verdeckten Flächen dar. |
| Vektoren und Matrixspalten verbinden | [13D/11F](../../tools/math/primer/13.js), [13I/13D](../../tools/math/primer/13.js) | `arrowRun` legt die Vielfachen zweier Vektoren hintereinander und kann sie als Linearkombination von Spalten deuten. |
| Treffer, Masse und Dichte unterscheiden | [11H/9J](../../tools/math/primer/11.js), [13F/12J](../../tools/math/primer/13.js), [13F/12K](../../tools/math/primer/13.js) | `seedCases` erfasst die Positionen der Treffer. `massWindow` grenzt ganze Zählwerte ein. `standardPair` zeigt die gleiche Wahrscheinlichkeit auf zwei Skalen. |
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
| Sortierwege gestalten | [Vorschau](../../tools/math/sort-preview.js), [24 Tage](../../src/m10g02/main.js), [16 Beete](../../src/m11h01/main.js) | `gridRoute` ordnet die Plätze neu. Mit `gridTransit` wechseln die Stücke davor und danach ihre Größe. `followPiece` markiert immer dieselbe Beobachtung. |
| Sortierwege im Bild prüfen | [Vorschau](../../tools/math/sort-preview.js) | `boxClearance` prüft die Abstände ganzer Rechtecke. `pickBox` wählt das getroffene Stück im selben Koordinatensystem. |
| Sortierwege in zwei Darstellungen lesen | [Vorschau](../../tools/math/sort-preview.js), [Regen und Wind](../../src/m10g02/main.js), [Keimung](../../src/m11h01/main.js) | `daySortScene` und `bedSortScene` zeichnen im Atelier und im Film dieselben Wege. `sortedDays` ordnet Beobachtungen nach zwei Merkmalen. `bedBranch` öffnet Möglichkeiten, `gatherBeds` gruppiert sie nach der Anzahl der Keimlinge. |
| Eine Szene als Standbild untersuchen | [Tropfen](../../src/m13l01/main.js), [Würfel](../../src/m07k05/main.js) | `filmClip`, `solutionClip` und `stillDrawing` liefern eine Szene zu einem bestimmten Zeitpunkt. `openDetail` zeichnet sie im gewählten Maßstab neu. |
| Eine Beschriftung mit ihrem Ergebnis zeigen | [Der vierte Stapel](../../src/m07f08/main.js), [Ein Wurf](../../src/m07k05/main.js) | `readTogether` gruppiert mehrere Bereiche. `readRegion` meldet die Größe einer Figur. Mit `read` kann `label` die Zeile selbst vermessen. |
| Ganze Zahlen mit gemeinsamer Basis zerlegen | [Vier und fünf Stapel](../../src/m07f08/main.js) | `staircase` verteilt die Einheiten paarweise. `stepSums` zeigt, welche Einheiten übrig bleiben. |
| Zehnerstellen wechseln | [Pollen](../../src/m09c02/main.js), [Zweimal umrechnen](../../src/m09c03/main.js) | `decadeSteps` liefert die bewegte Stelle und bei jeder Ankunft den ganzzahligen Exponenten. `placeZero` blendet Platzhalter rechtzeitig aus. |
| Etwas aus einem Fach ziehen | [Zinsen](../../src/m08a04/main.js) | `aperture` gibt ein Fenster und die Prüfung auf eine vollständig sichtbare Beschriftung vor. |
| Einen Term streichen | [Potenzen](../../src/m08e04/main.js) | `strike` lässt Exponenten, Ziffern und Strichenden unterscheidbar. |
| Punkte und Kanten zusammen lesen | [Graphen](../../src/m08c04/main.js), [Wertepaare](../../src/m10i03/main.js) | `graphNames` und `pointNames` bevorzugen freie Stellen. `meetsLine` prüft die Lage zur Kante. `pairGuides` führt vom Wertepaar zum Punkt und zurück. |
| Punkte und Bildpunkte setzen | [Streckung](../../src/m08h02/main.js), [Graphentransformation](../../src/m10e05/main.js) | `coordinates` verwendet `coordinateNames`, um die Namen fester und selbst gesetzter Punkte gemeinsam zu platzieren. |
| Einzelne Rasterpunkte in der Lupe setzen | [Viertelliter](../../src/m10f03/main.js), [Wendetangente](../../src/m11e05/main.js) | `pointGrid` berechnet die Schritte. `pointLoupe` führt einen Entwurf. `tapInPicture` trennt das Tippen vom Verschieben. |
| Eine Rechnung neben der Erklärung zulassen | [Segel](../../src/m12g07/main.js), [Messplan](../../src/m13f09/main.js) | `withAccessory` erhält das Bild und das Verhalten des eingebetteten Bausteins. |
| Ziehen und Zurücklegen unterscheiden | [Zwei Züge](../../src/m08i01/main.js) | `urn` liefert mögliche Pfade und Bestände. `urnTrack` führt Buch über Kugeln im Beutel und außerhalb. `urnRecord` lässt beim Zurücklegen eine flache Karte als Protokoll stehen. |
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

**Für gemischte Aufgaben** führt [`variations`](tasks/variations.js) mehrere kurze Blätter mit denselben mathematischen Ideen in wechselnder Reihenfolge. Jedes Blatt beginnt mit seiner eigenen Frage. Über `idea` findet [`practiceBook`](models/practice-book.js) eine noch unbearbeitete Aufgabe auf einem anderen Blatt. Ein Hinweis oder eine Musterlösung bleibt beim jeweiligen Entwurf. Die Lösung anzusehen setzt keinen Haken. Der nächste eigene Versuch lässt sich mit dem neuen Auftrag von der unterstützten Lösung unterscheiden.

Für die Überprüfung `choice`, `multi`, `number` und `term` verwenden. Wenn die Rechenart schon ein eigenes Feld hat, fragt [`finalValue`](tasks/final-value.js) nach dem ausgerechneten Wert. Das Feld akzeptiert auch gleichwertige Brüche, gemischte Zahlen und exakte Dezimalzahlen. Für eine passende Rechnung zur falschen Frage lohnt sich eine Rückmeldung, die diese andere Frage stellt. Das [Bootshaus](../../src/m06d12/orders.js) gibt ein Beispiel.

Mit `npm run math:jahr` entsteht die [Jahresdatei für Klasse 6](../../tools/math/jahr/export.js). Player und Export nutzen denselben Ascent-Packer. Die Ausgabe behält die ausführbare Seite mit ihren Prüfsummen, beide Schriften und ihre Lizenzen. Skripte und Stile stecken schon in der Seite. Das Katalogbild wird als kleine Vorschau übernommen. Der [Bildexport](../../tools/math/jahr/covers.js) rendert zusätzlich je Thema die erste Szene und das Startbild der späteren Karte. Übersicht, Wochenplan und Lernproben verwenden denselben Bildverweis. Für das Bild der späteren Karte bleibt die Lösung verdeckt. Die Zeichnungen in den Aufgaben werden weiterhin in voller Auflösung aus ihrem Modell aufgebaut. Falls ein weiteres Werk zusätzliche Dateien lädt, zuerst [die Liste der benötigten Ressourcen](../../tools/math/jahr/collect.js) prüfen. Das [Archiv](../../tools/math/jahr/archive.js) gruppiert ähnliche Codeabschnitte vor dem Komprimieren mit gzip. Zusammengelegt werden ausschließlich bytegleiche Abschnitte. Der Sortierschlüssel ignoriert die Namen im Code. Vor dem Packen werden einzelne Buchstaben und das Markierungsbyte in einer eigenen Folge abgelegt. Der [Leser](../../tools/math/jahr/open.js) setzt jedes Byte wieder an seinen Platz. Der Export vergleicht jeden Eintrag nach dem Auspacken mit den Originalbytes. Das [Startskript](../../tools/math/jahr/boot.js) lädt den Player aus demselben Archiv. Für beide Skripte gilt jeweils die bei der Ausgabe berechnete Prüfsumme. In der Datei laufen die Werke im isolierten SDK-Fenster. Lernkarten, Wochen, Vorwissen und Werkstatt verwenden dieselben Ansichten wie im Player.

Nach einem Export prüft `node tools/math/jahr/delivery.js` die Downloadfunktion. `node tools/math/jahr/play-tour.js --all` öffnet die vollständige Playlist einschließlich der Filme. Mit `--phone` läuft die Prüfung im schmalen Fenster bei reduzierter Bewegung. Für kürzere Durchläufe stehen `--engine firefox` oder `--engine webkit` ohne `--all` zur Verfügung. `node tools/math/jahr/library-tour.js --shots --all 320-de 1280-de` prüft die Bildverweise, alle Druckvorlagen und Wochen bei abgeschaltetem Netz. Die fertige Datei bleibt unter `.look/math/Klasse6/`.

Der [Wortschatz](../../tools/math/woerter/index.js) verwendet die normalen Suchtreffer unter `#suche`. Die erste Werkkennung liefert die Facheinordnung und den Einstieg. Weitere Kennungen führen zu anderen Darstellungen oder zur eigenen Prüfung. Bei einem neuen Begriff eine Erklärung, eine neue Frage und einen getrennten Lösungsweg angeben. Suchausdrücke dürfen dieselbe Normalform nur bei gleicher Bedeutung haben. `node tools/math/woerter/tour.js --shots` prüft Anzeige, Filter und Rückkehr. Mit `--only c` lässt sich 6C einzeln durchlaufen. Nach dem Jahresexport prüft `--offline` dieselben Texte in der Einzeldatei.

Für den [Ausblick](../../tools/math/ausblick/rounds.js) werden pro Runde drei Vorwissensfragen der Siebten über ihre tatsächlichen Voraussetzungen ausgewählt. Unter `#ausblick/6` öffnet das Bild die erste Frage, die zweite Schaltfläche die neue Schlussaufgabe. Die kurzen Fragen teilen ihren Bearbeitungsstand mit den entsprechenden Einstiegen in die Siebte. Die Auflösung einer Aufgabe läuft über [unfold](scenes/unfold.js) und [responseForm](../../tools/math/response-form.js). `node tools/math/ausblick/tour.js --shots` prüft beide Einstiege und den Weg zurück. `--offline` öffnet die zuletzt erzeugte Jahresdatei. Unter `--only` stehen `saat`, `falter`, `frost` und `segel` zur Wahl.

Die [Werkstatt für unterwegs](../../tools/math/uebungen/plan.js) verwendet die Blätter und Zeichenfunktionen der vier Werke und die [Rückmeldung für Vorwissensfragen](../../tools/math/response-form.js). Beim Wechsel in die gemischte Runde behält jede Frage genau einen Zustand. Der [Export](../../tools/math/portable.js) bündelt Schriften, Klänge, Zeichenfunktionen und Antwortprüfung nur einmal je Datei. Keine erzeugte Ausgabe einchecken. Nach `npm run math:werkstatt` prüft `node tools/math/uebungen/tour.js --links --all 390-de 1280-de-calm` die Downloadwege und alle Aufgaben ohne Netz.

Jede Aufgabe liefert mit `illustrated` eine Erklärung. Die automatische Bild- und Eingabeprüfung erfasst auch die freiwilligen Blätter. Mit [`variationsTour`](../../tools/math/variations-tour.js) bei der Abnahme eine Verwechslung, Hilfe, Durchgang auf einem zweiten Blatt und Rückkehr zum eigenen Entwurf prüfen.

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

### Zusammenhängende Bewegung in Standbildern

Wenn Kamera und Messstelle voneinander abhängen, beide aus **derselben Zeit** berechnen. Im [langen Trichter](../../src/m13b04/main.js) dauert der Weg des Querschnitts 14 Sekunden, der Zoom 16 Sekunden. Beim getrennten Umschalten wäre die Scheibe eine Sekunde außerhalb des gezeigten Profils.

```js
import { stills } from "../../shared/math/core/stills.js"
import { linear } from "../../shared/math/core/motion.js"
const camera = stills(0, 8, 16)

function geometry(m) {
  const frame = camera(m)
  return { zoom: frame.range(0, 16), x: 1 + 10 * frame.range(0, 14, linear) }
}
```

Bei durchgehender Bewegung bleibt die Zeit unverändert. Mit reduzierter Bewegung wählt `stills` das zeitlich nächste Standbild. Genau in der Mitte wechselt es zum späteren Bild. Die Werte dazwischen, etwa im Standbild bei Sekunde 8, sind die tatsächlichen Positionen der Fahrt. Für Sprechtext, Lichtwechsel und Bewegungswünsche bleibt das ursprüngliche `m` zuständig.

### Lernbelege prüfen

Eine noch leere Zeile oder ein unlesbarer Ausdruck fordert zur Eingabe auf. Wenn in derselben Abgabe eine andere Zeile bereits einen fachlichen Hinweis erhält, ist der neue Versuch unterstützt. Das gilt auch nach dem Lesen der Lösung oder beim Wechsel von einer aufgedeckten Begründung zu Beweiskarten. Eine revidierte Selbstprüfung muss neu erfolgen. Jeder Aufgabenschritt führt seine eigene Vorgeschichte. `node tools/math/evidence-tour.js` prüft diese Fälle und die angezeigte Rückmeldung direkt im Player.

### Ein angehaltenes Bild lesen

Der Film hat eine Lupe. Öffnen hält die Zeit an. Beim Schließen bleibt der Film an diesem Bild stehen. Im angehaltenen Bild lässt sich eine Stelle direkt wählen. Im kleinen Übersichtsbild zeigt der Rahmen den Ausschnitt. Touch, Maus oder Pfeiltasten verschieben ihn. Mit Umschalt gehen die Pfeile weiter. Plus und Minus ändern den Maßstab, 0 zeigt das ganze Bild, Pos1 zentriert und Escape schließt die Lupe. Die Geschwindigkeit und das Transkript bleiben erhalten.

Die [Bildlupe](stage/detail.js) zeichnet aus demselben Modell mit höherer Auflösung. Beim Verschieben ist keine neue Zeichnung nötig. `openDetail(shot,{stamp,caption,math,alt,point})` erwartet einen bereits ausgewerteten Bildzustand und optional einen Bildpunkt zwischen 0 und 1 je Achse. Damit das erste vergrößerte Bild gleich die relevante Formel zeigt, darf die Szene mit `readRegion(ctx,x,y,width,height)` einen Lesebereich in lokalen Zeichenkoordinaten angeben. Verschachtelte Verschiebungen, Drehungen und Spiegelungen werden berücksichtigt. Bei mehreren Meldungen hat die letzte deutlich sichtbare Vorrang. Ein ausdrücklich angetippter Punkt geht vor. Ein zu langer Ausdruck beginnt an seinem linken Rand. Bei einem einzelnen Text genügt `label(ctx,text,x,y,{size:29,read:true})`. Wenn Ergebnis und Markierung zusammengehören, beide in `readTogether(ctx,paint)` zeichnen. Die Lupe berücksichtigt Ausrichtung und Schriftgröße nach der Anpassung an `max`. Wenn die Zeile in der Ausgangsvergrößerung knapp abgeschnitten ist, bevorzugt sie eine vollständige Ansicht mit mindestens 16 CSS-Pixeln Schriftgröße. Dies ist eine Gestaltungshilfe für die erste Ansicht. Der Maßstab lässt sich weiterhin frei wählen.

`mathLines`, `arrayMath`, `integralLine` und weitere Bausteine melden ihre Bereiche selbst. Das [Beispiel mit sechzehn Produkten](../../src/m11i03/main.js) setzt einen eigenen Bereich. Mit `node tools/math/detail-tour.js` auf kleinen und großen Geräten das Öffnen, Schriftgrößen, Zoomen, Bewegungen, Drehen und Weitersehen prüfen.

### Formeln im Bild lesen

Öffne im angehaltenen Bild die **Lupe** und dann **Formeln**. Ein Tipp auf einen Teil des Bilds markiert ihn und zeigt ihn separat. Beim Bruch in [9H](../../src/m09h02/main.js) bei 2:53,1 kannst du vom ganzen Ausdruck in den Zähler, von dort in die erste Klammer und wieder zurück wechseln. In [12F](../../src/m12f04/main.js) bei 3:22 haben die beiden Integrale unterschiedliche Grenzen. Die Fassung nennt sie in der Reihenfolge unten, oben, Integrand und Differenzial. Beide Integrale lassen sich einzeln anwählen.

- **Lesen ohne Zeigen**. Die Tasten unter der Formel bieten dieselben Teile an. Bei mehreren Formeln mit den Pfeiltasten wechseln. In einer langen fokussierten Zeile verschieben Links und Rechts den Ausschnitt, Pos1 und Ende springen an den Rand. Zweimal Escape führt über den ursprünglichen Bildausschnitt zurück. Antwort und Filmzeit bleiben erhalten.
- **Eine Quelle**. Die [Geometrie](view/formula-areas.js) stammt vom gesetzten Ausdruck im gerade sichtbaren Bild. Die [Reihenfolge](models/formula-tree.js) folgt der mathematischen Bedeutung. Der [Lesesatz](view/mathml.js) verwendet die nativen Elemente aus [MathML Core](https://www.w3.org/TR/mathml-core/). Beim Binomialkoeffizienten entfällt die Linie zwischen den beiden Zahlen. Er trägt zusätzlich einen deutschen Namen. Schrift und Ausgabe durch Hilfstechnik hängen von der jeweiligen Plattform ab.
- **Teile mit Bedeutung**. Für ein auswählbares Quadrat `pow("x",2)` schreiben. `"x²"` bleibt eine einzige Zeichenfolge für die Auswahl. Die Lesefassung gruppiert einen Schrägstrich in abgetippten Formeln nicht selbst. Einen echten Bruch mit `frac` angeben. Anführungszeichen, ein einzelnes Fragezeichen und deutscher Text bleiben Text. Ein Zahlenpaar bei der Auswahl ohne Reihenfolge mit `binomial` oder `binomialIdentity` setzen.
- **Zeit und Sichtbarkeit**. `morph` meldet die ruhenden Zeilen an beiden Enden eines Übergangs. Eine im Bild abgeschnittene Gruppe und eine Gruppe unter halber Deckkraft fallen aus der Auswahl. Reine Ziffernetiketten, frei gemalte Zeichen, gewöhnliche Achsenbeschriftungen und Schaltflächen bleiben außerhalb des Formelsatzes. Beim Verdecken mit einer anderen Zeichnung schon den Formelsatz an die Sichtbarkeit binden. Eine Antwort erst im freigegebenen Zweig aufbauen.

```js
import { notation, frac, pow, root, parens } from "../../shared/math/view/notation.js"
import { sumSign } from "../../shared/math/view/sum.js"

function paint({ctx, p, model}) {
  const radicand = pow(parens("x + 1"), 4)
  notation(ctx, p, frac(root(radicand, 4), "x − 2"), 380, 105, {height: 165})
  sumSign(ctx, p, "k = 1", "n", pow("k", 2), 380, 280, {
    size: 42, result: model.done ? frac("n(n + 1)(2n + 1)", 6) : "?"
  })
}
```

Der [Summand in 12D](../../src/m12d04/main.js) endet vor dem Gleichheitszeichen. Das Argument `result` gehört zur ganzen Summe. Auch ein Summand wie `"x · P(X = x)"` mit einem eigenen Gleichheitszeichen bleibt so eindeutig. Vorhandene Formen, Grenzen und deren Rückwege nach einer Änderung prüfen.

```sh
npm run math:scenes
npm run math:formulas -- m09h02 12D
npm run math:formulas -- --calm --last
node tools/math/formula-tour.js
node tools/math/formula-tour.js firefox
node tools/math/formula-tour.js webkit
```

Die [Formelprobe](../../tools/math/inspect-formulas.js) verwendet die realen Zeichenfunktionen des Szenenbuchs. Ohne Auswahl prüft sie alle Einträge. `--first`, `--middle` und `--last` setzen die Stichproben an unterschiedliche Stellen im Schnitt. Bei Aufgaben wählt die erste Probe die Frage, die letzte die geöffnete Erklärung. Für jede erreichbare Ansicht vergleicht der Prüfer Ort und Inhalt mit dem Zeichenbaum und erzeugt das zugehörige MathML. Bei Werken muss die Lesefassung auch im gebauten Paket liegen. Die Berichte unter `.look/math/formulas/` sind Produktionsdaten. Der [Rundgang](../../tools/math/formula-tour.js) prüft Filme und Eingaben im Ascent-Fenster, den Vorwissenseinstieg und das Szenenbuch. Die jeweilige Playwright-Engine muss lokal vorhanden sein.

Der [Paketbau](build.js) behält die Lesefassung nur dort bei, wo der Zeichencode tatsächlich Formen für sie melden kann. Dabei zählen auch indirekt verwendete Module. Der gemeinsame Player und das Szenenbuch enthalten alle Formen.

### Schrift auf unterschiedlichen Untergründen

- Für kleine Bezeichnungen auf Holz, Wasser oder einem Körper kann `label` mit `halo` und `haloWidth` eine Kontur in der Hintergrundfarbe der Beschriftung zeichnen. `haloLabel` übernimmt dafür die Papierfarbe der gewählten Szene. Bleibt die Beschriftung über einer wichtigen Kante, ihren Ort ändern.
- `tableWashes` stimmt Grundfläche, Zeile, Spalte und einzelne Zellen für alle sechs Farbwelten aufeinander ab. Die [Zeilenrechnung](view/gauss.js) markiert auch den Rand der aktiven Zeile. `rowPass` trennt beim Tausch erst die beiden Bahnen. Erst dann wechseln die Zeilen mit ihrem jeweiligen Trennstrich den Platz. Für Zahlen auf dunklem Grund `ink`, `mark` oder `other` verwenden. `glow` ist in Dämmerung und Nacht ein Lichtakzent.
- Mit `npm run math:inspect -- --device phone --contrast m11i03` kann man den Zwischenstand gegenlesen. Für interaktive Aufgaben `node tools/math/look.js --deep --contrast m07b07` verwenden. Die [Messhilfe](../../README.md) läuft nur bei der Herstellung.

### Dieselbe Beobachtung im nächsten Bild wiederfinden

Den Gegenstand durch seine unveränderliche Nummer bestimmen. Bei einer Sortierung ändern sich nur Ort und Maßstab. Beim Aufbau einer Tabelle erst eine Beobachtung vom Ausgangsort bis in ihre Zelle verfolgen, danach die Anzahlen ablesen. Ein [Kalenderblatt](../../src/m10g02/main.js) behält Datum und beide Wettermerkmale. In [16 Saatbeeten](../../src/m11h01/main.js) bleibt auch nach dem Gruppieren erkennbar, welche von vier Stellen gekeimt haben.

- Wenn die Reihenfolge innerhalb der Bahn erhalten bleibt, reicht `lanes`. Für eine sortierte Reihe nimmt `rankPaths` die Werte der ursprünglichen Plätze. Für ein beliebiges Raster mit Platzwechseln `gridRoute` benutzen.
- In `from` und `to` stehen die Plätze in derselben Stückreihenfolge. Jeder Platz ist ein Paar ganzer Zahlen ab null in der Reihenfolge Spalte und Zeile. Lücken sind erlaubt. `gridRoute` prüft doppelte Plätze und wählt aus den beiden Achsenfolgen die mit weniger Tauschrunden.
- Während des Tauschs dürfen Breite und Höhe **mit Rand und Markierung** jeweils höchstens die Hälfte des Rasterabstands betragen. Dann haben Nachbarn Raum zum Ausweichen. Außen zusätzlich Platz für die Ausweichbewegung lassen.
- Den Plan einmal außerhalb von `paint` berechnen. Der Fortschritt läuft von 0 bis 1. `at(i,t)` kennt kein voriges Bild.

```js
import { gridRoute } from "../../shared/math/core/grid-route.js";

const from = [[0,0],[1,0],[0,1],[1,1]];
const to = [[1,1],[0,0],[1,0],[0,1]];
const route = gridRoute(from, to);

function position(i, m) {
  const [col, row] = route.at(i, m.range(3, 10));
  return [250 + 175 * col, 120 + 144 * row];
}
```

Für große Zeichen am Anfang und Ende `gridTransit(from,to,{origin,pitch,size,times})` verwenden. Der [Kalender](scenes/sort-days.js) fährt zwischen 2 und 5 Sekunden ins Raster, sortiert bis Sekunde 14 und erreicht bis Sekunde 17 die Zielgröße. `origin` ist die erste Zellmitte, `pitch` enthält beide Abstände. `size` hat dieselbe Einheit wie die dritte Zahl in Start und Ziel. `arrange(m)(i,start,end)` liefert ein Tripel aus x, y und Größe. Den Übergang ins Raster und aus ihm separat prüfen.

**Abstände prüfen**

`boxClearance(start,end)` nimmt zwei Listen aus Rechtecken in derselben Reihenfolge. Ein Rechteck enthält Mittelpunkt x, Mittelpunkt y, Breite, Höhe. Für eine Einzelansicht genügt die erste Liste. Bei gemeinsamem Fortschritt aller Mittelpunkte und Maße werden auch Kollisionen *zwischen* Einzelbildern erkannt. Die vier gerichteten Abstände der Kanten sind linear im Fortschritt. Ihr Maximum kann sein Minimum an einem Ende oder einem Schnittpunkt haben. `gap < 0` bedeutet Überlappung, null Berührung und ein positiver Wert Trennung. `pair` nennt die betroffenen Stücke, `at` den Anteil des Wegs. Bei Kurven, Drehungen oder versetzten Starts einzelne Bereiche gesondert untersuchen. Für einen Rahmen um ein Blatt `followPiece` verwenden, beim Anklicken desselben Rahmens `pickBox`.

Mit `npm run math:studio` die [Werkstatt](../../tools/math/atelier.js) bauen und in `components.html` nach `gridRoute` suchen. Im Beispiel ein Blatt oder Beet wählen, anhalten, umkehren und den kleinsten Abstand überprüfen. Ein eigenes Raster lässt sich durch paarweise Platzwechsel aufbauen. Der kopierbare Quelltext enthält die Anordnung für `gridRoute`. Die Tests prüfen unter anderem alle 720 Anordnungen von sechs Stücken auf drei mal zwei Plätzen.

### Zeichen im richtigen Augenblick zeigen

- `aperture(ctx,[x,y,w,h],draw)` begrenzt die Zeichnung auf ein Fenster ab der linken oberen Ecke. `draw` erhält die Funktion `fits(cx,cy,width,height,angle)`. Sie prüft das ganze Textrechteck um seinen Mittelpunkt, bei Bedarf gedreht im Bogenmaß. Fenster und Prüfung müssen dasselbe lokale Koordinatensystem benutzen. Im [Zinsbuch](../../src/m08a04/main.js) darf schon eine Ecke des Zettels erscheinen. Die Zahl kommt hinzu, sobald alle Ziffern Platz haben.
- Bei einer Kürzung `strike(ctx,text,x,y,style,{progress,w,h})` benutzen. Erst die Streichlinie ziehen und darüber noch einmal den Term mit schmaler Kontur setzen. So bleibt [bei den Potenzen](../../src/m08e04/main.js) erkennbar, was gekürzt wurde.
- Bei einem Wertepaar mit `pairGuides` die x-Stelle suchen und von dort zur y-Höhe gehen. Den Punkt erst am Ziel setzen. Im [Streudiagramm](../../src/m10i03/main.js) führt `reverse:true` wieder vom Punkt zur Beobachtung in der Tabelle.
- `graphNames` platziert Buchstaben neben beweglichen Punkten. Mit `references` weitere Linienzüge in mathematischen Koordinaten angeben. `pointNames` verarbeitet Bildkoordinaten, Geradenstücke und gesperrte Rechtecke. Falls kein freier Platz bleibt, ist beim gewählten Vorschlag `clear` falsch. Dann Ausschnitt, Abstände oder Kandidaten ändern. Eine schlecht platzierte Beschriftung kann eine relevante Kante verdecken, auch wenn sie selbst lesbar ist.
- Bei Achsen durch bewegliche Objekte lässt `complexPlane` mit `numbers:"outer"` die Teilstriche am Ursprungssystem und setzt die Zahlen an den Rand des Gitters. Das hilft bei [Koordinaten in einer neuen Basis](../../src/m13i03/main.js).
- In `coordinates` bekannte Punkte als `landmarks: [{at:[0,0],name:"O",tone:"ink"}]` und feste Kanten als `paths: [[[0,0],[2,4]]]` in mathematischen Koordinaten angeben. `paths` hält diese Strecken für die Beschriftung frei. Die Strecken selbst zeichnet die Aufgabe. Schon vorhandene Schrift in `avoid` als Rechtecke in Bildkoordinaten reservieren. `coordinateNames` bevorzugt die angegebenen Abstände, wenn sie zu den Eingaben passen. Liegen Urbild und Bild auf demselben Punkt, bleiben am Ort beide Farben und beide Namen erkennbar. Das ist bei einer [negativen Streckung](../../src/m08h02/main.js) für die Diagnose wichtig. Auch absichtlich falsche Antworten, leere Felder und die Ecken des Gitters prüfen. Eine Hilfslinie zu einem weiter entfernten Namen zählt nicht als Konstruktionslinie.

### Punkte in kleinen Schritten setzen

In einem [Raster mit Viertellitern](../../src/m10f03/main.js) liegen auf dem Telefon zwischen zwei passenden Stellen oft nur wenige Bildpunkte. Bei `coordinates` zuerst den Namen wählen. Ein Tipp setzt diesen Punkt direkt. Die Lupe daneben öffnet das gleiche Raster mit einem Fadenkreuz. Dort kann man tippen und in der gewählten Schrittweite nachbessern. Die Pfeiltasten bewegen das Fadenkreuz, Umschalt und Pfeiltasten verschieben den Ausschnitt. Die Zahl im Entwurf ändert sich erst beim Einstellen. Eine zuvor geschriebene Zahl zwischen den Rasterstellen bleibt beim Öffnen unverändert.

- `pointGrid(grid,step)` hält die Rasterindizes ganzzahlig, auch bei Zehnteln und Vierteln. Als Schrittweite sind positive Dezimalzahlen mit höchstens acht Nachkommastellen zulässig. Ganzzahlige Vielfache der Schrittweite im sichtbaren Fenster sind erreichbar. Die Lage zu den Rändern und der Maßstab stammen aus derselben `plane` wie die Zeichnung. Die freie Eingabe kann weiterhin jeden zulässigen Bruch enthalten.
- Nur **Setzen** oder die Eingabetaste nach dem Einstellen überträgt den Entwurf. Ein Abbruch, Schieben des Bildes oder eine gleichwertige Eingabe wie `3/2` gegenüber `1,5` verändert den Lösungsnachweis nicht. Beim Zeichnen von Hilfsgeraden die übergebenen Positionen oder `model.values` lesen, damit sie auch im Entwurf stimmen.
- `node tools/math/point-tour.js 390` prüft Berührung und Tastatur im echten Werk. Bei `1280` kommt die Maus zum Einsatz. `320 568` prüft zusätzlich enge Hoch- und Querformate. Auch beim Abbrechen und beim Ändern einer zuvor geprüften Eingabe den Nachweis kontrollieren.

### Eine Zeichnung, eine Antwort, mehrere Ansichten

Ein Schritt mit `paint` bekommt eine statische Zeichnung mit Lupe. Ein kurzer Lösungsfilm verwendet `widget: reveal({paint,paper,alt,explain,duration})`. Für eine getrennte Eingabe oder Beweiskette kann `illustrated(step,spec)` beides verbinden. In diesem Fall ergibt eine Angabe von `duration` eine Erklärung, ohne diese Angabe bleibt die Zeichnung statisch.

- [`workedPicture(instrument,spec)`](tasks/worked-picture.js) hält die eigene Konstruktion sichtbar. Der Lösungsfilm erscheint direkt am Ergebnis, auch auf einem schmalen Bildschirm. Ein neuer Versuch schließt den Film. `spec` verwendet dieselben Felder wie `reveal`. [Die Falte zwischen den Linden](../../src/m06h13/main.js) verbindet so die Zirkelöffnung mit einer zweiten, abspielbaren Zeichnung. Nur der fertige Versuch öffnet die Erklärung.
- `solutionClip` entscheidet, welche Seite der Erklärung sichtbar ist. Standardmäßig schaltet eine Hilfe oder eine gelöste Aufgabe die Bewegung frei. Wenn der Film selbst die Lösung verrät, `requireAnswer:true` setzen. Dann bleibt sie auch nach einem Hinweis bis zum Abschluss gesperrt. `model.show` schützt den Inhalt einschließlich des ersten Bilds. `model.done` kennzeichnet einen abgeschlossenen Schritt.
- `alt` und `explain` können eine Funktion des aktuellen Antwortstands sein. Im Beispiel [Der vierte Stapel](../../src/m07f08/main.js) steht die eingegebene Startzahl auch in der Bildbeschreibung. Das gesperrte Bild nennt keinen Rest. Vergrößern, Anhalten und Zurückspulen ändern die Antwort und ihre Bewertung nicht. Bei reduzierter Bewegung ist das freigeschaltete Schlussbild direkt zu sehen.
- Die Szene `stepSums(n)` zerlegt aufeinanderfolgende Zahlen in einen gemeinsamen Holzstein und positive Einheiten. Das funktioniert auch bei negativem Startwert. `staircase(n).divide(k)` berechnet Summe, ganzzahligen Quotienten und nichtnegativen Rest. Beim Umlegen steht die Zeit in `at(t)` für die Anzahl der versetzten Kiesel. Höchstens einer ist unterwegs. Bei vier Fächern bleiben zwei Kiesel über dem Rahmen, bei fünf steht die ganze Mitte in allen fünf Fächern.
- Bei einer kurzen Zeichnung unter einem Beweis die tatsächliche `height` angeben. Die Lupe und das Prüfwerkzeug verwenden das Seitenverhältnis der Zeichnung.

```sh
npm run math:drawings -- --layers --width 348 --frames 17 7F
npm run math:drawings -- --layers --width 280 --calm 13I
npm run math:drawings -- --png --step 1 --at 0.4,1.42,3.2 m07k05
node tools/math/illustration-tour.js
```

Das [Prüfwerkzeug](../../tools/math/inspect-drawings.js) zeichnet die Schritte im Browser mit den tatsächlichen Schriftarten. Es legt die Proben in `.look/math/drawings` ab. `--frames 17` teilt die Dauer in 17 Abschnitte einschließlich Anfangs- und Endbild. `--at` wählt Sekunden, `--step` zählt ab eins. Mit `--png` jeweils ein Werk prüfen. Eine statische Zeichnung und ein gesperrter Zustand brauchen nur ein Bild. `--layers` prüft zusätzlich, ob eine spätere Farbschicht Buchstaben zudeckt.

Die drei Ansichten zeigen Anfang, Hilfe und Abschluss. Für einen Abschluss setzt das Werkzeug nur hinterlegte Musterwerte ein. Abhängige Eingaben, bewegliche Instrumente, das tatsächliche Einblenden der Hilfe und die richtige oder falsche Antwort bleiben Aufgaben des jeweiligen Browserdurchlaufs. Auch eine unauffällige Messung erfordert eine Sichtprüfung der Bedeutung im Bild.

Für ein Rechenfeld neben einer Erklärung `calculation(reveal({...}))` verwenden. `withAccessory` lässt einen eingebetteten Clip auch im Szenenbuch und in der Bildprüfung zugänglich. Ein Rechenfeld und eine Verteilungstabelle berechnen nur, was Lernende selbst eingeben.

### Beschriftungen und Lesedauer messen

```sh
npm run math:frames -- --calm --from 62 --to 78 m13b04
npm run math:frames -- --rate 20 drawing primer
npm run math:inspect -- m08d01 m12e04
npm run math:inspect -- --device wide --calm 7F
npm run math:inspect -- --device phone --at 14.1,17.9 m08d01
```

Der [Prüfer](../../tools/math/inspect-film.js) liest im echten Ascent-Fenster die Zeichenpositionen der Hauptleinwand, die Filmtexte und die Lage der Bedienelemente. Ohne Zeitangaben nimmt er zwei Stichproben je Einstellung, bei reduzierter Bewegung eine. Zulässig sind Film-IDs, Themen und Klassen. Geräte sind `desktop`, `phone`, `narrow`, `wide`, `mini` und `pad`. Die JSON-Berichte unter `.look/math/sight/` enthalten auch kleine Schriften in CSS-Pixeln. Sie gehören nicht zum Werk.

- Ab 18 Zeichen pro Sekunde im Text oder 20 einschließlich der Formel wird die Einstellung zum Gegenlesen markiert. Das sind interne Suchhilfen. Eine schon bekannte Formel, ein neuer Fachbegriff und eine stumme Bildfolge verlangen verschiedene Lesezeiten.
- Mögliches Überdecken oder Abschneiden am Rand anhand eines Bildes prüfen. Später gezeichnete Ebenen, gedrehte Beschriftungen, Schrift in vorbereiteten Texturen und bewegte Übergänge erfordern einen eigenen Blick. Dafür etwa `node tools/math/look.js --at=17.9 m08d01` verwenden. Bei Überbreite, Skriptfehlern oder Ausgaben wie `NaN` meldet das Werkzeug einen Fehler.
- Ein [gezielter Versuch](../../tools/math/film-probe.js) kann mit `inspectFilm(frame,{at:[14,17.9]})` die tatsächlich gezeichneten Werte am Anfang und Ende einer Gleichung prüfen. Der Aufruf hält den Film an und lässt ihn bei der letzten geprüften Zeit stehen. Er verändert die Ausgabe des Werks nicht.

### Im Ascent-Fenster prüfen

`npm run mathematics` startet lokal den nach Jahrgang und Thema geordneten Player. Ein einzelnes Werk prüft `node tools/math/look.js m07e03`. Mit `--cover` schreibt die Desktopansicht nach dem Laden der lokalen Schriften ein neues Vorschaubild. Für viele Werke auf einmal spielt `node tools/math/look.js --compact --deep --contrast m06b04 m06b06` die vollständigen Touren auf beiden Bildschirmgrößen mit beiden Hostsprachen und Bewegungsmodi. Die Einzelbilder erfolgreicher Schritte werden nur für die deutschen Ansichten mit normaler Bewegung auf Handy und Desktop gespeichert. Fehlerbilder und Messdaten bleiben in allen acht Kombinationen erhalten. `node tools/math/playlist-tour.js 7E` prüft die Folge bis zum Ende, die Rückkehr, das Begleitblatt und das Verhalten beim Drucken. `node tools/math/year-tour.js 7` öffnet die zwölf Listen und jedes Werk im Jahreslauf, wechselt an allen Themengrenzen automatisch und prüft Jahresbeweis, Rückwege und gegebenenfalls den Anschluss an das nächste Jahr. Die Testdateien liegen unter `.look/`. Die deutsche Fassung bleibt auch bei englischer Hostsprache deutsch.

Vor der Produktion die [Bildsprache und mathematischen Verträge](../../vision/mathematik/Bibliothek.md) und die [Abnahmeregeln](../../AGENTS.md) lesen.
