# Klasse 6 · Arbeitsstand vom 29. Dezember 2026

**164 Werke in zwölf Themen** von 6A bis 6L. 13 Staunfilme und 54 Erklärfilme wechseln sich mit 97 interaktiven Werken ab. Dazu kommt bei Bedarf die Brücke V1 vor dem Einstieg. Die [Playlist](jahre/06.json) bestimmt die Reihenfolge. Werkcodes bleiben auch bei Ergänzungen stabil. Die Einordnung beginnt immer mit Science → Mathematics.

## Mit der Schülerin anfangen

1. [Die erste Lernprobe](Erprobung-6.md) lesen. Für die Schülerin genügt `Klasse-6.html`, ein Blatt, ein Stift und eine Handvoll Bohnen oder Steine. Die Schaltfläche „Mit den Bohnen beginnen“ führt zu `#lernprobe/6A`. Wenn gerade eine Frage aus der Schule wichtiger ist, über `#suche` einen Begriff wählen.
2. Für den ersten Versuch eine Frage vor dem Film stellen. Danach die Schülerin am Material zeigen lassen, was sich beim Umordnen ändert. Eine einzelne Beobachtung reicht. Im [Beobachtungsblatt](Erprobung-6.md#kleine-beobachtungsnotiz) eine Bedienhürde getrennt von einer mathematischen Schwierigkeit festhalten.
3. Das nächste Kürzel auf Papier notieren. Antworten bleiben nur bis zum Schließen oder Neuladen im Tab. Die einzelnen Ascent-Werke starten beim Öffnen neu. Für eine spätere Probe eine andere Aufgabe wählen. Ergebnisse aus einer Erprobung mit Kindern liegen noch nicht vor.

## Was zur Verfügung steht

| Einstieg | Inhalt |
|---|---|
| `#6A` bis `#6L` | Zu jedem Thema eine Einstiegsfrage. Insgesamt 19 kurze Fragen zum Vorwissen. |
| `#wochen/6` | Alle Werke in 36 Wochen, jeweils mit eigenem Versuch und Schlussfrage. |
| `#lernprobe` und `#lernprobe/karten` | Zwölf kurze Wege mit Material am Tisch und zwölf weitere Aufgaben für später. |
| `#werkstatt` in der Jahresdatei | 60 Aufgaben in vier Themen. Fünf gemischte Runden verwenden dieselben Aufgaben in anderer Reihenfolge. |
| `#suche` | 140 Begriffe mit Beispiel, eigener Frage und Vergleich. Die Verweise erreichen alle 164 Werke. |
| `#beweis/6L` und `#tal/6` | Ein Millimeter Regen auf einem Quadratmeter, danach der Blick über acht Schuljahre. |
| `#ausblick/6` | Vier [freiwillige Runden](Klasse-6.md#vier-ausblicke-nach-einer-pause). Die zwölf kurzen Vorfragen gehören auch zur Siebten. Jede Runde hat zusätzlich eine eigene Schlussaufgabe. |

Die [Lehrplanbegründung](Klasse-6.md) und die [Arbeitsmappe](../Mathematik.xlsx) enthalten den Abgleich. Im Wochenplan gehören die Papiersorten **6F14** in Woche 17, die Zeitungsmeldung **6G14–15** in Woche 21 und die Schilfbucht **6I14–15** in Woche 26. Bei allen drei Themen gibt es Zeichen- oder Messaufgaben im Feldheft. In Woche 35 greift **6L12** die beiden Ernten vom Jahresanfang wieder auf. Die Schülerin stellt die Trennwand eines Regenkastens ein und prüft, welche Information ihr der Messbecher allein geben kann. Danach folgt der Schlussfilm **6L10**.

## Hören und Mitlesen

Alle 164 Werke von Klasse 6 verwenden denselben Vorrat aus 37 Klängen. 65 Filme haben deutsche Erzählpassagen, davon 22 mit längeren Abschnitten ohne Stimme. In 94 interaktiven Werken lässt sich die Einstiegsfrage anhören. Die [Aufnahmeliste](../../tools/math/tonstudio/README.md#umfang) nennt die fünf Werke ohne Sprache und die genauen Einsatzzeiten bei Teilvertonungen. Die Brücke V1 hat ihren bisherigen Ton behalten.

## Dateien erzeugen

Im Medien-Repository nach `npm ci` mit installiertem Playwright-Chromium ausführen. Die Ausgaben liegen unter `.look/math/Klasse6/` und bleiben außerhalb von Git.

| Befehl | Ausgabe |
|---|---|
| `npm run math:paket` | Erzeugt beide folgenden Ausgaben neu und packt `Mathematik-6.zip` zum Weitergeben. Dafür wird zusätzlich Python 3 mit seiner Standardbibliothek gebraucht. Die Lösungswege bleiben separat. |
| `npm run math:jahr` | `Klasse-6.html` mit V1, allen zwölf Themen, Wochen, Wortschatz, Ausblicken, Werkstatt und den Druckseiten für Lernende. Im lokalen Player unter `#6A` auch als Download. |
| `npm run math:heft` | Erste Runde, Werkheft mit 77 Aufgaben, zwölf Karten, Feldheft mit 13 Untersuchungen und getrennte Lösungswege für die Begleitung. |
| `npm run math:karten` und `npm run math:werkstatt` | Zwei kleine Einzeldateien für die Karten und die Werkstatt. |

Die [Bibliothek](../../shared/math/README.md) beschreibt die Prüfungen für Download, Wiedergabe, Druck, Wortschatz und Ausblicke. Der vollständige Bau und die strengen Paketprüfungen stehen in [AGENTS.md](../../AGENTS.md).

## Beim Fortsetzen

Zuerst `git fetch origin main` ausführen und die neuesten Commit-Nachrichten lesen. Die andere Sitzung betreut Überarbeitung und Veröffentlichung in Ascent. Den Stand im Katalog getrennt vom Stand auf GitHub prüfen. Bei neuen Werken die Stelle in der Playlist und die betroffene Woche im Commit nennen.

Den größten Erkenntnisgewinn bringt jetzt eine erste kurze Erprobung. Besonders hilfreich sind das benutzte Werk, die Stelle, an der die eigene Erklärung stockte, und die Frage, ob derselbe Gedanke später mit anderem Material gelang. Persönliche Angaben, Antworten und Aufnahmen des Kindes bleiben außerhalb des Repositorys.
