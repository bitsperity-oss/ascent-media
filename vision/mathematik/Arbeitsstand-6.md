# Klasse 6 · Arbeitsstand vom 28. Dezember 2026

**158 Werke in 12 Themen**, von 6A bis 6L. Der Jahresplan enthält 36 Wochen. Die Reihenfolge steht in [jahre/06.json](jahre/06.json). Die Kennungen bleiben auch bei Ergänzungen stabil. Die Einordnung beginnt immer mit Science → Mathematics.

## Wo man einsteigen kann

- Für den ersten Versuch mit einem Kind die [Erprobung](Erprobung-6.md) und die zweiseitige „Erste Runde“ nehmen. Der lokale Player öffnet über `#lernprobe/6A` die drei Stationen mit den Bohnen. Aufschreiben, was das Kind vor dem Film erwartet und was es danach am Material selbst erklären kann.
- `npm run math:heft`, `npm run math:karten` und `npm run math:werkstatt` erzeugen die Begleitmaterialien in `.look/math/Klasse6/`. Die zwölf Lernkarten und die Werkstatt mit 60 Aufgaben lassen sich als einzelne HTML-Dateien ohne Netz öffnen. Die großen lokalen Ausgaben bleiben außerhalb von Git.
- Der [Lehrplan](Klasse-6.md) begründet die Reihenfolge. Die [Erprobung](Erprobung-6.md) enthält auch Papieraufgaben zu den letzten Ergänzungen.

## Zuletzt fertig

- **6B12** prüft am Brunnenmosaik, ob wirklich ein Viertel der Fläche bedeckt ist.
- **6E13 und 6E14** führen vom Pegel zur Vorhersage endlicher Dezimaldarstellungen und zur eigenen Messlatte. Beide gehören zu Woche 12.
- **6E15** folgt auf den Film über die Neunen. Mit neun Laternen lässt sich der Bruch aus der Periode zurückgewinnen. Die Bestellung reagiert auf beide möglichen eigenen Entwürfe.
- **6F13** steht zwischen 6F08 und 6F09. Hundert Blätter, zweihundert Seiten und vier Zehnerschritte vom Meter bis zur Blattdicke. Das Modell trennt die exakte Rechnung von der gerundeten Messung.

## Nächster sinnvoller Schritt

1. **6F14 als Entwurf prüfen.** Zwei Papiersorten mit 0,08 und 0,1 mm pro Blatt. Die Anzeige rundet auf ganze Millimeter. Bei zehn Blättern zeigen beide Stapel 1 mm, bei zwanzig beide 2 mm. Bei dreißig werden aus 2,4 und 3 mm erstmals zwei verschiedene Anzeigen, wenn nur ganze Zehnerbündel erlaubt sind. Eine Vorhersage und eine begründete Wahl der Blattzahl verlangen. Modell und Zeichnung aus [6F13](../../src/m06f13/main.js) wiederverwenden. Vorher mit einem kleinen Beispiel zur Basis zwei prüfen, ob der Kehrwert verstanden wurde.
2. **Weitere Vertiefungen abgleichen.** Prozentpunkte und relative Änderung in 6G, Flächen mit unregelmäßiger Grenze in 6I. Erst mit 6K und Klasse 7 auf Wiederholungen prüfen. Feldheft um die Papierstreifen, das Mosaik und die Pegelskalen ergänzen.
3. **Gesamtausgabe vorbereiten.** Für alle Werke der Klasse 6 fehlt noch eine einzige Offline-Datei. Beim Versuch die Pakete aus `works/` mit dem Ascent-Fenster öffnen, identische Schriften und Geräusche einmal speichern und alle Einstiege ohne Netzwerk prüfen. Danach den Tabellenstand der [Studie](../Mathematik.md) aktualisieren.

## Beim Fortsetzen

Zuerst `git fetch origin main` und die neuesten Commit-Nachrichten lesen. Die andere Sitzung betreut Überarbeitung und Veröffentlichung in Ascent. Den Stand im Katalog getrennt vom Stand auf GitHub prüfen. Neue Werke vor dem Push mit ihren Quellen bauen, die vorgesehene Tour auf beiden Geräten und die Themenfolge prüfen. Im Commit die Position in der Playlist angeben. Für den vollständigen Durchlauf siehe [AGENTS.md](../../AGENTS.md).
