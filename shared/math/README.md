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

Vor der Produktion die [Bildsprache und mathematischen Verträge](../../vision/mathematik/Bibliothek.md) und die [Abnahmeregeln](../../AGENTS.md) lesen.
