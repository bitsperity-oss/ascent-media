# Die 39 Minuten · The 39 Minutes

**18 Kurzfilme von bitsperity für Ascent · Deutsch und Englisch · Pass It On**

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
| [15–18 · Was wir gemeinsam bauen](vision/Stand.md#was-wir-gemeinsam-bauen) | Wer kennt die Hochwasserlinie? Und wem gehören die 39 Minuten, die Nora jeden Morgen gewinnt? |

[Alle Filme und Quellen](vision/Stand.md) · [Rechenwege](vision/Rechenwege.xlsx) · [Regiebuch](vision/Pass-It-On.md)

## Ansehen

Für die lokale Vorführung mit [Node.js](https://nodejs.org/) ab 22.16 im Repository ausführen.

```sh
npm ci
npm run series
```

Öffne die angezeigte Adresse im Browser. Mit `?language=de` oder `?language=en` wählst du
die Sprache. Die Filme laufen nach dem Start der Reihe von selbst weiter. Für einen einzelnen
Film genügt zum Beispiel `npm run show works/drop`.

**In den Filmen 13 und 18 sind helle Blitze zu sehen.** Wenn du auf deinem Gerät vor dem Start
die Einstellung für reduzierte Bewegung aktivierst, zeigt Ascent ein langsames Leuchten.

## Watch in English

Nora can see the bakery across the gorge. Walking there takes forty minutes.
A footbridge could shorten the trip to one. Follow her drawing as it passes from hand to hand.

Run the commands above. Open the printed address and choose **EN**. The films play in order
with English narration, transcripts and sources. Films 13 and 18 contain bright flashes.
The Ascent edition uses a gradual glow when your device requests reduced motion.

## Production

[Finished Ascent works](works/) · [Sources](src/) · [Sound, artwork and credits](ASSETS.md) · [Rebuilds, screenings and MP4 exports](tools/PRINTS.md)

After `npm ci`, run `npm run ci` to rebuild the series and verify all eighteen films.
Each folder in `works/` contains a complete Ascent film. The separate MP4 editions and
the two continuous cuts are local exports. The [template for making your own works](https://github.com/bitsperity-oss/ascent-content)
and the [Ascent checker and player](https://github.com/bitsperity-oss/ascent-work) live in their own repositories.

[Code license](LICENSE) · [Content license](LICENSE-CONTENTS). Each film lists its licenses in
`work.json`. Film 10 specifies CC BY 4.0 for its content. The other seventeen specify CC BY-SA 4.0.
See [ASSETS.md](ASSETS.md) for individual credits and licenses.
