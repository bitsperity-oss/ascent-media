// Optional reading after the screening. Every chapter marker addresses
// a spoken passage by key. Both language editions keep their own time.
export const scenes = {
  switch: {
    moments: [
      ["bread", "Die Backstube", "The bakery"],
      ["command", "Ein einziger Befehl", "One command"],
      ["pass", "Amaras eigene Kopie", "Amara’s own copy"],
    ],
    title: ["Zwei Kopien, ein Risiko", "Two copies, one risk"],
    detail: [
      "Nora will jetzt die Zeichnung öffnen. In unserem Modell ist jede Leitung mit 10 % Wahrscheinlichkeit gerade unterbrochen. Fällt die erste aus, wie oft fehlt dann auch die zweite? Bei unabhängigen Leitungen wieder in einem von zehn Fällen. Beide fehlen also mit 10 % × 10 % = 1 % Wahrscheinlichkeit. Ist ein gemeinsamer Schalter die einzige Fehlerquelle, bleibt es bei 10 %.",
      "Nora wants to open the drawing now. In our model each line has a 10% chance of being down at that instant. If one fails, how often is the other down too? With independent lines, once in ten such cases. The chance of losing both is 10% × 10% = 1%. If the only thing that can fail is the switch they share, the risk stays at 10%.",
    ],
    note: [
      "Die Zahlen sind erfunden. Der Ausfall am 4. Oktober 2021 ist dokumentiert. Die entscheidende Frage für Nora ist, welche Stromversorgung, welches Konto und welchen Weg ins Netz beide Kopien gemeinsam haben.",
      "The numbers are illustrative. The outage on 4 October 2021 is documented. Nora needs to know which power supply, account and connection to the network the two copies depend on.",
    ],
  },
  number: {
    moments: [
      ["guess", "Wem würdest du antworten?", "Who would you reply to?"],
      ["idea", "Eine gemeinsame Sprache", "A common language"],
      ["stepOne", "Ein Sandkorn", "A grain of sand"],
      ["twins", "Zweimal Nora", "Two Noras"],
    ],
    title: ["Woran erkennt Amara Nora?", "How does Amara recognise Nora?"],
    detail: [
      "Am Frühstückstisch verknüpft Amara zwei Dinge. Vor ihr sitzt die Nora, die sie kennt. Auf dem Display sieht sie Noras öffentlichen Schlüssel. Damit hat Amara einen persönlichen Ausgangspunkt, um später in jeder passenden App nach derselben Kennung zu suchen.",
      "At breakfast Amara can connect two things. The person sitting opposite her is the Nora she knows. On the screen she sees Nora’s public key. From then on she has a personal point of reference when looking for that identifier in another app.",
    ],
    note: [
      "Eine Kennung ist kopierbar. Der Vergleich gilt dem ganzen Schlüssel. Dieselben ersten Zeichen, dasselbe Foto oder ein vertrauter Name reichen dafür nicht aus. Was eine Unterschrift zusätzlich leistet, zeigt der nächste Film.",
      "An identifier can be copied. Compare the entire key. The same opening characters, a familiar name or the same photograph leave too much room for confusion. The next film shows what a signature adds.",
    ],
  },
  say: {
    moments: [
      ["stepOne", "Der Knoten", "The knot"],
      ["empty", "Blick zum Fluss", "A look at the river"],
      ["stepTwo", "Ein Zeichen", "One mark"],
      ["known", "Drei Prüfungen", "Three checks"],
    ],
    title: ["Drei Fragen an eine Nachricht", "Three questions for a message"],
    detail: [
      "Passen Schlüssel, Inhalt und Unterschrift zusammen? Ist es der Schlüssel, den Jonas benutzt? Stimmt die Aussage? Die erste Frage beantwortet Idas Gerät. Für die zweite kann Ida den öffentlichen Schlüssel persönlich mit Jonas vergleichen. Für die dritte geht sie zum Fluss.",
      "Do the key, message and signature match? Is this the key Jonas uses? Is the claim true? Ida’s device can answer the first question. For the second, she can compare the public key with Jonas in person. For the third, she visits the river.",
    ],
    note: [
      "Bei Nostr gehören die vom Absender gesetzte Zeit, die Art des Beitrags und seine Verweise zum signierten Inhalt. Eine später verstellte Zeit fällt bei der Prüfung auf. Den tatsächlichen Zeitpunkt einer Beobachtung belegt die Angabe allein noch nicht.",
      "A Nostr signature covers the sender’s timestamp, the kind of message and its tags. A later change of timestamp will fail verification. The original timestamp alone cannot establish when someone observed an event.",
    ],
  },
  moonstone: {
    moments: [
      ["stepTwo", "Ein Ja für welche Texte?", "Which posts did she approve?"],
      ["second", "Auch die Werkstatt?", "Even the workshop?"],
      ["denied", "Nach dem Widerruf", "After revocation"],
    ],
    title: ["Wie weit reicht ein Ja?", "How far does one yes go?"],
    detail: [
      "Nora erlaubt der Schreib-App kurze Textbeiträge. Der Gruß und das Angebot gehören beide zum Typ 1. Dasselbe Ja umfasst beide. Erst der Widerruf sperrt den nächsten Auftrag dieser App. Bereits verteilte Beiträge kann Ida weiterhin prüfen.",
      "Nora lets the notes app request signatures for short text posts. Both the greeting and the offer are kind 1. Her yes covers both. Revoking access blocks the next request. Ida can still verify any posts she already received.",
    ],
    note: [
      "Die Erlaubnis gilt für diese App und diese Beitragsart. Zum Entschlüsseln von Briefen bräuchte die App eine eigene Freigabe. Ein Zeichenprogramm könnte mit einem eigenen Schlüssel für seine Zeichnungen unterschreiben. Dann erkennt Ida, wer den Plan geprüft hat.",
      "The permission belongs to this app and this kind of post. Decrypting letters would require separate permission. A drawing tool could sign its plans with a key of its own. Ida could then tell whose signature was on a plan.",
    ],
  },
  silence: {
    moments: [
      ["stepOne", "Lichter am Hang", "Lights on the hill"],
      ["keep", "Ida hebt die Liste auf", "Ida saves the list"],
      ["list", "Amaras Adressliste", "Amara’s list"],
    ],
    title: ["Die Kopie hat eine Adresse", "A copy has an address"],
    detail: [
      "Folge dem Weg in beiden Richtungen. Will Ida etwas von Amara lesen, sucht sie auf den Relays, an die Amara schreibt. Will Ida Amara in einem Beitrag erwähnen, kann ihre App ihn an die Relays senden, auf denen Amara nach solchen Erwähnungen sucht.",
      "Follow the route both ways. To read something by Amara, Ida looks on the relays where Amara writes. When Ida mentions Amara in a post, her app can send it to the relays where Amara looks for such mentions.",
    ],
    note: [
      "NIP-65 beschreibt, wie diese Adressen veröffentlicht werden. Auch die Liste muss Ida erst finden. Im Film hat sie bereits eine Kopie. Wo ein Beitrag angenommen wird und wie lange er dort bleibt, entscheidet der jeweilige Betreiber.",
      "NIP-65 describes how to publish these addresses. Ida still needs to discover the list. In the film she already has a copy. Each relay operator decides what to accept and how long to keep it.",
    ],
  },
  sand: {
    moments: [
      ["stepOne", "Noras Leuchtturm", "Nora’s lighthouse"],
      ["missing", "Eine leere Stelle", "An empty space"],
      ["match", "Ist es dieselbe Datei?", "Is it the same file?"],
    ],
    title: ["Der entscheidende Test ist das Öffnen", "The test is opening the file"],
    detail: [
      "Der Beitrag enthält die Bildadresse. Zusätzlich kann er einen Fingerabdruck der Datei enthalten. Der hilft Nora, die zurückbekommene Kopie zu prüfen. Aus ihm lässt sich das Foto nicht wiederherstellen. Schon ein erneutes Speichern als JPEG kann die Datei verändern, obwohl das Bild noch genau so aussieht.",
      "A post contains the image address. It can also contain a fingerprint of the file. Nora can use that to check the copy she gets back. The fingerprint cannot reconstruct the photograph. Even saving the photograph again as a JPEG can change the file while leaving it looking the same.",
    ],
    note: [
      "Auf Noras Handy liegt noch der signierte Text. Von dort schickt sie ihn auch an Beacon. Um das Foto zu öffnen, braucht sie zusätzlich die Bilddatei. Die hat Jonas separat aufgehoben. Anschließend sichert Nora beides auf einem anderen Speicher.",
      "Nora’s phone still holds the signed text. From there she sends a copy to Beacon too. To open the photo she also needs the image file. Jonas kept it separately. Nora now backs up both files on a different drive.",
    ],
  },
  trade: {
    moments: [
      ["richer", "Ein Brot, ein Krug", "One loaf, one jug"],
      ["edge", "Der letzte Laib", "The last loaf"],
      ["pairs", "45 Paare", "45 pairs"],
    ],
    title: ["Ein Laib, zwei Bewertungen", "One loaf, two valuations"],
    detail: [
      "Tomás vergleicht den Krug mit dem Nutzen, auf den er beim Abgeben eines Laibs verzichtet. Bei zwanzig Broten ist das vielleicht ein Vorrat. Bei einem einzigen ist es sein Abendessen. Der Nutzen der Einheit, über die er gerade entscheidet, heißt Grenznutzen.",
      "Tomás compares the jug with the use he gives up by parting with one loaf. With twenty loaves, that might be a spare. With just one, it could be dinner. Economists call the value of the additional unit to the person making the decision its marginal utility.",
    ],
    note: [
      "Warum teilen wir durch zwei? Brot gegen Krug und Krug gegen Brot sind dasselbe Paar. Versuch es mit neuen Preisen. Zwei Muscheln je Brot, sechs je Krug. 6 ÷ 2 = 3 Brote je Krug. Carl Menger beschreibt einen möglichen Weg zum Geld. Ob eine bestimmte Gesellschaft diesen Weg nahm, ist eine historische Frage.",
      "Why divide by two? A loaf for a jug and a jug for a loaf count as the same pair. Try new prices. At two shells per loaf and six per jug, 6 ÷ 2 gives three loaves per jug. Carl Menger describes one way money might emerge. Whether a particular society followed that path is a question for historians.",
    ],
  },
  hold: {
    moments: [
      ["letters", "19 Briefe", "19 letters"],
      ["drawer", "Der Hunderter", "The €100 note"],
      ["oven", "Das fünfte Brot", "The fifth loaf"],
    ],
    title: ["Drei Maßstäbe für dieselben Euro", "Three ways to measure the same euros"],
    detail: [
      "2021 konnte Ida mit 15,20 € genau 19 Standardbriefe zu je 80 Cent frankieren. 2025 reichen 15,20 € bei 95 Cent für 16. Für die drei fehlenden Marken muss sie 2,85 € nachlegen. Bei Lebensmitteln und alkoholfreien Getränken stieg der Jahresindex von 103,1 auf 136,2, also um 32,1 %. Ihr eigener Warenkorb kann anders aussehen.",
      "In 2021, €15.20 paid for 19 standard letters at 80 cents each. At 95 cents in 2025, it covered 16. The missing stamps cost another €2.85. The annual index for food and non-alcoholic drinks rose from 103.1 to 136.2, or 32.1%. Ida’s own spending may look different.",
    ],
    note: [
      "Der Verbraucherpreisindex für Deutschland lag 2002 bei 78,1 und 2025 bei 121,9. Gemessen in Kaufkraft von 2002 entsprechen 100 € im Jahr 2025 rund 64,07 € (100 × 78,1 ÷ 121,9). Die Brote sind ein separates Modell. Bei gleichen Gesamtausgaben und mehr verkauften Laiben sinkt der Preis pro Stück.",
      "Germany’s consumer price index stood at 78.1 in 2002 and 121.9 in 2025. In 2002 purchasing power, €100 in 2025 bought about €64.07 worth of goods (100 × 78.1 ÷ 121.9). The bakery is a separate model. With spending held constant, selling more loaves brings the unit price down.",
    ],
  },
  seabed: {
    moments: [
      ["idea", "Ein versunkener Stein", "The sunken stone"],
      ["name", "Eine Bedingung im Buch", "A condition in the book"],
      ["change", "Wo sind 200 Sats?", "Where are the 200 sats?"],
    ],
    title: ["Der alte Eintrag bleibt lesbar", "The old entry stays legible"],
    detail: [
      "UTXO ist die Abkürzung für einen noch nicht ausgegebenen Ausgang einer Transaktion. Im Beispiel wird ein solcher Ausgang im Wert von 10.000 Sats vollständig verbraucht. Die zwei neuen Ausgänge ergeben 9.800 Sats. 10.000 − 3.000 − 6.800 = 200 Sats Gebühr. Für Ida bleiben 6.800 Sats unter neuen Ausgabebedingungen verfügbar.",
      "UTXO stands for unspent transaction output. In this example one output worth 10,000 sats is spent in full. Two new outputs add up to 9,800 sats. The fee is 10,000 − 3,000 − 6,800 = 200 sats. Ida can still spend 6,800 sats under the conditions of a new output.",
    ],
    note: [
      "William Furness veröffentlichte 1910 eine Erzählung vom versunkenen Stein auf Yap. Ida, Amara und die vielen Bücher gehören zum Film. Bei Bitcoin folgt die Prüfung gemeinsamen, ausdrücklich festgelegten Regeln.",
      "In 1910 William Furness published an account of a sunken stone on Yap. Ida, Amara and the many ledgers belong to the film. On Bitcoin, validation follows explicit rules shared by the participants.",
    ],
  },
  rewrite: {
    moments: [
      ["pace", "Die Uhr der Miner", "The miners’ clock"],
      ["fork", "Zwei letzte Seiten", "Two last pages"],
      ["honest", "Ein Brot oder ein Auto", "A loaf or a car"],
    ],
    title: ["Zehn Minuten sind ein Mittelwert", "Ten minutes is an average"],
    detail: [
      "Nehmen wir an, die Rechenleistung und die Schwierigkeit blieben konstant und die Funde wären unabhängig. Im einfachen Exponentialmodell mit zehn Minuten mittlerer Wartezeit beträgt die Chance, zwanzig Minuten lang keinen Block zu finden, e⁻² ≈ 13,5 %. Auch nach einer langen Pause ist der nächste Block in diesem Modell noch genauso ungewiss.",
      "Assume constant computing power and difficulty, with independent discoveries. In a simple exponential model with a mean wait of ten minutes, the chance of finding no block for twenty minutes is e⁻² ≈ 13.5%. Even after a long pause the next block is just as uncertain in this model.",
    ],
    note: [
      "Ein gefundener Block muss die eigene Zahlung erst enthalten. Eine Bestätigung zählt den Block mit dieser Zahlung mit. Fünf weitere auf demselben Zweig ergeben sechs. Ob man so lange warten will, hängt auch von den Folgen eines Ausfalls ab.",
      "A new block still needs to include the payment. The block containing it counts as the first confirmation. Five more on the same branch make six. How long to wait also depends on what a loss would mean.",
    ],
    sources: [["S. Kasahara · IEICE, 2021 · Fig. 4", "https://doi.org/10.1587/transcom.2021ITI0003"]],
  },
  drop: {
    moments: [
      ["lake", "Bestand und Zufluss", "Stock and flow"],
      ["check", "Wer prüft die Grenze?", "Who checks the limit?"],
      ["unit", "Die Rückseite des Preisschilds", "The back of the price tag"],
    ],
    title: ["Womit rechnet der Bäcker?", "What unit does the baker use?"],
    detail: [
      "Tomás verlangt drei Euro. In unserem Beispiel entspricht ein Euro tausend Sats. Bezahlt Nora dreitausend Sats, hat sie das Zahlungsmittel gewechselt. Tomás rechnet weiter in Euro.",
      "Tomás asks for three euros. In our example a euro is worth a thousand sats. When Nora pays three thousand sats, she changes the means of payment. Tomás still prices his bread in euros.",
    ],
    note: [
      "Später kalkuliert Tomás direkt in Sats. 500 für Mehl, 1.700 für Arbeit, 800 für weitere Posten. Wieder 3.000 Sats. Für diese Rechnung braucht er keinen Eurokurs. Ob Nora kauft, entscheidet sie.",
      "Later Tomás uses sats from the start. He allows 500 for flour, 1,700 for labour and 800 for other items. The same 3,000 sats. This calculation needs no euro exchange rate. Nora decides whether to buy.",
    ],
  },
  breaks: {
    moments: [
      ["cutPrice", "Zweimal acht Euro", "Eight euros twice"],
      ["short", "Eine halbe Rate", "Half a payment"],
      ["early", "Wer bekommt die Drehbank?", "Who gets the lathe?"],
      ["eleven", "Der elfte Schein", "The eleventh note"],
      ["reject", "Ein Sat zu viel", "One sat too many"],
    ],
    lead: [
      "Ida trägt beide Male fünf Brote nach Hause. Tomás hat einmal 1.000 € in der Kasse, einmal 800 €.",
      "Ida takes home five loaves either way. Tomás has €1,000 in the till in one story and €800 in the other.",
    ],
    title: ["Vor und hinter der Theke", "On both sides of the counter"],
    detail: [
      "Mit dem neuen Ofen schafft Tomás 125 Brote. Der Umsatz bleibt gleich. Was kostet ihn das zusätzliche Mehl? Mit dem alten Ofen verkauft er 100 Brote. Bei schwacher Nachfrage bleiben ihm nach 750 € Ausgaben nur 50 € für die Rate von 100 €. Was passiert mit Noras Auftrag?",
      "With the new oven Tomás makes 125 loaves. Revenue holds steady. How much does the extra flour cost him? With the old oven he sells 100 loaves. When demand falls he has only €50 left after €750 in bills. He owes the bank €100. What happens to Nora’s order?",
    ],
    note: [
      "Gold aus Stein würde das Gold selbst vermehren. Mehr Scheine vermehren nur die Ansprüche darauf. Bei Bitcoin prüft Ida die Ausgabe selbst. Ihr Rechner weist den ganzen Block mit dem einen Sat zu viel zurück.",
      "Making gold from rock would increase the gold supply. Printing more notes only increases the claims on that gold. With Bitcoin, Ida can check issuance herself. Her computer rejects the entire block for claiming one sat too many.",
    ],
  },
  flash: {
    moments: [
      ["slow", "Schon bezahlt", "Already paid"],
      ["second", "Zwei hier, neun dort", "Two here, nine there"],
      ["stepThree", "Der Weg zurück", "The way back"],
    ],
    title: ["Sieben, sechs, fünf", "Seven, six, five"],
    detail: [
      "Drei Zusagen über unterschiedliche Beträge. Ida setzt sieben ihrer neun Punkte ein. A setzt sechs eigene ein, B fünf. Das Geheimnis von Tomás löst sie in umgekehrter Reihenfolge ein.",
      "Three promises for different amounts. Ida commits seven of her nine points. A commits six of its own, B five. Tomás’s secret fulfils them in reverse order.",
    ],
    note: [
      "Das Modell vergrößert die Gebühren. Bei jeder Station bleibt ein Punkt. Jeder Kanal enthält vor und nach der Zahlung zwölf Punkte. Der direkte Kanal zwischen Ida und Tomás bleibt bei zwei und zehn.",
      "The model exaggerates the fees. Each stop keeps one point. Every channel holds twelve points before and after. The direct channel between Ida and Tomás stays at two and ten.",
    ],
  },
  hers: {
    moments: [
      ["statement", "Drei Zeilen", "Three entries"],
      ["try", "Welche Nummer war Idas?", "Which number was Ida’s?"],
      ["copy", "Ein Stempel, zwei Dateien", "One stamp, two files"],
    ],
    title: ["Die Schuhe im Fenster", "Shoes by the window"],
    detail: [
      "Idas Name steht auf dem Kontoauszug. Auf dem Umschlag fehlt er. Erst nach dem Abstempeln lernen wir den Ausdruck „blinde Signatur“ kennen. Zwölf gleichwertige Zettel zeigen, was sich daraus ableiten lässt.",
      "Ida’s name is on her bank statement. It is absent from the envelope. We hear the term ‘blind signature’ after watching a stamp pass through the paper. Twelve equal slips show what that means.",
    ],
    note: [
      "Tomás tauscht seinen Schein erfolgreich. Die Kopie hat denselben gültigen Stempel, aber ihre Nummer ist schon benutzt. Die Mint verwahrt die Bitcoin. Zeit und Betrag können Informationen preisgeben.",
      "Tomás successfully swaps the note. The copy has the same valid stamp but its number is spent. The mint holds the bitcoin. Timing and amounts can give clues.",
    ],
  },
  wave: {
    moments: [
      ["turn", "Ein Stern biegt ab", "A star turns left"],
      ["first", "Der erste Vorschlag", "The first proposal"],
      ["steps", "Vor dem Theater", "On the steps"],
      ["midnight", "Freitag um Mitternacht", "Midnight on Friday"],
      ["three", "Der Gürtel des Orion", "Orion’s Belt"],
    ],
    title: ["Wer macht das Licht aus?", "Who turns out the light?"],
    detail: [
      "Die Nachbarn wollen die Sterne sehen. Das Theater will die Treppe beleuchten. Am Satz mit den Außenlichtern bleibt die Frage des Theaters erhalten. Wer später dazukommt, kann beide Entwürfe vergleichen und nachsehen, welche Fassung die Beteiligten unterstützen.",
      "The neighbours want to see the stars. The theatre wants to light its steps. The question stays with the words about outdoor lights. A newcomer can compare both drafts and see which one the groups support.",
    ],
    note: [
      "Die Nacht ist erfunden. Die leuchtenden Punkte auf der Karte zeigen Beiträge zur Geschichte. Ein Foto der Treppe hält einen Augenblick fest. Wie lange die Reklame dunkel blieb, erzählt die Theatercrew.",
      "The night is imagined. Lights on the map stand for posts in this story. The photograph captures a moment on the steps. The theatre crew tell us how long the sign was dark.",
    ],
  },
  pencil: {
    moments: [
      ["apart", "Bis zur Kaffeepflanze", "All the way to the coffee plant"],
      ["storm", "Was sind zwei Bretter wert?", "What are two boards worth?"],
      ["wave", "Die zweite Rechnung", "The other bill"],
      ["status", "Was aus dem Einwand wurde", "What happened to the objection"],
    ],
    title: ["Für wen lohnt sich der neue Schnitt?", "Who benefits from the new cut?"],
    detail: [
      "Ein besserer Zuschnitt spart zwei von zehn Brettern und kostet 24 € zusätzliche Arbeit. Bei 10 € je Brett lohnt er sich noch nicht. Bei 18 € spart er 12 € gegenüber dem alten Verfahren. Beide Rechnungen liefern 1.000 Stifte.",
      "A different cut saves two out of ten boards at €24 in extra labour. At €10 per board it costs more. At €18 it saves €12 over the old method. Either cut produces 1,000 pencils.",
    ],
    note: [
      "Ein anderer Arbeitsschritt verschmutzt den Fluss. Diese Rechnung zahlt das Dorf. In Wave verfolgt die Nachbarin, wie ihr Einwand die Werkstatt erreicht. Der Filtertest ist zugesagt, eine Messung steht noch aus. Die Szene ist eine Vorschau.",
      "A different operation pollutes the river. The village pays that bill. On Wave a neighbour follows her objection to the workshop. The filter test has been promised. Measurements are still outstanding. This scene is a preview.",
    ],
  },
  gravity: {
    moments: [
      ["pull", "Mira findet Nora", "Mira finds Nora"],
      ["weather", "Die Frage zum Steg", "A question about the bridge"],
      ["deliver", "Das Foto neben dem Entwurf", "The photo beside the draft"],
      ["version", "Die zweite Fassung", "The second version"],
    ],
    title: ["Wann ist das Modell fertig?", "When is the model finished?"],
    detail: [
      "Nora braucht ein Modell für den Steg. Mira bietet an, es in 21 Tagen zu liefern. Sie vereinbaren 84.000 Sats. Die Maße stehen schon im ersten Entwurf. Aber wo hätte das Wasser bei der letzten Flut gestanden?",
      "Nora needs a model of the bridge. Mira offers to deliver it in 21 days. They agree on 84,000 sats. The first draft has all the dimensions. Where would the water have been during the last flood?",
    ],
    note: [
      "Die beiden vergleichen den Entwurf mit dem Foto. Erst die überarbeitete Zeichnung zeigt, wie viel Platz damals ungefähr unter dem Steg geblieben wäre. Die Zustimmung gilt genau dieser Fassung. Über den Bau ist damit noch nichts entschieden.",
      "They compare the draft with the photo. The revised drawing shows roughly how much room would have remained under the bridge. Approval applies to that particular version. The decision whether to build is still open.",
    ],
  },
  "dont-read": {
    moments: [
      ["word", "Der Riss im Papier", "The tear in the paper"],
      ["ask", "Der Wunsch zu fliegen", "The wish to fly"],
      ["falcon", "Das Spiel hinter dem Licht", "The game behind the light"],
    ],
    title: ["Was, wenn du der Falke bist?", "What if you were the falcon?"],
    detail: [
      "Auf Ascent berechnet dein Gerät den Flug jedes Stars. Hier siehst du eine Aufnahme. Am Berg öffnen sich Fenster zu sechs Werken. Öffne „Such dir einen aus“ über den Link und steuere selbst den Falken. Im Kanu bestimmst du den Kurs. Die Nordlichter folgen deiner Stimme.",
      "On Ascent your device calculates the flight of each starling. Here you see a recording. Six windows open on the mountain. Follow the link to Pick One to steer the falcon yourself. In the canoe you set the course. The northern lights trace your voice.",
    ],
    note: [
      "Der Kreis erklärt eine Entscheidung beim Programmieren. Im gleichen Umkreis bleiben zwei der sieben Vögel. Die sieben nächsten bleiben dieselben, weil wir alle Abstände mit demselben Faktor vergrößern. Die Studie über Rom schätzt im Mittel sechs bis sieben Nachbarn. Den Bogen des großen Schwarms führen wir zusätzlich durch das Bild.",
      "The circle illustrates a programming choice. Two of seven birds stay within the original radius. All distances increase by the same factor, so the seven nearest are still the same seven. The study over Rome estimated six or seven on average. We also guide the larger flock through the shot.",
    ],
  },
  morning: {
    moments: [
      ["past", "Die Stunden von damals", "Hours already worked"],
      ["clocks", "Was noch fehlt", "What remains to be earned"],
      ["tray", "Dasselbe Blech", "The same baking tray"],
    ],
    title: ["Wem gehören die 39 Minuten?", "Whose 39 minutes?"],
    detail: [
      "Ida kann damals wie heute 20 € pro Stunde beiseitelegen. Für den Hobel hat sie 100 € gespart. Heute kostet er 125 €. Die fehlenden 25 € kosten sie 75 Minuten Arbeit. Aus denselben 100 € in Bitcoin sind im Beispiel nach Kosten 150 € geworden. Ida braucht keine zusätzliche Stunde und behält noch 25 €.",
      "Ida can set aside €20 for every hour at work. She saved €100 for a plane that now costs €125. Earning the missing €25 takes 75 minutes. In the example, the same €100 saved in bitcoin has grown to €150 after costs. She needs no extra work and has €25 left.",
    ],
    note: [
      "Die zwei Uhren messen Idas Nacharbeit. Noras Gewinn an Zeit kommt von einem gemeinsam gebauten Steg. Er kürzt ihren Weg von 40 Minuten auf eine ab. Zehn abgekürzte Wege ergeben 390 Minuten oder 6½ Stunden. Für das Tal zählen auch Bau und Pflege. Am freien Morgen kann Nora den langen Weg wählen.",
      "The two clocks measure Ida’s extra work. Nora saves time because people built a bridge together. It cuts her journey from 40 minutes to one. Ten shorter trips save 390 minutes or 6½ hours. The valley must also count construction and upkeep. On her morning off, Nora can choose the long way.",
    ],
  },
};
