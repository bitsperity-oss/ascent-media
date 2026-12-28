// Keep the journey short. Each scene is already an independent Ascent work.
// The table experiment or prediction belongs before opening the work.
export const walks={
  "6A":{
    name:"Am Bohnentisch",field:"natural",
    kit:"Ein Stift und ein paar Bohnen oder kleine Steine. Du kannst auch direkt am Bild zählen.",
    steps:[
      {id:"m06a01",name:"Wie viele liegen da?",
        task:"Ein Windstoß hat die Bohnen durcheinandergebracht. Schätze erst. Wie könntest du sie so legen, dass jemand anderes deine Zahl sofort prüfen kann?",
        cue:"Behalte beim Ordnen die gesprenkelte Bohne im Blick.",
        check:"Sieben Fünfer und zwei einzelne ergeben 37. Aus zwei Fünfern wird ein Zehner. Drei volle Zehner und sieben einzelne sind also dieselbe Menge. Die helle Bohne ist noch da."},
      {id:"m06a02",name:"Die Lücke in der Mitte",
        task:"Immer zehn Bohnen kommen in eine Tüte. Zehn Tüten passen in einen Karton. Du hast neun volle Tüten und neun einzelne Bohnen. Eine Bohne kommt dazu.",
        cue:"Zeig vor dem Film, was gleich in der Mitte liegen wird.",
        check:"Aus der letzten Bohne und den neun einzelnen wird die zehnte Tüte. Alle zehn wandern in den Karton. Daneben bleibt keine lose Tüte. Der leere Platz bekommt eine Null."},
      {id:"m06a03",name:"Was bedeutet die linke Eins?",
        task:"Jetzt passen nur zwei Bohnen in jede Tüte und zwei Tüten in einen Karton. Zeichne einen Karton, keine lose Tüte und eine einzelne Bohne.",
        cue:"Auf dem Zettel steht 101. Zeige erst an deiner Zeichnung, was die linke 1 zählt.",
        check:"Der Karton enthält zwei Tüten zu je zwei Bohnen. Die linke 1 ist hier vier wert. Mit der einzelnen Bohne rechts sind es fünf."}
    ],
    last:"Auf zwei Zetteln steht 101. Auf einem steht es für fünf Bohnen, auf dem anderen für einhunderteins. Welche Frage musst du stellen, bevor du die Lieferung fertig machst?",
    explain:"Wie viele Bohnen kommen in jede Tüte und wie viele Tüten in jeden Karton? Bei der Zweierregel steht die linke 1 für 2 · 2, bei der Zehnerregel für 10 · 10. Die rechte 1 bleibt eine einzelne Bohne.",
    next:"Wechsle beim nächsten Mal vom Packen zum Honigstand. Die Gläser sollen heil nach Hause kommen."
  },
  "6B":{
    name:"Zwei Streifen",field:"fraction",
    kit:"Zwei gleich breite Papierstreifen, 24 cm und 10 cm lang. Ein Lineal und ein Stift.",
    steps:[
      {id:"m06b01",name:"Wenn eine Hälfte länger ist",
        task:"Jemand nimmt die Hälfte des langen Streifens. Du bekommst den ganzen kurzen. Wer hat das längere Stück? Tippe zuerst, dann falte und vergleiche.",
        cue:"Im nächsten Bild haben die Brote andere Längen. Stell sie so ein, dass ein halbes Brot genau so lang ist wie das andere ganze.",
        check:"Die Hälfte von 24 cm misst 12 cm. Sie ist 2 cm länger als der ganze kurze Streifen. Eine Hälfte von 20 cm würde genau passen. Bei den Broten gelingt der Gleichstand mit 24 cm und 12 cm."},
      {id:"m06b02",name:"Ein Stück blieb übrig",
        task:"Lege den kurzen Streifen weg. Falte den langen zweimal zur Hälfte. Verstecke alles außer einem Viertel. Jemand sieht nur dieses Stück und erfährt, dass es ein Viertel ist.",
        cue:"Wie kann man die ganze Länge finden, ohne den Streifen zu öffnen?",
        check:"Die zwei Faltungen machen vier gleich lange Stücke. Eines ist 6 cm lang. Ein solches Stück viermal hintereinander ergibt die ursprünglichen 24 cm."},
      {id:"m06b04",name:"Hinter dem zweiten Pfahl",
        task:"Auf dem Seil am Teich gilt der Abstand vom ersten zum zweiten Pfahl als eine Einheit. Du gehst sieben Viertelschritte vom Start aus.",
        cue:"Zeig vor dem Start auf die Stelle, an der du den Ring erwartest.",
        check:"Nach vier Vierteln bist du am zweiten Pfahl, drei Viertel später bei 7/4. Bis zum dritten Pfahl bleibt ein Viertelschritt."}
    ],
    last:"Deine Freundin sagt, sie sei schon drei Viertel gelaufen. Kannst du wissen, ob das mehr als 100 m sind? Erfinde zwei passende Strecken.",
    explain:"Dazu brauchst du die Länge der ganzen Strecke. Von 80 m sind drei Viertel nur 60 m. Bei 200 m sind es 150 m. Beides passt zu ihrer Aussage.",
    next:"Auf dem Rundweg kennst du beim nächsten Mal nur ein Wegstück. Reicht das, um die ganze Runde zu finden?"
  },
  "6C":{
    name:"Am Steg",field:"fraction",
    kit:"Zwei gleich lange Papierstreifen, am besten je 24 cm lang, ein Stift und ein Lineal.",
    steps:[
      {id:"m06c01",name:"Wie breit ist die Lücke?",
        task:"Ein Käfer kommt bis zum ersten Viertel des Bretts, der andere bis zum ersten Drittel. Halte die Lücke zwischen ihren Zielen mit zwei Fingern fest.",
        cue:"Schätze, wie oft die Lücke auf das ganze Brett passt.",
        check:"Auf einem 24 cm langen Streifen liegen die Kerben bei 6 cm und 8 cm. Ihre 2 cm breite Lücke passt genau zwölfmal auf den Streifen."},
      {id:"m06c03",name:"Ein Lineal für zwei Bänder",
        task:"Teile einen Streifen in Viertel und den anderen in Sechstel. Lege sie genau übereinander. Du willst eine einzige Skala, die jede Markierung trifft.",
        cue:"Welches ist die gröbste passende Einteilung mit gleich langen Schritten?",
        check:"Die Viertel reichen je 6 cm, die Sechstel je 4 cm weit. Ein 2-cm-Schritt trifft alle Marken. Mit zwölf gleichen Schritten ist das ganze Band abgedeckt."},
      {id:"m06c04",name:"Eine Lücke oder zwei Wege?",
        task:"Markiere auf demselben Band ein Drittel und ein Viertel. Zeige den Abstand der Marken. Lege die beiden Wege danach hintereinander.",
        cue:"Welchen Anfang muss der zweite Weg haben, damit du addierst?",
        check:"Beim Vergleichen beginnen beide Wege an derselben Stelle. Zum Addieren beginnt der zweite am Ende des ersten. Aus vier und drei Zwölfteln werden sieben Zwölftel."}
    ],
    last:"Auf deinem 24-cm-Streifen liegt eine Marke bei 1/4, eine bei 1/6. Ist die Lücke genauso lang wie zwischen 1/4 und 1/3?",
    explain:"Ja. Die Marken bei 4 cm, 6 cm und 8 cm liegen jeweils 2 cm auseinander. Die beiden Lücken sind gleich lang, obwohl die Brüche verschieden aussehen.",
    next:"Eine Schnecke rutscht auf einem feuchten Brett zurück. Findest du ihre neue Stelle ohne das Lineal?"
  },
  "6D":{
    name:"Am Saftstand",field:"fraction",
    kit:"Ein Messbecher mit 750 ml Wasser und sechs gleiche Trinkgläser, zum Beispiel für je 200 ml. Alternativ reicht ein Streifen mit 15 Kästchen zu je 50 ml.",
    steps:[
      {id:"m06d04",name:"Alle sollen gleich viel bekommen",
        task:"Im Krug sind drei Viertel Liter. Verteile alles auf sechs Gläser. Auf Papier kannst du die 15 Kästchen auf sechs Kinder aufteilen. Du darfst Kästchen zerschneiden.",
        cue:"Zeig, wie viel jedes Kind bekommt. Woran würdest du merken, dass du fair geteilt hast?",
        check:"Jedes Glas enthält zweieinhalb Kästchen zu je 50 ml, also 125 ml. Sechs solche Portionen ergeben wieder 750 ml. Acht davon würden einen ganzen Liter füllen."},
      {id:"m06d05",name:"Nur volle Becher zählen",
        task:"Gieß alles in den Krug zurück. Jetzt soll jeder Becher genau 400 ml fassen. Für einen vollen Becher darfst du einen Bon nehmen.",
        cue:"Zeichne vor dem Film, was du verkaufen darfst und was im Krug bleibt.",
        check:"Ein Becher fasst acht Kästchen. Von den 15 bleiben sieben übrig. Das sind 350 ml, also 7/20 Liter oder 7/8 des nächsten Bechers. Für zwei Bons reicht es noch nicht."},
      {id:"m06d09",name:"Was ist hier ein Ganzes?",
        task:"Auf einem Schild steht „7/20 Liter übrig“. Ein anderes verspricht „7/8 Becher übrig“. Musst du eines davon abnehmen? Begründe deine Entscheidung.",
        cue:"Jetzt wechseln die Becher. Zeichne dir für jede neue Größe ein eigenes Ganzes.",
        check:"Beide Schilder dürfen bleiben. In einen Liter passen zwanzig Kästchen, in einen Becher acht. Die sieben übrig gebliebenen Kästchen sind in beiden Fällen dieselben."}
    ],
    last:"Ein Gast meint, es bleibe mehr Saft, wenn du den Rest als 7/8 Becher anschreibst. Wie könntest du mit nur einem Strich auf dem Messbecher zeigen, was wirklich übrig ist?",
    explain:"Setze den Strich bei 350 ml. Bis zu 400 ml fehlt ein Kästchen, dann wäre der Becher voll. Zum ganzen Liter fehlen dreizehn. Der Strich für den Rest bleibt an derselben Stelle.",
    next:"Wie lange brauchst du vom Beginn bis zum Ende eines Weges, wenn du nur die Zeit bis zu einem Zwischenziel kennst?"
  },
  "6E":{
    name:"Unter der Lupe",field:"estimate",
    kit:"Ein gewöhnliches Lineal mit Millimeterstrichen, ein Blatt und ein spitzer Stift.",
    steps:[
      {id:"m06e01",name:"Zwischen zwei Strichen",
        task:"Ein einzelner Millimeter ist auf deinem Lineal schon ziemlich klein. Zeichne einen Zentimeter zehnmal so groß auf Papier. Markiere jeden Millimeter der Vorlage.",
        cue:"Zeig, wie viel Platz jetzt zwischen zwei Strichen ist. Könntest du noch feiner unterteilen?",
        check:"Aus dem einen Zentimeter wird eine 10 cm lange Zeichnung. Jeder Millimeter der Vorlage hat auf dem Papier 1 cm Platz. Du kannst ihn jetzt noch einmal in zehn gleiche Schritte teilen."},
      {id:"m06e02",name:"Eine Null zieht um",
        task:"Auf drei Kärtchen steht 0,4 cm, 0,40 cm und 0,04 cm. Setze für jedes Kärtchen einen Punkt auf deiner vergrößerten Skala.",
        cue:"Für wie viele verschiedene Orte hast du tatsächlich Platz gebraucht?",
        check:"0,4 cm und 0,40 cm landen auf dem Papier beide 4 cm vom Start entfernt. 0,04 cm findest du schon nach 4 mm. Die Stelle der Vier entscheidet über die Länge."},
      {id:"m06e09",name:"Passt das Brett?",
        task:"Für ein Regal brauchst du mindestens 2 m Holz. Das Schild am Brett zeigt 2 m. Darunter steht ganz klein „auf ganze Meter gerundet“. Bei gleichem Abstand wird aufgerundet.",
        cue:"Würdest du das Brett ohne Nachmessen mitnehmen? Finde eine Länge, die dich zweifeln lässt.",
        check:"Für ein Brett von 1,70 m würde auf dem Schild ebenfalls 2 m stehen. Dir würden trotzdem 30 cm fehlen. Das Schild allein reicht für diese Entscheidung nicht."}
    ],
    last:"Zwei Bretter tragen beide das Schild „2 m“. Kann eines davon fast einen Meter länger sein als das andere? Gib zwei mögliche Längen an.",
    explain:"1,50 m und 2,49 m ergeben beide die Anzeige 2 m. Sie sind 99 cm auseinander. Bei 2,50 m würde die Anzeige schon auf 3 m springen.",
    next:"Ein Wegweiser verspricht noch 0,8 km. An welcher Stelle würde sich die letzte Ziffer ändern?"
  },
  "6F":{
    name:"Am Bergsee",field:"signed",
    kit:"Ein Blatt, ein Stift und zwei Papierstreifen. Zeichne auf beiden die Zahlen von −6 bis +6 im Abstand von 1 cm ein. Die Zahlen steigen von unten nach oben.",
    steps:[
      {id:"m06f01",name:"Zweimal minus drei",
        task:"Am Morgen zeigen beide Geräte −3 °C an. Links steht „Luft heute“, rechts „seit gestern“. Eine Freundin meint, das rechte Gerät könne man sich sparen.",
        cue:"Zeichne für jede Anzeige ein Zeichen. Was würdest du mit einem Punkt darstellen, was mit einem Pfeil?",
        check:"Der Punkt liegt heute bei −3 °C. Der Pfeil zeigt, dass die Temperatur um drei Grad gefallen ist. Wäre sie bei +5 °C gestartet, läge der Punkt jetzt bei +2 °C. Der Pfeil wäre derselbe."},
      {id:"m06f04",name:"Der fehlende Eintrag",
        task:"Heute sind es −3 °C. Die Temperatur ist seit gestern um vier Grad gefallen. Lege eine Fingerspitze auf den heutigen Stand. Gesucht ist der Stand von gestern.",
        cue:"In welche Richtung musst du gehen, um den früheren Stand zu finden? Prüfe deinen Vorschlag vorwärts.",
        check:"Vom heutigen Stand vier Schritte hinauf führen zu +1 °C. Zur Probe gehst du von dort vier Schritte hinunter. Du kommst wieder bei −3 °C an."},
      {id:"m06f11",name:"Das Wasser steht still",
        task:"Zeichne eine waagerechte Wasserlinie. Lege den ersten Streifen so hin, dass die Linie −2 trifft, den zweiten so, dass sie +2 trifft.",
        cue:"Schiebe nur den rechten Streifen um zwei Zentimeter nach oben. Sagt die neue Zahl, dass das Wasser gefallen ist?",
        check:"Die Wasserlinie hat sich nicht bewegt. Rechts ist jetzt die Null an der Linie. Durch das Verschieben der Messlatte liest du zwei Zentimeter weniger ab, obwohl gleich viel Wasser im See ist."}
    ],
    last:"Lege die Streifen noch einmal auf −2 und +2. Lass sie jetzt liegen. Bei Hochwasser schreibst du links +1 auf. Was steht rechts, und worin stimmen beide Messungen überein?",
    explain:"Links steigt der Wert um drei Zentimeter. Rechts geht es von +2 auf +5, ebenfalls drei Zentimeter nach oben. Beim Vergleich zweier Zeitpunkte fällt der feste Unterschied der Nullmarken weg.",
    next:"Bei der nächsten Fahrt hält der Aufzug auf mehreren Etagen. Welcher Pfeil zeigt, wo du am Ende gelandet bist?"
  },
  "6G":{
    name:"Saat und Ernte",field:"ratio",
    kit:"36 Bohnen oder kleine Steine. Wenn du noch die 37 vom Bohnentisch hast, leg die gesprenkelte zur Seite. Mit Punkten auf Papier geht es auch.",
    steps:[
      {id:"m06g04",name:"Vergrößere das Beet",
        task:"Beginne mit vier Reihen zu je sechs Bohnen. Lege zwei weitere Reihen dazu. In jede neue Reihe kommen wieder sechs Bohnen.",
        cue:"Zeig, was bei diesem Umbau gleich bleibt. Im Film wird die Saat für jede Reihe gewogen.",
        check:"Die sechs Bohnen pro Reihe bleiben gleich. Für zwei weitere Reihen kommen zwölf Bohnen dazu. Im Film bleibt die Masse pro Reihe gleich, deshalb wächst auch die gesamte Masse mit der Zahl der Reihen."},
      {id:"m06g05",name:"Keine Bohne kommt dazu",
        task:"Nimm die zwei neuen Reihen wieder weg. Lege aus den 24 Bohnen zuerst drei gleich große Gruppen, dann sechs. Jetzt dürfen keine Bohnen dazukommen.",
        cue:"Du hast doppelt so viele Gruppen. Was passiert mit der Zahl der Bohnen pro Gruppe? Erkläre es durch Teilen einer Gruppe.",
        check:"Du teilst jede der drei Achtergruppen in zwei Vierergruppen. So bekommst du sechs gleich große Gruppen, obwohl die Gesamtzahl bei 24 bleibt. Bei der Apfelernte übernehmen die Kisten die Rolle der Gruppen."},
      {id:"m06g06",name:"Wann soll die Pumpe aus?",
        task:"Eine Pumpe fördert drei Liter pro Minute. Stell eine zweite gleiche daneben. Zuerst sollen beide drei Minuten laufen. Danach beginnt ein neuer Versuch mit leerem Fass und dem Ziel, genau 24 Liter zu sammeln.",
        cue:"Wann verdoppelt sich die Wassermenge? Wann halbiert sich die Zeit? Sag jeweils dazu, was du festhältst.",
        check:"Bei gleicher Zeit kommen 18 statt 9 Liter zusammen. Für dieselben 24 Liter brauchen zwei Pumpen vier statt acht Minuten. Das klappt nur, solange beide zusammen tatsächlich doppelt so schnell fördern."}
    ],
    last:"Im Fass sind noch sechs Liter. Beide Pumpen teilen sich einen Schlauch und schaffen zusammen nur vier Liter pro Minute. Rufst du nach vier Minuten schon „Stopp“, wenn du 24 Liter brauchst?",
    explain:"Noch nicht. Nach vier Minuten hast du 6 + 4 · 4 = 22 Liter. Für die fehlenden zwei Liter musst du die Pumpen noch eine halbe Minute laufen lassen.",
    next:"Wie lange braucht ein ganzes Becken? Denk dir für jede Minute und jeden Wasserhahn eine kleine Portion Wasser."
  },
  "6H":{
    name:"Die Kerbe im Blatt",field:"isometry",
    kit:"Ein Blatt kariertes Papier, ein Stift und ein kleines durchscheinendes Stück Papier. Als Vorlage genügt ein Pfeil mit einer Kerbe auf nur einer Seite.",
    steps:[
      {id:"m06h01",name:"Drehen oder spiegeln?",
        task:"Zeichne den Umriss des Blattes mit der Kerbe links auf das durchscheinende Papier. Lege den Stiel an eine waagerechte Linie. Dreh das Blatt eine halbe Runde um das Ende des Stiels.",
        cue:"Schau auf die Kerbe. Wo müsste sie im ruhigen Wasser zu sehen sein?",
        check:"Beim Drehen wandert die Kerbe nach rechts. Beim Spiegeln an der Wasserlinie bleibt sie links. Die Blattspitze zeigt beide Male nach unten. Die Spitze allein reicht also nicht zum Unterscheiden."},
      {id:"m06h09",name:"Die Linie steht jetzt aufrecht",
        task:"Lege das Blatt wieder mit der Spitze nach oben hin. Zeichne rechts daneben eine senkrechte Linie. Falte das durchscheinende Papier genau an dieser Linie.",
        cue:"Verfolge Spitze und Kerbe getrennt. Woran würdest du erkennen, wenn jemand das Blatt nur nach rechts geschoben hätte?",
        check:"Beim Schieben bleiben Spitze und Kerbe an denselben Seiten des Blattes. Beim Falten an der senkrechten Linie bleibt die Spitze oben. Die Kerbe wechselt auf die rechte Seite."},
      {id:"m06h11",name:"Zwei Bewegungen auf einmal",
        task:"Zeichne ein Achsenkreuz. Markiere die Kerbe vier Kästchen links und drei über dem Ursprung. Spiegle sie zuerst an der waagerechten Achse. Dreh danach das Bild eine halbe Runde um den Ursprung.",
        cue:"Schaffst du es, mit nur einer Faltung an dieselbe Stelle zu kommen?",
        check:"Die Kerbe kommt erst zu (−4 | −3), dann zu (4 | 3). Du kannst den Weg abkürzen, indem du den Ausgangspunkt an der senkrechten Achse spiegelst."}
    ],
    last:"Dein Punkt liegt auf einer schrägen Faltkante. Ein zweiter Punkt liegt nur ein Kästchen daneben. Welcher Punkt bleibt beim Falten an seinem Platz? Warum?",
    explain:"Jeder Punkt auf der Falte ist sein eigenes Spiegelbild. Ein Punkt daneben wechselt die Seite und behält seinen senkrechten Abstand zur Falte.",
    next:"Zeichne auf der Karte zuerst das Bild der Kerbe. Wie weit sind Punkt und Bildpunkt voneinander entfernt?"
  },
  "6I":{
    name:"Blumen aus Papier",field:"length",
    kit:"Kariertes Papier, Lineal, Stift und Schere. Ein Zentimeter auf dem Papier steht für einen Meter im Garten. Du kannst die Schnitte auch einzeichnen.",
    steps:[
      {id:"m06i04",name:"Mach das Beet gerade",
        task:"Zeichne zwei waagerechte Strecken von 6 cm Länge mit 3 cm Abstand. Verschiebe die obere um 2 cm nach rechts. Verbinde die Enden zu einem schrägen Beet.",
        cue:"Schaffst du es mit einem geraden Schnitt, daraus ein Rechteck zu legen? Kein Stück darf fehlen.",
        check:"Schneide von der oberen linken Ecke senkrecht zur Grundseite. Das abgetrennte Dreieck passt rechts genau an die Schräge. Das Rechteck misst 6 cm mal 3 cm. Das Beet im Garten hat also 18 m²."},
      {id:"m06i05",name:"Die zweite Hälfte fehlt",
        task:"Zeichne ein Dreieck mit einer 4 cm langen Grundseite. Die Spitze liegt 3 cm höher und 1 cm rechts vom linken Ende. Schneide es zweimal aus.",
        cue:"Drehe eine Kopie um eine halbe Runde. Wie kannst du die Dreiecke zu einem Parallelogramm zusammensetzen?",
        check:"Lege die Kopie auf das erste Dreieck und drehe sie um die Mitte der rechten schrägen Seite. Diese wird zur gemeinsamen Kante. So entsteht ein Parallelogramm mit 4 cm Grundseite und 3 cm Höhe. Von den 12 cm² gehört genau die Hälfte zu jedem Dreieck."},
      {id:"m06i06",name:"Und wenn die Spitze fehlt?",
        task:"Zeichne ein Trapez. Die untere Kante ist 6 cm lang. Die obere liegt 3 cm darüber, ist 4 cm lang und sitzt genau in der Mitte. Schneide wieder zwei gleiche Teile aus.",
        cue:"Welche Kante der Kopie verlängert die untere Seite, wenn du wieder eine halbe Runde drehst?",
        check:"Die 4 cm der oberen Kante bilden die Verlängerung der 6 cm unten. Das Doppel hat 10 cm Grundseite und 3 cm Höhe. Ein Trapez bedeckt also 15 cm²."}
    ],
    last:"Schiebe beim Trapez die ganze obere Kante auf deiner Zeichnung etwas nach rechts. Die Höhe und beide parallelen Seitenlängen bleiben gleich. Woher weißt du, ob du jetzt mehr Saat brauchst?",
    explain:"Für dieselbe Saatmenge pro Quadratmeter zählt die Fläche. Nach dem Verdoppeln bleibt es bei 10 cm Grundseite und 3 cm Höhe. Du brauchst also gleich viel Saat.",
    next:"Zwei Beete stehen zwischen denselben parallelen Linien. Kannst du die Fläche des einen aus der Fläche des anderen finden, ganz ohne Seitenlängen?"
  },
  "6J":{
    name:"Innen und außen",field:"space",
    kit:"Kariertes Papier und zwei gleich große Würfel. Für den kleinen Bauversuch sind acht Würfel schön. Zwei und eine Zeichnung reichen auch.",
    steps:[
      {id:"m06j08",name:"Unter der obersten Lage",
        task:"Zeichne den Grundriss einer Kiste mit vier mal drei Plätzen. Auf jeden Platz passt genau ein kleiner Würfel. Über die erste volle Lage kommt eine zweite.",
        cue:"Zeig, welche Würfel du von oben zählen kannst. Woher weißt du, wie viele darunter sind?",
        check:"Oben siehst du zwölf Plätze. Weil beide Lagen vollständig gefüllt sind und genau übereinanderliegen, stehen unter den zwölf Würfeln noch einmal zwölf."},
      {id:"m06j10",name:"Doppelt so lang in jeder Richtung",
        task:"Lege zwei Würfel nebeneinander. Das ist schon die doppelte Länge. Verdopple jetzt auch Breite und Höhe. Baue oder zeichne den neuen Würfel.",
        cue:"Fahre mit dem Finger eine Kante ab, überstreiche eine Seite und zeige dann den ganzen Körper. Wie viele kleine Einheiten brauchst du jedes Mal?",
        check:"An der Kante liegen zwei kleine Kanten, auf einer Seite vier kleine Quadrate. Erst mit zwei Lagen von je vier Würfeln ist der große Würfel voll. Der Quader im nächsten Beispiel folgt derselben Regel."},
      {id:"m06j12",name:"Welche Stellen bleiben ohne Farbe?",
        task:"Drücke zwei Würfel mit je einer ganzen Fläche aneinander. Stell dir vor, du malst alles an, was außen liegt, auch den Boden. Trenne dann die beiden Teile.",
        cue:"Berühre alle Stellen, an denen jetzt Farbe fehlt. Wo findest du solche Stellen beim Haus im Bild?",
        check:"Am Kontakt fehlt auf jedem Würfel genau eine Fläche. Am Haus treffen die Unterseite des kleinen Würfels und ein gleich großes Quadrat auf dem unteren Klotz zusammen. Beide fehlen beim Anstrich."}
    ],
    last:"Zwei Würfel mit je 1 cm Kantenlänge kleben an einer ganzen Seite zusammen. Ein Kind zählt elf Quadratzentimeter für den Anstrich. Was hat es vermutlich gezählt?",
    explain:"Es hat vielleicht nur eine Kontaktfläche abgezogen. An der Naht verschwinden aber zwei Quadrate. Von zwölf bleiben zehn Quadratzentimeter außen. Im Inneren bleiben es zwei Kubikzentimeter.",
    next:"Was geschieht mit der Oberfläche, wenn du einen großen Würfel in acht kleine Würfel teilst und sie auseinanderziehst?"
  },
  "6K":{
    name:"Welcher Tag ist typisch?",field:"median",
    kit:"Fünf kleine Zettel, ein Stift und 25 Bohnen oder Striche auf Papier. Eine Bohne steht für einen Millimeter Regen.",
    steps:[
      {id:"m06k07",name:"Das leere Glas zählt mit",
        task:"Beschrifte die Zettel mit den fünf Tagen. Lege für die Regenmengen 2, 0, 4, 2 und 17 entsprechend viele Bohnen darauf. Sortiere die Zettel von trocken bis nass.",
        cue:"Wer liegt in der Mitte? Verteile danach alle Bohnen gleichmäßig auf dieselben fünf Tage. Welchen Wert bekommst du jetzt?",
        check:"Beim Sortieren kommt der zweite der beiden Tage mit 2 mm in die Mitte. Das ist der Median. Beim Umverteilen gehen 25 Bohnen auf fünf Zettel. Das ergibt den Mittelwert 5 mm. Der trockene Dienstag gehört beide Male dazu."},
      {id:"m06k08",name:"Eine Schlagzeile für den Schulweg",
        task:"Die Schulzeitung will wissen, wie lange Sam zur Schule läuft. Schreib für jede Woche die vier Zeiten des Bildes in aufsteigender Reihenfolge auf.",
        cue:"Finde jeweils die beiden mittleren Plätze. Schau bei der Zeitungsgrafik danach zuerst auf die Zahl am Anfang der Balken.",
        check:"Die mittleren Paare sind 11 und 12 sowie 13 und 16. Die Mediane liegen bei 11,5 und 14,5 Minuten. Die Mittelwerte aller Zeiten sind 12 und 14 Minuten. Erst ab 10 gezeichnet sehen ihre Balken wie 2 und 4 aus."}
    ],
    last:"Stell dir vor, am Freitag wäre das Gerät ausgefallen. Dürftest du dann anstelle der 17 mm einfach 0 mm aufschreiben? Was kannst du für die übrigen vier Tage noch ausrechnen?",
    explain:"Ein trockener Tag wurde gemessen. Für einen fehlenden Tag kennen wir die Regenmenge gar nicht. Für die anderen vier Tage beträgt der Mittelwert (2 + 0 + 4 + 2) : 4 = 2 mm. Über alle fünf Tage ist er jetzt unbekannt.",
    next:"Ein Wert auf der Stoppuhr wurde falsch abgeschrieben. Prüfe, welche Mitte auf die Korrektur reagiert."
  },
  "6L":{
    name:"Der letzte Millimeter",field:"space",
    kit:"Ein Quadrat aus Papier mit 10 cm Seitenlänge, ein Lineal und ein Stift. Wenn du eine gerade, innen 10 cm mal 10 cm große Schale hast, kannst du auch mit Wasser messen.",
    steps:[
      {id:"m06l03",name:"Wie hoch wäre der Stapel?",
        task:"Stell dir einen Quadratmeter vor, auf dem das Wasser einen Millimeter hoch steht. Lege dein Papierquadrat in Gedanken an eine Ecke.",
        cue:"Wie oft passt dein Quadrat in eine Reihe? Wie viele Reihen verlaufen daneben? Staple die dünnen Wasserschichten in Gedanken.",
        check:"Zehn mal zehn kleine Quadrate decken die Fläche ab. Hundert Schichten von je 1 mm ergeben 10 cm Höhe. Die Wassermenge füllt genau einen Würfel mit 10 cm Kantenlänge."},
      {id:"m06l04",name:"Wo sitzt die erste Marke?",
        task:"Dein Quadrat ist jetzt der Innenboden eines Messgefäßes mit senkrechten Wänden. Du gießt erst 50 ml hinein und dann noch einmal 30 ml.",
        cue:"Zeichne am Rand beide Wasserstände ein. Markiere vorher die Stelle, an der die Skala beginnt.",
        check:"Die Skala beginnt am Innenboden. Ein Millimeter Wasser darin sind 100 cm² mal 0,1 cm, also 10 cm³ oder 10 ml. Die beiden Marken gehören deshalb zu 5 mm und 8 mm."},
      {id:"m06l05",name:"Mach die Probe ohne Stapel",
        task:"Jemand glaubt nicht, dass die dünne Wasserschicht eines Quadratmeters einen ganzen Liter füllt. Zeichne einen flachen Quader und schreibe alle drei Kantenlängen in Zentimetern an.",
        cue:"Welche Rechnung bestätigt die Idee mit dem Stapel? Wo dürfte beim Stapeln keine Lücke bleiben?",
        check:"100 cm mal 100 cm mal 0,1 cm ergeben 1000 cm³. Das ist ein Liter. Wenn beim Stapeln Luft zwischen den Plättchen bleibt, enthält der hohe Quader auch diese Luft."}
    ],
    last:"Auf dein Papierquadrat fallen in Gedanken 8 mm Regen. Nebenan steht ein Gefäß mit doppelt so großer waagerechter Öffnung. Beide fangen alles auf. Hat es dort doppelt so viel geregnet?",
    explain:"Es sind an beiden Orten 8 mm Regen. Auf 100 cm² fallen 80 ml, auf 200 cm² fallen 160 ml. Die größere Öffnung erklärt den Unterschied. Die Wasserhöhe im Gefäß hängt außerdem von seiner Form ab.",
    next:"Bei der nächsten Messung kommt weniger Wasser an als erwartet. Reicht eine einzige Messung, um zu wissen, warum es fehlt?"
  }
};
export function prepareTrials(topics,plan){
  for(const t of topics){
    const walk=walks[t.id];
    if(!walk||!t.paper?.recall)continue;
    const steps=walk.steps.map(step=>step.id);
    if(!steps.every(id=>t.works.some(w=>w.id===id)))continue;
    t.trial={steps,field:plan.fields[walk.field]};
  }
}
