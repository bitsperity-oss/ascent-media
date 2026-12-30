# bitsperity für Ascent · bitsperity for Ascent

## Mathematik im Tal · Mathematics

[Jahrgänge 6–13](vision/mathematik/README.md) · [Lehrplanstudie](vision/Mathematik.md) · [PDF](vision/Mathematik.pdf) · [Arbeitsmappe](vision/Mathematik.xlsx) · [Bibliothek](shared/math/README.md)

**Acht Jahresplaylists** unter Science → Mathematics, je zwölf Themen und neun
zusätzliche Brücken ins Vorwissen. Die Jahrgänge 6 bis 13 sind im lokalen
Player spielbar. In [Klasse 6](vision/mathematik/Klasse-6.md) führen 164 Werke
vom Bohnentisch bis zum Regenmesser. Der [Atlas](vision/mathematik/Atlas.html)
enthält den ganzen Plan.

<p>
  <a href="src/m07f01"><img src="works/m07f01/preview.jpg" width="32%" alt="15 Kiesel verteilen sich auf drei Mulden im Holz."></a>
  <a href="src/m13e04"><img src="works/m13e04/preview.jpg" width="32%" alt="Eine Ebene schneidet eine Glaskugel unter dem Nachthimmel."></a>
  <a href="src/m13l01"><img src="works/m13l01/preview.jpg" width="32%" alt="Ein Tropfen zeigt das Gewächshaus aus der siebten Klasse auf dem Kopf."></a>
</p>

Mit Node.js ab 22.16 zuerst `npm ci`, dann `npm run mathematics` ausführen.
Die lokale Adresse im Terminal öffnen. Angehängtes `#7F` führt zum Piloten,
`#jahr/m07a01` startet Klasse 7 im Ascent-Fenster und `#13L` öffnet das letzte Thema.
Zu jedem Thema gibt es auch Aufgaben fürs eigene Heft. Die Jahreskarte unter
`#tal/6` führt von einem Quadratmeter über dem Glasdach ins ganze Tal. Unter `#suche` lassen sich alle
Werke nach Jahr, Lernziel, Format, Fachgebiet und MSC-Code finden.

**Zum Ausprobieren mit Klasse 6** öffnet `#lernprobe` zwölf kurze Wege durch die Themen.
`#lernprobe/6A` beginnt mit Bohnen und einem ersten eigenen Versuch.
`#lernprobe/karten` enthält je eine neue Aufgabe für einen anderen Tag.
Mit `npm run math:karten` lassen sich alle zwölf Aufgaben mit Bild, Eingabefeldern
und Ton in einer einzigen HTML-Datei mitnehmen. `npm run math:heft` erzeugt die
[Blätter zum Ausdrucken](vision/mathematik/Erprobung-6.md) mit getrennten Lösungen.
Alle Ausgaben liegen lokal in `.look/math/Klasse6/`.

**Das sechste Schuljahr ohne Netz** passt in eine einzige HTML-Datei. Im lokalen
Player unter `#6A` „Klasse 6 für unterwegs vorbereiten“ wählen und danach die Datei
herunterladen. Alternativ erzeugt `npm run math:jahr` die Datei
`.look/math/Klasse6/Klasse-6.html`. Zum Erstellen wird Chromium für Playwright
benötigt. Zum Lernen genügt ein aktueller Browser. Für die [erste Runde](vision/mathematik/Erprobung-6.md)
die Datei öffnen und „Mit den Bohnen beginnen“ wählen. Die Lösungswege für
Erwachsene bleiben separat.

**Für ein ganzes Schuljahr** führt `#wochen/6` zum [Beispielplan über 36 Wochen](vision/mathematik/Klasse-6.md#ein-möglicher-wochenplan).
Jede Woche beginnt mit einem eigenen Versuch. Die Wiedergabe endet bei der
Schlussfrage dieser Woche. Wer will, kann die passenden Heftseiten öffnen.

Vor dem Film bleibt Zeit für die Leitfrage. **Film starten** beginnt die
Wiedergabe. **Worum geht’s?** holt die Frage später zurück. Auf Wunsch
gibt es einen dunklen Kinomodus und abschaltbare [Geräusche und Rückmeldungen](shared/math/README.md#den-ersten-blick-und-den-ton-planen).

**232 Vorwissensfragen** verbinden die Themen im lokalen Player. `#vorwissen/7F`
greift Gegenzahlen, Gleichheit und das Zusammenfassen von Achtelmetern auf. Nach dem eigenen Versuch
erklärt eine kurze Animation den Zusammenhang. Wer an einer Stelle hängen bleibt,
kann einen früheren Inhalt öffnen und zur eigenen Eingabe zurückkehren.
Die Einstiege sind freiwillig. Der Entwurf bleibt nur während der geöffneten Sitzung im Tab.
Zu den [Beispielen und Prüfungen](shared/math/README.md#vorwissen-anschaulich-machen).

`npm run math:studio` erzeugt die [Animationsgalerie, Kieselbank und Bausteinsuche](shared/math/README.md).
Mit Playwright und Chromium erzeugt `npm run math:scenes` zusätzlich das
[Szenenbuch](shared/math/README.md#im-szenenbuch-gestalten-und-vergleichen).
Die Datei `.look/math/scenes.html` bietet eine Suche bis zur einzelnen Formel,
einen Vergleich zweier Stellen und Links zu den verwendeten Bausteinen.
Für vier und fünf aufeinanderfolgende Zahlen die Stelle
`#m07f08/1/erfolg/3.6~m07f08/2/erfolg/6.8` öffnen.
Die Bildlupe im Player hält eine Szene an und zeichnet sie neu. Ein Klick
in eine angehaltene Zeichnung öffnet die Lupe direkt an der gewählten Stelle.
Bei gesetzten Ausdrücken öffnet **Formeln** die [Lesefassung mit MathML](shared/math/README.md#formeln-im-bild-lesen).
In 9H bei `m09h02` und 2:53,1 führt sie vom ganzen Bruch über den Zähler
bis in die erste Klammer. Der markierte Teil bleibt im Bild hervorgehoben.

Mit `npm run math:drawings -- --layers --width 348 7F` lassen sich die
statischen Zeichnungen und kurzen Lösungsfilme im Piloten prüfen.
Eine einzelne Probe lässt sich zum Beispiel mit
`npm run math:drawings -- --step 1 --at 0.4,1.42,3.2 --png m07k05`
als Bildfolge unter `.look/math/drawings/` ablegen.

Mit Playwright und Chromium prüft `npm run math:answers -- 7F` die Eingaben
des Piloten. Ohne Themenkürzel läuft die [Prüfung](tools/math/check-answers.js)
über alle Aufgabenwerke. `--extended` ergänzt Grenzfälle und unvollständige Antworten.
Offene Begründungen brauchen ein Vergleichsraster. Richtige Konstruktionen und
voneinander abhängige Felder werden zusätzlich im Durchlauf des jeweiligen Werks geprüft.

`node tools/math/look.js --deep --ink m07b07` spielt die Bedienprobe in allen acht
Geräte-, Sprach- und Bewegungsvarianten durch. `--ink` erfasst im lokalen Testfenster
die gezeichnete Schrift nach jeder Abgabe und an den Bildmarken einer Aufgabe.
Die Berichte unter `.look/m07b07/*-ink.json` zeigen mögliche Überdeckungen, Überbreiten
und Bedienelemente ohne erkennbare Beschriftung. Die Hinweise am Bild nachprüfen.
Für Filme misst `npm run math:inspect -- m08d04` die Beschriftung je Einstellung.

Mit `--contrast` prüfen beide Werkzeuge zusätzlich die Farbe hinter den Buchstaben,
etwa `npm run math:inspect -- --device phone --contrast 7F`. Der [Messhelfer](tools/math/contrast.js)
nutzt die [W3C-Formel für den Kontrast](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio).
`checked` zählt auswertbare Schriftzüge. `faint` markiert für die Sichtprüfung,
wo das untere Zehntel der Messwerte den [Richtwert](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
unterschreitet. Die Maske erfasst Pixel direkt vor dem Zeichnen. Spätere Ebenen,
Einblendungen und Schrift in Texturen gesondert ansehen. Eine Stichprobe kann
keine Barrierefreiheit belegen. `node tools/math/contrast-tour.js` prüft die Messung im Browser.

Für Standbilder prüft `npm run math:inspect -- --device phone --layers m07b04`
zusätzlich, ob die Striche nach dem letzten Pinselzug noch zu sehen sind.
Die [Ebenenprobe](tools/math/layers.js) zeichnet denselben Zeitpunkt in Schwarz und Weiß
nach und stellt das Original wieder her. Überlappende Beschriftungen bekommen
getrennte Durchgänge. `traced` zählt messbare Schriftzüge. `covered` nennt Fälle,
in denen mindestens zwei Kernpixel und zugleich mindestens zehn Prozent der
Kernpixel weniger als die Hälfte des erwarteten Farbunterschieds behalten.
Das ist ein interner Prüfhinweis. Auch ein beabsichtigter Übergang kann ihn auslösen.
Der Vergleich verlangt einen reproduzierbaren Bildaufbau. Er erfasst deckende,
einfarbige Canvas-Schrift, keine Texturen oder auslaufenden Blenden.
`node tools/math/layers-tour.js` prüft unter anderem weiße Schrift unter einer
weißen Fläche und zwei genau aufeinander gesetzte Wörter.

Run `npm ci` and `npm run mathematics` to explore the completed German works locally.
Open the printed address with `#7F` for the pilot, `#tal/7` for the seven-year map or `#suche` to search by subject.

## bitsperity · First Light

What would it take to see Saturn from the roof of your local library?
Seven English short films follow one neighborhood from an empty roof to opening night.
Meet Moonstone, Beacon, Wave, Horizon and Ascent. In *Throw a Moon*, you can take the controls.

<p>
  <a href="src/first-light"><img src="works/first-light/preview.webp" width="32%" alt="Sunlight on Saturn’s rings."></a>
  <a href="src/first-wave"><img src="works/first-wave/preview.webp" width="32%" alt="A wave breaks into stars."></a>
  <a href="src/first-roof"><img src="works/first-roof/preview.webp" width="32%" alt="A telescope above the New York skyline."></a>
</p>

[Film guide, sources and production notes](vision/First-Light.md) · [Programme](shared/light/catalogue.js)

# Die 39 Minuten · The 39 Minutes

**19 Kurzfilme von bitsperity für Ascent · Deutsch und Englisch · Pass It On**

Nora sieht die Backstube von ihrem Fenster aus. Zu Fuß braucht sie vierzig Minuten.
Ein Steg über die Schlucht würde den Weg auf eine Minute verkürzen.
Sie schickt eine Zeichnung ins Tal. Dann geht das Licht aus.

<p>
  <a href="works/switch"><img src="works/switch/preview.webp" width="32%" alt="Lichter über dem Tal zeichnen Noras Plan für einen Steg."></a>
  <a href="works/drop"><img src="works/drop/preview.webp" width="32%" alt="Ein letzter Tropfen hängt über dem See."></a>
  <a href="works/morning"><img src="works/morning/preview.webp" width="32%" alt="Über dem Tal wird es Morgen."></a>
</p>

| Kapitel | Die Frage hinter der Geschichte |
| --- | --- |
| [01–06 · Deine Stimme](vision/Stand.md#deine-stimme) | Wer hat noch eine Kopie der Zeichnung? Woran erkennt man, wer sie unterschrieben hat? |
| [07–14 · Dein Geld](vision/Stand.md#dein-geld) | Was verrät der Preis eines Brotes? Wer trägt das Risiko, wenn jemand für andere Geld verwahrt? |
| [15–19 · Was wir gemeinsam bauen](vision/Stand.md#was-wir-gemeinsam-bauen) | Wie kann sich ein Viertel auf eine Nacht für die Sterne einigen? Wie viel Platz wäre beim Hochwasser unter dem Steg geblieben? Was macht Nora mit 39 Minuten eigener Zeit? |

[Alle Filme und Quellen](vision/Stand.md) · [Rechenwege](vision/Rechenwege.xlsx) · [Ursprüngliches Regiebuch](vision/Pass-It-On.md)

## Ansehen

Für die lokale Vorführung mit [Node.js](https://nodejs.org/) ab 22.16 im Repository ausführen.

```sh
npm ci
npm run series
```

Öffne die angezeigte Adresse im Browser. Mit `?language=de` oder `?language=en` wählst du
die Sprache. Die Filme laufen von selbst weiter. Über **Den Falken selbst steuern** unter Film 18
kommst du direkt ins Spiel. Für einen einzelnen Film genügt zum Beispiel `npm run show works/wave`.

**In Film 13 sind helle Blitze zu sehen.** Wenn du auf deinem Gerät vor dem Start
die Einstellung für reduzierte Bewegung aktivierst, zeigt Ascent ein langsames Leuchten.

## Watch in English

Nora can see the bakery across the gorge. Walking there takes forty minutes.
A footbridge could shorten the trip to one. Follow her drawing as it passes from hand to hand.

Run the commands above. Open the printed address and choose **EN**. The films play in order
with English narration, transcripts and sources. Select **Fly the falcon yourself** under film 18
to play the game. To start at [A Night for the Stars](src/wave), append `?film=wave&language=en` to the address. Film 13 contains bright flashes.
The Ascent edition uses a gradual glow when your device requests reduced motion.

## Elf weitere Werke · Eleven more works

They do not belong to the series. Each one stands on its own, in English and German.

| Work | What you do |
| --- | --- |
| [What the Rain Plays](works/rain) | The roof leaks in six places. Put a bucket, a glass and a bell underneath, and the storm becomes your band. |
| [It Was Never About Squares](works/pythagoras) | Lift a rope, pour sand into a heart, fly close to the speed of light. |
| [Don’t Stop](works/heart) | A heart stands still, and your thumb has to beat for it. |
| [Sing to the Sky](works/aurora) | Hum into the polar night. Your tune hangs in the sky as a northern light. |
| [It Never Holds Still](works/trembling) | Hold the Earth in your hand while every earthquake of a day comes to your finger. |
| [The Island Comes to You](works/canoe) | Steer a canoe by the stars, the swell and a bird. |
| [The Sun Goes Down Our Street](works/street) | Pull the sun through a whole year, and the street follows. |
| [While You Were Away](works/bottle) | A garden in a closed bottle that goes on growing without you. |
| [Pick One](works/starlings) | You are the falcon in front of thousands of starlings. |
| [A Hair’s Breadth](works/hair) | Two pendulums in the same place. Let go and watch them part. |
| [The Last Boat](works/last-boat) | Turn the lamp of the lighthouse until the last boat finds home. |

Open one with `npm run show works/rain`.

## Production

[Finished Ascent works](works/) · [Sources](src/) · [Sound, artwork and credits](ASSETS.md) · [Rebuilds, screenings and MP4 exports](tools/PRINTS.md)

After `npm ci`, run `npm run ci` to rebuild and verify all works and to test the series.
Each folder in `works/` contains a complete Ascent work. The separate MP4 editions and
the two continuous cuts are local exports. Both this repository and the
[template for making your own works](https://github.com/bitsperity-oss/ascent-template) include a versioned
[Ascent Engine package](vendor/) for checking and playing works. It includes its Apache-2.0 license.

[Code license](LICENSE) · [Content license](LICENSE-CONTENTS). Each work lists its licenses in
`work.json`. Film 10, the mathematics collection and the eleven other works specify CC BY 4.0 for their content. The other seventeen films specify CC BY-SA 4.0.
See [ASSETS.md](ASSETS.md) for individual credits and licenses.
