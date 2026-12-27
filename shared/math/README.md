# Gemeinsame Mathematikbühne

Nach `npm ci` erzeugt `npm run math:studio` die lokale Galerie `.look/math/gallery.html` und die interaktive Kieselbank `.look/math/studio.html`. Beides läuft direkt im Browser. Der Regler der Galerie setzt alle Szenen an eine bestimmte Zeit. Zum Prüfen `npm run test:math` und mit installiertem Chromium `npm run math:tour` aufrufen.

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
| Eine Vermutung durch Spielen entwickeln | [Wasserteiler](../../src/m07d01/main.js), [Insel im Glas](../../src/m07e01/main.js) | `live` verbindet diskrete Schalter mit der Simulationszeit. `observe` nimmt auch dieselben Instrumente wie ein späteres Arbeitsblatt an. `instrument` trennt Ziel und bewegte Anzeige. |
| Einen Vorgang in Ruhe ansehen | [Wasserportionen](../../src/m07d02/main.js), [Grundwert](../../src/m07e04/main.js) | `sequence` schneidet Kapitel aus derselben Zeitleiste. `shot.t` bezeichnet Filmzeit, `m.t` Kapitelzeit, `beat.t` Zeit seit Beginn der Zeile. Alle drei lassen sich direkt anspringen. |
| Etwas konstruieren | [Steg](../../src/m07d04/main.js) | `handles` nimmt die Griffposition in Bildkoordinaten entgegen und schreibt über dieselben Felder wie Tastatur und Regler. Prüfe für die Abgabe die Modellwerte. |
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

### Bildfolgen gestalten

Eine Szene darf eine eigene Kamera, Lichtstimmung und Zeit erhalten. Das mathematische Modell bleibt wiederverwendbar. Im [Gewächshaus](../../src/m07l01/main.js) gehören die Wolken, die Dachhaut und das Gewächs zu einer einmal gezeichneten Schicht. Regen, Rohr und Füllstand folgen der Zeit. Auf der [Fensterbank](../../src/m07l07/main.js) erscheinen dieselben Beziehungen als stille Nahaufnahme. Für den Rückgriff in späteren Jahren zeichnen `staff` und `glass` die Kerbe und die Innenform erneut aus den tatsächlichen Maßen.

1. Skizziere für jeden Schnitt zuerst den Gegenstand, die unveränderte Größe und die Veränderung. Der Text benennt den Zusammenhang, das Bild macht ihn nachprüfbar.
2. Benutze `layer` für unbewegliche Strukturen und eine feste Zufallsfolge für Maserung, Blätter oder Stichproben. Eine neue Bildwiederholung darf weder die Aufgabe ändern noch eine neue Stichprobe ziehen.
3. Lege jeden Übergang mit `track`, `range` oder `stagger` fest. Eine zeitversetzte Bewegung braucht auch bei einem Sprung im Transkript ein eindeutiges Bild. Bei reduzierter Bewegung die wesentlichen Zustände und Beschriftungen erhalten.
4. Bei einer offenen Erkundung darf die Ansicht auf jeden Versuch reagieren. Bei einer Vorhersage trenne Eingabe und Auflösung. Zahlenwert und Begründung dürfen unterschiedliche Rückmeldungen brauchen. Eine Selbstkontrolle bleibt erkennbar.

### Eine Darstellung mit einer anderen verbinden

Aus derselben Größe lassen sich mehrere Ansichten gewinnen. Im [Film über Raten](../../src/m07d03/main.js) geht eine konstante Rate über die Funktion `supply` in den Wasserstand ein. Eine Uhr, eine Tabelle und eine Gerade zeigen daraufhin Zeit, Menge und deren Verhältnis. Die beiden Achsen können verschiedene Einheiten verwenden. Das [Beet](../../src/m07e02/main.js) dagegen behält seine festen Zellen, während `frame` den Grundwert wechselt. Dieselbe Auswahl liefert zwei Anteile.

Mathematisch wesentliche Größen haben eigene Tests. Beispiele sind alle 64 Wehrstellungen, die Grenze des Durchflusses, der Bezugswert null und die Unterscheidung zwischen jährlicher Rundung und reiner Anzeige in Cent. `core/transitions.js` interpoliert nur Bewegungen. Eine neue Einstellung beginnt am gerade sichtbaren Bild. Die Gegenrechnung verwendet das exakte Ziel.

### Im Ascent-Fenster prüfen

`npm run mathematics` startet lokal den nach Jahrgang und Thema geordneten Player. Ein einzelnes Werk prüft `node tools/math/look.js m07e03`. Mit `--cover` schreibt die Desktopansicht nach dem Laden der lokalen Schriften ein neues Vorschaubild. `node tools/math/playlist-tour.js 7E` prüft die Folge bis zum Ende, die Rückkehr, das Begleitblatt und das Verhalten beim Drucken. `node tools/math/year-tour.js 7` öffnet die zwölf Listen und jedes Werk im Jahreslauf, wechselt an allen Themengrenzen automatisch und prüft Jahresbeweis, Rückwege und gegebenenfalls den Anschluss an das nächste Jahr. Die Testdateien liegen unter `.look/`. Die deutsche Fassung bleibt auch bei englischer Hostsprache deutsch.

Vor der Produktion die [Bildsprache und mathematischen Verträge](../../vision/mathematik/Bibliothek.md) und die [Abnahmeregeln](../../AGENTS.md) lesen.
