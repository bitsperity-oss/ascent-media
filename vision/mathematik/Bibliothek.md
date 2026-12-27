# Entwurf der gemeinsamen Mathematikbibliothek

**Stand** · Ursprünglicher Bauplan mit Entwurfsnamen. Die [umgesetzte Bibliothek](../../shared/math/README.md) dokumentiert die heutigen Aufrufe und Beispiele aus dem [Piloten 7F](Pilot-7F.md) und allen sieben Jahrgängen.

## Was in jedem Werk gleich bleibt

Ein Werk hat einen leicht auffindbaren Einstieg, eine eindeutige Handlung oder einen festen Filmschnitt und einen verständlichen Schluss. Die Wiedererkennbarkeit tragen Typografie, Licht, Notation und Bedienung. Die Inszenierung darf zwischen stiller Beobachtung, Werkbank, mathematischem Argument und weißem Blatt wechseln.

| Ort | Verantwortung | Darf nicht voraussetzen |
|---|---|---|
| `shared/math/core/` | Exakte Zahlen, Größen mit Einheit, Vektoren, Intervalle, Folgen, reproduzierbarer Zufall. Reine Funktionen. | DOM, Sprache oder Bildrate |
| `shared/math/models/` | Zustandsübergänge und Invarianten von Stapeln, Waage, Messgefäß, Projektion, Stichprobe. Rechnen im Modellraum. | Pixel, Touch oder Filmzeit |
| `shared/math/view/` | Projektion, Maßstab, Achsen, Bruchstreifen, Formelsatz, Beschriftung und Kollisionen. Eine Quelle für Diagramm, Tabelle und Textalternative. | Eine bestimmte Geschichte |
| `shared/math/stage/` | Layout, Zeitachse, Kapitel, Bewegung, Fokus, Eingabequellen, Sprache und Host. | Mathematik des einzelnen Themas |
| `shared/math/tasks/` | Feldtypen, Prüfung, Lernhinweis, Beleg und Varianten. Trennt Antwort, Hilfe und Beispiel. | Richtigkeit beliebiger natürlicher Sprache |
| `shared/math/material/` | Licht, Papier, Holz, Stein, Wasser, Blatt, semantische Farbwerte und Schriften. | Einen festen Kamerawinkel |
| `shared/math/build.js` | Werk einzeln mit verwendeten Modulen, lokalen Medien und Lizenzen bündeln. | Ein anderes geöffnetes Werk |
| `src/<id>/` | Das jeweilige Modell konfigurieren, Beispiele, Text, lokale Zeichnungen, Szenen, Kriterien, Tests und `about.json` pflegen. | Kopien der Bibliothek oder der anderen Werke |

Dateien mit Mathematik und Darstellung dürfen sich getrennt ändern. Zwei Werke, die denselben Satz unterschiedlich erklären, rufen denselben geprüften Rechenkern auf. Ein wiederkehrendes Bild wie die Kerbe im Fass erhält ein Modell mit expliziter Gefäßform. Der Kegel erbt keine lineare Füllskala.

## Paket 1 · Vom Kiesel zum Ausdruck

1. **Auftrag `basis`**. Baue eine lokal aufrufbare, deterministische Probebühne mit drei Mulden, 15 verschiebbaren Kieseln, Vorwärts- und Rückschritt, Reset, Textansicht und Tastensteuerung. Importiere ausschließlich die benötigte Schrift und Palette. Keine Aufgabenbewertung. Prüfe, dass Größenwechsel, zweifacher Eingabekanal und Bewegungsreduktion die Anzahl erhalten. Danach verwendet m07f01 dieselbe Probe als reale Szene.
2. **m07f01 und m07f02**. Ergänze das Hostverhalten, dann den durchsuchbaren Film mit expliziten Zeitmarken. Derselbe Kiesel wechselt die Mulde im Modell. Die Kamera zeigt den Vorgang. Ein Sprung zu Sekunde 110 erzeugt unmittelbar dasselbe Bild wie lineare Wiedergabe.
3. **m07f03 bis m07f05**. Führe erst Rand und Maßstab, dann Klammerbögen und Vergleich linearer Terme, dann das mehrzeilige Blatt ein. Die Kisten mit Nüssen sind eine zweite Darstellung derselben Summenstruktur.
4. **m07f06 bis m07f08**. Füge Beweiskarten, Gegenbeispiel, begründete Entscheidung und eine offene Transferaufgabe hinzu. Dieselbe Beweisprüfung trägt später 7A, 8G und 10J. Die Testaufgabe bleibt bis zur freiwilligen Abgabe offen.

### Beispiel eines kleinen Vertrags

Der folgende Entwurf zeigt die Zuständigkeitsgrenze für m07f03. Er legt keine Paketabhängigkeit fest.

```js
const model = rectangle({ width: 2, length: 8, unit: "stick" })
const task = {
  id: "m07f03",
  evidence: ["closedBorder", "count", "rule"],
  check({ border, count, rule }) {
    return {
      closedBorder: model.coversEachEdgeOnce(border),
      count: integer(count).equals(model.perimeter()),
      rule: affine(rule, "n").equals({ slope: 2, intercept: 4 })
    }
  }
}
```

Eine richtige Zahl bei unvollständigem Rahmen belegt nur den Zahlenwert. Der verallgemeinerte Term bleibt offen. `2(n+2)`, `4+2n` und `n+n+4` normalisieren zu demselben Paar. `20` stimmt bei n=8 und versagt bei n=9. Die Variante verändert die lange Seite sichtbar. Wer statt eines linearen Terms einen mathematisch gleichwertigen Ausdruck außerhalb des unterstützten Bereichs schreibt, erhält „Diesen Weg bitte mit der Musterlösung vergleichen“ und keine Falschmeldung.

## Weitere Pakete beim ersten Einsatz

| Einsatz | Gemeinsames Bauteil | Zweite Verwendung und Gegenprobe |
|---|---|---|
| V1 bis V5, 7A bis 7E | Bruch, Teiler, Maßstab, Einheiten, gerichtete Strecke, Prozentsatz und Bezugsrahmen | 8A Zins und Einzahlung in der richtigen Reihenfolge. 7L rechnet 1 mm · 1 m² exakt in 1 l um. |
| 7G bis 7I | Gleichwertige Umformung, Intervall, Zirkel, Gerade, Kreisschnitt, Bindungen | 8G unterscheidet einen gezeichneten rechten Winkel vom Beweis. 9H prüft jede Lösung in der Ausgangsgleichung. |
| 7J bis 8J | Datentabelle, sortierte Werte, Statistikgrafik, Ergebnisraum, Baum und Stichprobe | 10G Wechsel der Bezugsmenge, 11H Binomialmodell und 13G Testentscheidung. Ein Seed reproduziert nur das Experiment. |
| 7L bis 9L | Gefäße, Schnitte, Volumenfunktion, inverse Höhenanzeige, Skalen und Messfehler | 12D summiert Raten, 13L begrenzt den Speicher. Bei halber Höhe hat der Kegel mit Spitze unten ein Achtel des Volumens. |
| 8C bis 10L | Gekoppelte Tabelle, Graph, Term, Parameter, Definitionsmenge und Prognosedaten | 11C Sekante und Tangente, 12E Integralfunktion. Kein Linienzug über Polstellen. |
| 11F bis 13I | Raumkoordinaten, Projektion, Schnitt, Orthogonalität, lineare Abbildung und Gaußschritte | Sich kreuzende Schatten sind kein Raumschnitt. Ein freier Parameter bleibt sichtbar. Rang und Lösbarkeit separat testen. |
| 11K bis 13J | Zerlegung, Grenzprozess, gerichtete Fläche, Dichte, Toleranzband und Fehlerschranke | Ein schmaler Streifen ist noch kein Grenzwertbeweis. Für x³−2x+2 zyklisiert Newton ab 0 über 1 zurück zu 0. |

## Fachliche Verträge

- **Zahl und Einheit.** Ganze Zahlen und rationale Werte als gekürzte Paare mit positivem Nenner. Null im Nenner abweisen. Maßzahlen vor Vergleich in kompatible Einheiten umrechnen. 1 dm³ und 1 l sind gleich. Fläche und Volumen skalieren mit verschiedenen Potenzen. Bei physikalischen Messungen Toleranz und Rundungsstelle vorab aus dem Messauftrag ableiten.
- **Terme.** Begrenzte Grammatik mit Klammern, Vorzeichen, Potenzen und impliziter Multiplikation. Deutsches Dezimalkomma und Punkt lokalisiert behandeln. Keine Ausführung eingegebener Zeichenketten. Eine falsche Syntax, eine offene Begründung und ein mathematisch falsches Ergebnis benötigen verschiedene Antworten. Tests an einzelnen Werten können Gleichheit widerlegen. Ein Beweis der Gleichheit braucht eine gültige Normalform oder Herleitung.
- **Definitionsbereiche.** Aus (x²−1)/(x−1) wird x+1 auf dem Bereich x≠1. Beim Kürzen die Lücke behalten. Mehrere Lösungen als Mengen vergleichen. Randpunkte, Vielfachheiten und ausgeschlossene Werte aufgabenbezogen prüfen.
- **Geometrie.** Prüfe Abstand, Inzidenz, Orientierung oder Winkel in mathematischen Koordinaten. Fangradius für eine Fingerspitze und mathematische Genauigkeit getrennt behandeln. Bei unterbestimmten Lösungen alle gültigen Konstruktionen zulassen. Einen degenerierten Fall sichtbar benennen.
- **Zufall.** Modell, Parameter, Seed, Versuchszahl und Stichprobe trennen. Veränderte Eingaben zuerst bestätigen, dann neu ziehen. Im Test die begründete Vorhersage vor dem Versuch festhalten. Eine zufällige Trefferfolge liefert keinen Leistungsnachweis.
- **Beweis.** Jede strukturierte Karte kennt Voraussetzungen, Folgerung und Geltungsbereich. Mehrere korrekte Reihenfolgen sind möglich. Eine offene Eingabe mit Vergleichsraster bleibt Selbstprüfung oder Fremdprüfung. Keine automatische Bewertung anhand einzelner Wörter.

## Bildsprache und Verhalten

| Ebene | Entwurfswerte |
|---|---|
| Untergrund | Papier `#F8F6EE`, heller Satzspiegel `#FFFDF6`, Tinte `#163E35`, Wald `#174D41`. Weiches Seitenlicht und echte Kontaktpunkte. |
| Rollen | Ausgangswert mit voller Linie, Veränderung mit kupfernem Pfeil `#8A4224`, Vergleich als gestrichelte blaue Linie `#294C6C`. Immer Beschriftung, Muster oder Symbol ergänzen. |
| Satz | Fraunces für Titel, IBM Plex Sans für Anleitung und Untertitel, Plex Mono für ausgerichtete Messwerte. Die vorhandenen OFL-Dateien unter `shared/together/public/fonts/` mit ihren Lizenztexten nutzen. Formeln mit semantischem MathML und geprüfter Zeichenabdeckung. |
| Raum | Raster in 8er-Schritten. Lesetext mindestens 18 CSS-Pixel als Startwert, Aufgaben 20 bis 24, zentrale Formel 28 bis 48. Mindestens 44 × 44 CSS-Pixel pro Hauptziel. Hochkant zuerst Objekt, darunter die Eingabe. Breite Ansicht nebeneinander mit gemeinsamer Basislinie. |
| Bewegung | Pro Schritt eine relevante Änderung. Stabile Skala und Kamera beim Messen. Zeitlupe vor dem entscheidenden Moment, danach Ruhe zum Lesen. Bewegungsreduktion zeigt benannte Vorher- und Nachherbilder. Kein Verlust eines Beweisschritts. |
| Klang | Wenige Materialgeräusche mit erkennbarem Ursprung. Stille bei Eingaben. Jede gesprochene Information steht auch als Untertitel und Transkript bereit. |
| 7 und 8 | Hände, Wasser, Kiesel und Holz im Vordergrund. Erst ein Gegenstand, dann eine Spur, dann die Schreibweise. |
| 9 und 10 | Messinstrumente und Konstruktionen, mehr Platz für zwei gleichzeitig sichtbare Darstellungen. Mit jeder Annahme wird die entsprechende Linie bezeichnet. |
| 11 bis 13 | Ruhige Feldaufnahmen und präzise Diagramme, frei wählbare Detailtiefe. Vor dem Beweis treten Texturen zurück. Der Schluss kehrt zur ursprünglichen Entscheidung zurück. |

## Anschluss an Ascent

- Pro ID ein eigenes npm-Workspace unter `src/<id>/` mit `package.json`, `build.js`, `about.json`, `main.js` und lokalen Assets. Die [bestehende Bündelung](../../shared/together/build.js) zeigt das Prinzip. Deren Stern, Wartebild und Seriennotizen gehören zur bisherigen Reihe. Der Mathematik-Build bündelt seine eigenen Abhängigkeiten über relative Importe und kopiert nur verwendete Medien nach `works/<id>/`. Generierte Dateien ausschließlich durch den Build ändern.
- Deutsch als redaktionelle Ausgangssprache. Zahlformat, Sprechtext, Beschriftungen, Hilfen und Untertitel über Sprachschlüssel vorbereiten. Englisch erst nach eigener Prüfung als verfügbare Sprache melden. Geräteangaben nach den tatsächlichen Tests setzen.
- Nach [Ascent Maker](https://github.com/bitsperity-oss/ascent-work/blob/main/src/maker.ts) optional `globalThis.ascent` verwenden. Sprachwechsel mit `onLanguages` ohne Verlust der Rechnung. `finished()` genau einmal am Filmende oder nach bewusstem „Weiter“. Keine automatische Auflösung interaktiver Aufgaben bei Inaktivität. Ein freiwilliger Ausstieg bleibt unbewertet.
- `bookmark("scene-03")` und `onSpot` nur für neutrale, freigegebene Szenen. Kommentare können eine Stelle mitführen. Keine Eingaben, Testergebnisse oder Namen im Lesezeichen. Das nächste Werk muss ohne übergebenen Zustand verständlich beginnen. Außerhalb des Hosts funktionieren Neustart und abgeschlossener Endzustand lokal.
- Beim Build eines einzelnen Werks weder den Redaktionsatlas noch die Aufgabenbank mitliefern. Nur die benötigten Texte, Modelle und Auswertungen gehören in das Werk.

## Abnahme auf Bibliotheksebene

1. Reine Funktionen mit Randfällen, exakten Referenzwerten und Invarianten prüfen. Für die Stapel bleiben 15 Steine erhalten, auch nach Rückgängig und Reset. Für die Waage ist die Multiplikation mit null keine Äquivalenzumformung.
2. Dieselbe Geschichte mit Maus, Touch und Tastatur ausführen. Jede Ziehhandlung hat eine Folge aus Auswahl und Ziel. Fokus bleibt sichtbar. Rückmeldung ist als Text erreichbar, bei Graphen gibt es Tabelle und Beschreibung.
3. Szenen am Anfang, beim entscheidenden Wechsel, kurz danach und am Ende prüfen. Für fixe Filme zusätzlich Sprung, Pause, Geschwindigkeit, Untertitel und deterministisches Ende testen.
4. Kleine und große Anzeige, normale und reduzierte Bewegung, verfügbare Sprachen, lange Antworten, verdeckende Tastatur, vergrößerte Schrift und Betrieb ohne Netz durchspielen. Kontrast am realen Bild messen.
5. Bei gemeinsamem Code sämtliche betroffenen Werke neu bauen. CI und relevante Touren aus [AGENTS.md](../../AGENTS.md) ausführen. Vorherige Serienwerke dürfen ihre Darstellung und Reihenfolge behalten.
