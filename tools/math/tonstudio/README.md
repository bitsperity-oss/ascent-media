# Zuhören in Klasse 6

**Erstes Hören.** In 6A01 die helle Bohne finden, „Anhören“ wählen und die Bohnen mit „Fünfer“ umordnen. In 6D11 bei den ersten drei Anschlägen die ganze und die halbe Saite vergleichen. In 6L01 auf den Moment achten, in dem das Wasser vom großen Quadrat ins Glas wandert. Die Schülerin kann jederzeit anhalten, die Stimme abschalten oder nur mit dem Bild weiterarbeiten.

Die [Jahresdatei](../../../vision/mathematik/Arbeitsstand-6.md) enthält alle Aufnahmen. In Filmen schaltet „Stimme“ die Erzählerin ein und aus. „Mitlesen“ zeigt die Bildtexte und daneben den Wortlaut, wo er abweicht. Die Einträge springen direkt zum Bild. In Aufgaben liest „Anhören“ die erste Frage vor. Die Eingaben bleiben privat. Der Lautsprecher schaltet den gesamten Ton stumm.

## Umfang

| Teil | Abdeckung | Umfang |
|---|---:|---|
| Filme | 65 von 67 | 754 Einsätze auf der Bildzeitachse |
| Interaktive Werke | 94 von 97 | Je eine Einstiegsfrage auf Wunsch |
| Klang | Alle 164 Werke | 37 kurze Aufnahmen und Varianten, gemeinsam mit Lernkarten, Vorwissen und Werkstatt |

In 42 Filmen begleitet die Stimme jedes Kapitel. 22 weitere Filme haben längere Abschnitte ohne Stimme. In **6C04 bei 1:48** bleibt ein einzelner Bildtext ohne gesprochene Fassung. Der nächste Einsatz kommt bei 1:58. Die fünf Werke ganz ohne Stimme behalten die Bildtexte, die Geräusche und gegebenenfalls die Rückmeldungen.

Die deutsche Frauenstimme und das Rohmaterial für die Geräusche entstanden mit OpenAI Sound. Einige Sprachaufnahmen hat Sound blockiert. Die Tabelle zeigt, welche Abschnitte in dieser Ausgabe tatsächlich zu hören sind. Sie dient auch der Abnahme bei künftigen Änderungen. Der Film nennt längere Unterbrechungen bereits auf dem Startbild.

| Werk | Titel | Gesprochene Abschnitte |
|---|---|---|
| 6A05 | Die lange Seite des Feldes | Erzählung bis 1:11 |
| 6B05 | Ein Schnitt, der nichts wegnimmt | ohne Stimme |
| 6E03 | Die Restspur von zwei Dritteln | Erzählung ab 1:07 |
| 6E13 | Zwei Kerben am alten Pegel | Erzählung bis 0:48 |
| 6F04 | Die Temperatur von gestern | Erzählung ab 1:08 |
| 6F13 | Wie dick ist ein Blatt? | Erzählung bis 2:03 |
| 6G04 | Vier Hände voll Saat | Erzählung bis 0:57 |
| 6G13 | Wie weit weg ist das Gewitter? | ohne Stimme |
| 6G14 | Sechs neue Plätze im Schatten? | Erzählung ab 0:52 |
| 6H02 | Wo die Schere misst | Erzählung ab 1:01 |
| 6H07 | Das Quadrat im Haus der Vierecke | Erzählung ab 1:14 |
| 6H09 | Wenn aus rechts links wird | Erzählung bis 1:02 |
| 6I04 | Das schräge Beet wird gerade | Erzählung ab 1:01 |
| 6I05 | Ein zweites Dreieck passt dazu | Erzählung ab 1:07 |
| 6I14 | Zwei Karten für die Schilfbucht | Erzählung ab 2:17 |
| 6I07 | Ein Rad rollt genau einmal | Erzählung ab 1:00 |
| 6I08 | Die Scheibe aus lauter Keilen | Erzählung ab 1:10 |
| 6J02 | Ein Schatten, zwei Häuser | Erzählung bis 1:26 |
| 6J04 | Was nach hinten läuft | Erzählung bis 1:21 |
| 6J07 | Wie viel Papier für die Schachtel? | Erzählung ab 0:40 |
| 6J09 | Ein Würfel voll Wasser | Erzählung ab 0:34 |
| 6K01 | Wo die meisten Blüten stehen | ohne Stimme |
| 6K03 | Jeder Strich gehört zu einer Blüte | ohne Stimme |
| 6K04 | Mehr Keime und doch seltener | Erzählung bis 0:43 und ab 1:33 |
| 6K05 | Ein Balken, ein Kreis und dieselben Daten | ohne Stimme |
| 6L03 | Hundert Plättchen werden ein Liter | Erzählung von 0:40 bis 1:49 |
| 6L10 | Ein Schritt über das Glas hinaus | Erzählung ab 0:40 |

## Klang und Bild abstimmen

- Die [Regie](../../../vision/mathematik/einstiege/06.js) enthält pro Geräusch Bildzeit in Sekunden, Klang, Panorama am Anfang und Ende, Pegel und optional die Abspielrate. Ein Stift folgt dem Strich. Ein Stein klingt, wenn er aufsetzt. Bei einer Rechnung bleibt Platz zum Denken.
- Die [Mischung](../../../shared/math/audio/six/mix.js) senkt die Geräusche während der Sprache sanft ab. Für wiederkehrende Bewegungen gibt es verschiedene Anschläge. Ein erneuter Versuch bekommt ein leises Geräusch auf Filz. Ein Teilerfolg hat drei Varianten. Der Abschluss klingt länger aus. Selbsteinschätzung und Hilfe bleiben hörbar unterscheidbar.
- In [6D11](../../../src/m06d11/notes.js) bestimmt die schwingende Länge der Saite die Tonhöhe. Der Anschlag bleibt beim Wechsel der Filmgeschwindigkeit gleich hoch. In 6G13 hört man zwischen dem Blitz und dem Donner neun bzw. sechs Sekunden lang bei einfachem Tempo kein anderes Geräusch. Diese beiden Versuche brauchen eine präzise Zeitachse. Bei verspäteter Wiedergabe entfallen verpasste Anschläge.
- Eine Zeile in `src/m06…/stimme.json` enthält Bildzeit, Beginn, Ende und Wortlaut. Die mittleren Werte beziehen sich auf die fertige Aufnahme. Im Film ist die Mono-Datei `stimme.ogg` genau so lang wie der Film. Die Sprache folgt Pause, Sprung und Geschwindigkeitswechsel. Für ein interaktives Werk genügt eine kurze Datei.
- Jedes Werk ist einzeln transportierbar. Alle Fassungen von `tal.ogg` sind bytegleich und belegen in Git ein gemeinsames Objekt. In der Jahresdatei liegt die Aufnahme genau einmal. Jeder Klang hat darin einen eigenen Opus-Datenstrom. Bei „Fünfer“ dekodiert der Player das Klappern, das Papier und das Antippen. Wind und Donner bleiben komprimiert. Beim Öffnen eines Werks wird nur dessen Sprachspur entpackt. Die Messung im Auslieferungstest vergleicht die entpackten Bytes mit den Quellen.

## Prüfen

Die fertigen Tondateien liegen im Repository. Für den normalen Build genügen die [Werkzeuge des Projekts](../../../AGENTS.md). Alle Aufrufe laufen im Wurzelverzeichnis. Für die Browserproben muss die jeweilige Playwright-Engine installiert sein.

```sh
npm run ci
npm run math:paket
npm run math:karten
npm run math:werkstatt
node tools/math/jahr/delivery.js
node tools/math/tonstudio/tour.js chromium 320 390 1280 --offline --widths
node tools/math/tonstudio/experiments.js chromium --offline
node tools/math/tonstudio/catalogue.js
node tools/math/tonstudio/catalogue.js --offline --desktop a b c d
node tools/math/tonstudio/catalogue.js --offline --desktop e f g h
node tools/math/tonstudio/catalogue.js --offline --desktop i j k l
node tools/math/tonstudio/listen.js --films --measure
node tools/math/tonstudio/listen.js a01 a16 d11 l01 l08
```

`catalogue.js` öffnet die Werke im Ascent-Fenster und prüft Tasten, Text, Zeitangaben und Sprachstart. Ohne Buchstaben umfasst die Probe das ganze Schuljahr. `listen.js` spielt die Mischung in Chromium mit einfachem Tempo und 48 kHz aus. `--measure` misst die höchsten Samplewerte. Für WAV-Dateien braucht das Werkzeug zusätzlich FFmpeg. Hörfassungen landen in `.look/math/tonstudio-6/render/`. Die Beispiele 6A01 und 6L08 führen auch eine mögliche Interaktion und die Antwortklänge vor.

**Nur für den Schnitt** brauchen `stimme.py` und `tal.py` die lokalen Rohaufnahmen sowie Python mit NumPy, SciPy und FFmpeg. `stimme.py` trennt die Sätze an Atempausen, gleicht den Pegel an und legt jeden Satz auf sein Bild. `tal.py` verbindet sieben Aufnahmen von Material, Naturgeräuschen und einer Saite, setzt kurze Raumantworten und erzeugt die Bytebereiche und Spielzeiten in `gestures.js`. Die Originale, Schnittlisten und Zugangsdaten bleiben außerhalb von Git. Vor jeder Freigabe mit Stimme, ohne Stimme und über einen einzelnen Lautsprecher hören.
