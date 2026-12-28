import { openRain } from "../../../shared/math/scenes/open-rain.js";
import { glassGap } from "../../../shared/math/scenes/glass-gap.js";
import { diceRows } from "../../../shared/math/scenes/dice-record.js";
import { divisorCards } from "../../../shared/math/scenes/divisor-cards.js";
import { number,choice,term,multi } from "../../../shared/math/tasks/answer.js";
import { equalGaps } from "../../../shared/math/scenes/equal-gaps.js";
import { missingLoad } from "../../../shared/math/scenes/missing-load.js";
import { frac,parens } from "../../../shared/math/view/notation.js";
import { commonStep } from "../../../shared/math/scenes/common-step.js";
import { working } from "../../../shared/math/scenes/working.js";
import { measureStrip } from "../../../shared/math/scenes/measure-strip.js";
import { fillMark } from "../../../shared/math/scenes/fill-mark.js";
import { pairTable } from "../../../shared/math/scenes/pair-table.js";
import { splitAngle } from "../../../shared/math/scenes/split-angle.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { orderedBars } from "../../../shared/math/view/ranks.js";
import { blocks } from "../../../shared/math/view/layers.js";
import { polar,rad } from "../../../shared/math/models/geometry.js";
import { wedge } from "../../../shared/math/view/angles.js";
import { segmentMarks } from "../../../shared/math/view/geometry.js";
import { line,dot,box,label,group,polygon } from "../../../shared/math/view/draw.js";
import { strip } from "../../../shared/math/view/amount.js";
import { apple } from "../../../shared/math/material/orchard.js";
import { bean } from "../../../shared/math/material/bean.js";
import { rainStack } from "../../../shared/math/models/rain-stack.js";
import { orbit,brick } from "../../../shared/math/view/solid.js";
import { baseline,walk } from "../../../shared/math/view/walk.js";
import { clamp,mix } from "../../../shared/math/core/numbers.js";

export const seven={
  "7F/7C":{
    source:"m07c02",goal:"Den gleichen Abstand in die andere Richtung gehen",
    task:"Dein Stein liegt bei −3. Rechts davon liegt ein zweiter bei 2. Wo liegt der dritte, wenn er links genauso weit von −3 entfernt sein soll?",
    fields:[number("left","Zahl links von −3",-8,{wrong:value=>value==="−2"||value==="-2"?
      "−2 und 2 liegen spiegelbildlich zur Null. Hier liegt die Mitte bei −3.":"Gehe von −3 bis 2 und zähle die Schritte. Gehe von −3 genauso viele Schritte nach links."})],
    hint:"Von −3 zur Null sind es drei Schritte. Von dort bis 2 kommen noch zwei hinzu.",
    solution:"Der Abstand ist 5. Der dritte Stein liegt bei −3 − 5 = −8. Die Änderungen −5 und +5 heben sich auf.",
    transfer:"In 7F darf die Mitte eine beliebige ganze Zahl n sein. Die Abstände bleiben gleich. Deshalb sind n − 5 und n + 5 zusammen so viel wie zweimal n.",
    picture:equalGaps(-3,2)
  },
  "7F/V8":{
    source:"mv08",goal:"Die beiden Seiten einer Gleichung vergleichen",
    task:"Die Waage steht im Gleichgewicht. Links liegen Gewichte mit 6 g und 7 g. Rechts liegen 5 g und ein Gewicht mit verdeckter Aufschrift. Was steht darauf?",
    fields:[number("missing","Verdeckte Masse",8,{unit:"g",wrong:"Jede Seite trägt dieselbe Masse. Die 5 g liegen rechts schon auf der Schale."})],
    hint:"Zähle zuerst die Gramm links zusammen. Wie viel fehlt rechts bis zu dieser Masse?",
    solution:"Links sind es 6 g + 7 g = 13 g. Rechts fehlen 13 g − 5 g = 8 g. In Zahlen stimmt also 6 + 7 = 5 + 8.",
    transfer:"In 7F bekommt die Lücke einen Namen. In 6 + 7 = 5 + x steht x hier für genau eine Zahl. Im allgemeinen Muster mit drei Steinen kann n für jede ganze Zahl stehen.",
    picture:missingLoad(6,7,5)
  },
  "7A/V2":{
    source:"mv02",goal:"Ein Maß für zwei Längen finden",
    task:"Ein 28 cm und ein 42 cm langer Stab sollen ohne Verschnitt in gleich lange Stücke zerlegt werden. Welche der angebotenen Stücklängen gehen bei beiden auf?",
    fields:[multi("cuts","Wähle alle passenden Stücklängen.",{a:"4 cm",b:"7 cm",c:"14 cm",d:"21 cm"},["b","c"],
      {wrong:"Prüfe jede Länge am kürzeren und am längeren Stab. Auch ein kleiner Rest schließt eine Länge aus."})],
    hint:"4 teilt 28. Bleibt auch bei 42 kein Rest?",
    solution:"7 passt viermal in 28 und sechsmal in 42. Auch 14 geht bei beiden auf. Bei 4 bleiben am langen Stab 2 cm übrig, bei 21 am kurzen 7 cm.",
    transfer:"In 7A suchst du das größte gemeinsame Maß. Wer beide Stäbe ohne Rest messen kann, misst auch ihren Unterschied von 14 cm ohne Rest. Deshalb kann kein gemeinsames Maß größer als 14 cm sein.",
    picture:commonStep(28,42,14,{start:"28 cm und 42 cm",finish:"28 = 2 · 14     42 = 3 · 14",
      alt:"Zwei Stäbe beginnen am selben Punkt. Der erste ist 28 Zentimeter lang, der zweite 42.",
      explain:"Die Einschnitte liegen je 14 Zentimeter auseinander. Es entstehen zwei und drei gleich lange Teile."})
  },
  "7A/V8":{
    source:"mv08",goal:"Denselben Zeitpunkt auf zwei Arten zählen",
    task:"Zwei Holzräder schlagen beim Start gemeinsam. Dann schlägt das erste alle 4 Sekunden, das zweite alle 6 Sekunden. Nach drei weiteren Schlägen des ersten erklingt auch das zweite. Wie viele Schläge hat das zweite seit dem Start nun abgegeben? Der Startschlag zählt nie mit.",
    fields:[number("beats","Weitere Schläge des zweiten Rads",2,{wrong:"Rechne erst in Sekunden um. Teile die vergangene Zeit durch die Dauer zwischen zwei Schlägen des zweiten Rads."})],
    hint:"3 · 4 und □ · 6 sollen für dieselbe Zeit stehen.",
    solution:"3 · 4 s = 12 s. Das zweite Rad schlägt nach 6 s und nach 12 s. Daher gilt 3 · 4 = 2 · 6.",
    transfer:"12 gehört zu beiden Vielfachenreihen. Dass es der erste gemeinsame positive Zeitpunkt ist, musst du noch begründen. Genau diese Zusatzfrage führt zum kleinsten gemeinsamen Vielfachen.",
    picture:working([["3 · 4 = □ · 6","gleiche Zeit"],["12 = □ · 6","nach 12 s"],["12 = 2 · 6","zwei Schläge"]],{
      alt:"Dreimal vier und eine noch unbekannte Anzahl mal sechs bezeichnen dieselbe Zeit.",
      explain:"Zwölf Sekunden sind zugleich drei Schritte zu vier und zwei zu sechs.",paper:"dusk"})
  },
  "7B/V4":{
    source:"mv04",goal:"Über die Eins hinaus messen",
    task:"Eine Kanne enthält 1¼ l Wasser. Du füllst kleine Gläser zu je ¼ l bis zur Marke. Wie viele ganze Gläser kannst du einschenken?",
    fields:[number("cups","Ganze Gläser",5,{wrong:"Der erste Liter füllt schon mehrere Gläser. Vergiss das Wasser über der Litermarke nicht."})],
    hint:"Schreibe den ganzen Liter in Viertellitern. Zähle dann das übrige Viertel dazu.",
    solution:"In 1 l stecken vier Viertelliter. Mit dem zusätzlichen Viertelliter sind es fünf. 5 · ¼ l = 5/4 l.",
    transfer:"Auch bei anderen Bechergrößen kannst du denselben Weg gehen. Stelle beide Mengen in derselben Teilung dar und frage, wie oft die kleinere Portion hineinpasst.",
    picture:fillMark({volume:1.25,capacity:1.5,parts:4,interval:.25,markers:[0,1],caption:"1¼ l",reading:"5 · ¼ l",
      start:[parens(["1",frac(1,4),"l"]),":",parens([frac(1,4),"l"])],finish:[frac(5,4),":",frac(1,4),"=",5],
      alt:"Die Kanne hat Viertelmarken und enthält einen Liter und einen Viertelliter.",
      explain:"Fünf gleich große Abstände zu je einem Viertelliter reichen vom Boden bis zur Füllhöhe."})
  },
  "7B/V5":{
    source:"mv05",goal:"Mengen in einer Einheit vergleichen",
    task:"In der ersten Schale sind 0,45 l Saft. In der zweiten sind 405 ml. Wie viel Saft ist in der größeren Portion zusätzlich enthalten?",
    fields:[number("gap","Unterschied",45,{unit:"ml",wrong:"0,45 l sind 45 Hundertstel Liter. Ein Hundertstel Liter entspricht 10 ml."})],
    hint:"Ein Liter sind 1 000 Milliliter. Gib deshalb beide Mengen zuerst in Millilitern an.",
    solution:"0,45 l = 450 ml. Die erste Schale enthält 450 ml − 405 ml = 45 ml mehr.",
    transfer:"Am Messbecher bezeichnen 0,45 l, 450 ml und 45/100 l dieselbe Füllung. Wenn du die Zahl änderst, musst du auch auf die Einheit achten.",
    picture:glassGap(450,405,{labels:["0,45 l","405 ml"],start:"0,45 l    und    405 ml",
      alt:"Die Säfte in zwei gleich breiten Messbechern. Die erste Oberfläche steht etwas höher.",
      explain:"Die Becher haben den gleichen Querschnitt. Zwischen den Marken für 450 und 405 Milliliter liegen 45 Milliliter."})
  },
  "7C/7B":{
    source:"m07b02",goal:"Einen Abstand in gleich großen Schritten messen",
    task:"Zwei Marken einer Skala liegen bei ¾ und 1¼. Wie weit sind sie voneinander entfernt? Gib den Abstand als Bruch oder Dezimalzahl an.",
    fields:[number("distance","Abstand","1/2",{wrong:"Welche zwei Viertelzahlen stehen an den Marken? Ziehe die kleinere von der größeren ab."})],
    hint:"Die zweite Marke ist das fünfte Viertel. Zähle von der dritten zur fünften Marke die Zwischenräume.",
    solution:"1¼ = 5/4. Von 3/4 bis 5/4 liegen zwei Viertelschritte. Der Abstand ist 2/4 = 1/2.",
    transfer:"Wenn du die Richtung umkehrst, bleibt der Abstand 1/2. Die Änderung trägt dann ein Minuszeichen. Diese Trennung von Abstand und Richtung wird in 7C wichtig.",
    picture:working([[[frac(3,4),"→",1,frac(1,4)],"beide Marken"],[[frac(5,4),"−",frac(3,4)],"in Vierteln"],
      [[frac(2,4),"=",frac(1,2)],"Abstand"]],{height:418,alt:"Von drei Vierteln zu einem Ganzen und einem Viertel.",
      explain:"Fünf Viertel minus drei Viertel sind zwei Viertel, also ein Halb.",paper:"night"})
  },
  "7D/7B":{
    source:"m07b04",goal:"Durch eine Portionsgröße teilen",
    task:"Eine Gießkanne enthält ¾ l. Für einen Anzuchttopf brauchst du genau ⅛ l. Für wie viele Töpfe reicht das Wasser?",
    fields:[number("pots","Anzahl der Töpfe",6,{wrong:"Vergleiche Achtel mit Achteln. ¾ l ergeben mehr als drei Portionen zu je ⅛ l."})],
    hint:"In jedem Viertelliter stecken zwei Achtelliter.",
    solution:"¾ l sind 6/8 l. Sechs Portionen von ⅛ l ergeben zusammen genau diese Menge.",
    transfer:"Aus der Portionsgröße wird in 7D eine Rate von ⅛ l pro Topf. Wenn jeder Topf gleich viel bekommt, passt die Regel für jede Anzahl von Töpfen.",
    picture:fillMark({volume:.75,parts:4,refine:8,interval:.125,caption:"¾ l",reading:"6 · ⅛ l",paper:"meadow",
      start:[parens([frac(3,4),"l"]),":",parens([frac(1,8),"l"])],finish:[frac(6,8),":",frac(1,8),"=",6],
      alt:"Drei Viertelliter stehen im Gefäß. Die Teilung zeigt Viertel.",
      explain:"Zwischen die Viertelmarken treten Achtelmarken. Bis zur Wasserlinie passen sechs Achtel."})
  },
  "7D/V8":{
    source:"mv08",goal:"Eine Regel durch alle Spalten verfolgen",
    task:"Für jedes Bündel werden drei Zweige gebunden. Wie viele Zweige brauchst du für fünf und wie viele für acht solcher Bündel?",
    fields:[number("five","Zweige für 5 Bündel",15,{wrong:"Zwei Bündel mehr brauchen jeweils drei zusätzliche Zweige."}),
      number("eight","Zweige für 8 Bündel",24,{wrong:"Du kannst die Zweigzahlen für drei und fünf Bündel zusammenrechnen."})],
    hint:"Multipliziere in jeder Spalte die Bündelzahl mit demselben Faktor.",
    solution:"5 · 3 = 15 und 8 · 3 = 24. Als Probe dienen 3 + 5 = 8 und 9 + 15 = 24.",
    transfer:"In 7D untersuchst du, wann eine solche Regel gelten darf. Brauchst du einmalig einen zusätzlichen Stützzweig, kommt zu jeder positiven Bestellung genau einer hinzu. Dann passt der feste Faktor nicht mehr.",
    picture:pairTable([["Bündel",1,3,5,8],["Zweige",3,9,15,24]],{hidden:[[1,2],[1,3]],from:1,to:3,
      start:"3 Zweige je Bündel",finish:"9 + 15 = 24",paper:"meadow",
      alt:"Ein Bündel braucht drei Zweige, drei Bündel brauchen neun. Zwei Werte fehlen.",
      explain:"Fünf Bündel brauchen fünfzehn und acht benötigen vierundzwanzig Zweige."})
  },
  "7E/7D":{
    source:"m07d03",goal:"Ein Verhältnis auf hundert beziehen",
    task:"Von 25 markierten Samen keimen sieben. Stell dir vier Gruppen mit genau demselben Ergebnis vor. Wie viele der insgesamt 100 Samen würden dann keimen?",
    fields:[number("sprouts","Keimlinge in vier solchen Gruppen",28,{wrong:"Die Ausgangsmenge wird vervierfacht. Was geschieht mit der Anzahl der keimenden Samen bei gleichem Verhältnis?"})],
    hint:"In jeder der vier gedachten Gruppen keimen genau sieben Samen.",
    solution:"4 · 25 = 100 und 4 · 7 = 28. Der Anteil 7/25 ist genauso groß wie 28/100.",
    transfer:"28 von 100 heißt 28 %. Das beschreibt die ursprüngliche Beobachtung. Es sagt nicht voraus, wie viele von 100 neu gesäten Samen wirklich keimen werden.",
    picture:pairTable([["Samen",25,100],["gekeimt",7,28]],{arrows:["· 4","· 4"],start:frac(7,25),
      finish:[frac(7,25),"=",frac(28,100)],alt:"Von fünfundzwanzig Samen keimen sieben. Die Vergleichsgruppe umfasst hundert Samen.",
      explain:"Beide Anzahlen werden vervierfacht. Das Verhältnis bleibt gleich.",paper:"meadow"})
  },
  "7G/7F":{
    source:"m07f04",goal:"Beide Arten zu zählen verbinden",
    task:"Vier Körbe enthalten jeweils x lose Walnüsse und drei weitere in einem Päckchen. Wie viele Nüsse sind es zusammen? Schreibe einen Term mit x, der für jede mögliche Füllung gilt.",
    fields:[term("nuts","Gesamtzahl der Nüsse","x","4x+12",{placeholder:"Term mit x",wrong:"Wie viele Päckchen gibt es? In jedem stecken drei zusätzliche Nüsse."})],
    hint:"Zähle entweder vier ganze Körbe oder alle losen und alle verpackten Nüsse getrennt.",
    solution:"Pro Korb sind es x + 3 Nüsse. Insgesamt gilt 4(x + 3) = 4x + 12. Der Faktor 4 zählt beide Teile des Korbinhalts viermal.",
    transfer:"In 7G ändern wir die Frage. Weißt du, dass es insgesamt 40 Nüsse sind, bleibt von allen möglichen x genau eines übrig. Dann suchst du die Lösung von 4x + 12 = 40.",
    picture:working([["x + 3","je Korb"],["4 · (x + 3)","vier Körbe"],["4x + 12","sortiert"]],{
      alt:"Pro Korb kommen zu x losen Nüssen drei weitere.",
      explain:"Die vier Gruppen enthalten viermal x lose Nüsse und insgesamt zwölf verpackte Nüsse.",paper:"clay"})
  },
  "7G/7D":{
    source:"m07d03",goal:"Von der Füllmenge zur Dauer gehen",
    task:"Ein leerer Tank wird mit konstant 3,5 l pro Minute gefüllt. Es fließt nichts ab. Nach wie vielen Minuten enthält er 21 l?",
    fields:[number("time","Fülldauer",6,{unit:"min",wrong:"Für jede Minute kommen 3,5 l hinzu. Wie oft passt diese Menge in 21 l?"})],
    hint:"In zwei Minuten sind es sieben Liter. Wie oft brauchst du diese zwei Minuten?",
    solution:"21 : 3,5 = 6. Sechs Minuten zu je 3,5 l ergeben genau 21 l.",
    transfer:"Wenn der Tank schon 4 l enthält, wird aus 3,5t = 21 die Gleichung 4 + 3,5t = 21. Zuerst muss dann die neu benötigte Menge bestimmt werden.",
    picture:pairTable([["Minuten",1,2,6],["Liter",3.5,7,21]],{hidden:[[0,2]],from:1,to:2,arrows:["· 3","· 3"],
      alt:"In einer Minute kommen 3,5 Liter, in zwei Minuten 7 Liter hinzu. Gesucht ist die Zeit für 21 Liter.",
      explain:"Das Dreifache der Menge erfordert bei gleichbleibendem Zufluss die dreifache Zeit.",
      start:"3,5 l je Minute",finish:"6 · 3,5 l = 21 l",paper:"tide"})
  },
  "7H/V6":{
    source:"mv06",goal:"Eine halbe Drehung aufteilen",
    task:"Am geraden Uferweg zweigt ein Pfad ab. Nach rechts bildet er mit dem Weg einen Winkel von 64°. Wie groß ist oben im Bild der Winkel zum linken Teil des Weges?",
    fields:[number("turn","Linker Winkel",116,{unit:"°",wrong:v=>v==="26"?"26° würden zu einem rechten Winkel ergänzen. Hier liegen beide Teile des Uferwegs auf einer Geraden.":"Beide Winkel füllen zusammen eine halbe Drehung."})],
    hint:"Eine ganze Drehung misst 360°. Welche Winkelsumme bleibt für die obere Hälfte?",
    solution:"Eine halbe Drehung sind 180°. Also fehlen 180° − 64° = 116°. Die Probe 64° + 116° = 180° passt zur geraden Linie.",
    transfer:"Dieses Ergänzen liefert Nebenwinkel. In 7H nutzt du es zweimal an einer Kreuzung und kannst so beweisen, dass gegenüberliegende Winkel gleich groß sind.",
    picture:splitAngle(64)
  },
  "7I/7H":{
    source:"m07h04",goal:"Die Spiegelachse eines Dreiecks nutzen",
    task:"Zwei gleich lange Wege führen vom Brunnen zu zwei Häusern. Am Brunnen schließen sie 76° ein. Die direkte Verbindung der Häuser ist die Grundseite. Wie groß ist der Innenwinkel an jedem Haus?",
    fields:[number("base","Winkel an einem Haus",52,{unit:"°",wrong:v=>v==="104"?"104° bleiben für beide Häuser zusammen. Was folgt aus den gleich langen Wegen?":"Ziehe den Winkel am Brunnen von der Winkelsumme ab. Teile den Rest gleichmäßig."})],
    hint:"Eine Spiegelung an der Mittelachse vertauscht die beiden Häuser und lässt den Brunnen an seinem Platz.",
    solution:"Für beide Häuser bleiben 180° − 76° = 104°. Da die Basiswinkel gleich groß sind, beträgt jeder 104° : 2 = 52°.",
    transfer:"Der Brunnen liegt von beiden Häusern gleich weit weg. In 7I suchst du alle Orte mit genau dieser Eigenschaft. Zusammen bilden sie eine Gerade.",
    picture:unfold({paper:"linen",body:319,start:"76° + ? + ? = 180°",finish:"76° + 2 · 52° = 180°",
      alt:"Die gleich langen Wege bilden am Brunnen einen Winkel von 76 Grad. Die Häuser liegen an den Enden der Basis.",
      explain:"Die Mittelsenkrechte geht durch den Brunnen. An beiden Häusern liegt ein Winkel von 52 Grad.",
      draw({ctx,p,progress,done}){
        const o=[380,36],a=polar(o,310,rad(128)),b=polar(o,310,rad(52));
        line(ctx,[a,o,b,a],p.ink,4);
        for(const z of [a,b])segmentMarks(ctx,o,z,p.other,2,10);
        if(progress)line(ctx,[[380,17],[380,17+291*progress]],p.mark,3,[8,6]);
        for(const [x,y,z] of [[o,a,b],[a,b,o]])wedge(ctx,p,x,y,z,{r:59,text:done?"52°":"?",ink:p.other,size:29,offset:40});
        wedge(ctx,p,b,o,a,{r:66,text:"76°",halo:p.paper,size:31,offset:31});
        for(const place of [a,b,o])dot(ctx,...place,7,p.ink);
      }})
  },
  "7I/7D":{
    source:"m07d03",goal:"Eine Kartenstrecke zurückübersetzen",
    task:"Auf einem Plan steht 1 cm für 8 m in der Landschaft. Der Abstand zweier Häuser beträgt auf dem Plan 4,5 cm. Welcher Abstand ist es in der Landschaft?",
    fields:[number("real","Abstand der Häuser",36,{unit:"m",wrong:"4 cm stehen für 32 m. Jetzt fehlt noch der halbe Zentimeter."})],
    hint:"Halbiere die Angabe für einen Zentimeter und ergänze diesen halben Schritt.",
    solution:"4 · 8 m + ½ · 8 m = 32 m + 4 m = 36 m. Die Rechnung ist proportional, weil der Maßstab überall gleich ist.",
    transfer:"Damit kannst du vor der Konstruktion Längen in die Zeichnung übertragen. Gleich lange Wege bleiben im selben Maßstab gleich lang. So ist ein Zirkelkreis auch auf dem Plan eine Menge gleich weit entfernter Orte.",
    picture:pairTable([["Plan in cm",1,4,4.5],["Ort in m",8,32,36]],{arrows:["· 4,5","· 4,5"],start:"1 cm entspricht 8 m",finish:"4,5 · 8 m = 36 m",
      alt:"Der Plan übersetzt einen Zentimeter in acht Meter. Vier Zentimeter ergeben 32 Meter.",
      explain:"Vier und ein halber Zentimeter auf dem Plan entsprechen 36 Metern vor Ort.",paper:"linen",key:205})
  },
  "7J/V9":{
    source:"mv09",goal:"Den mittleren Rang bestimmen",
    task:"An fünf Tagen sammelt ein Regenmesser 8, 2, 12, 0 und 4 mm. Welcher Wert ist der Median? Jeder Tag zählt gleich viel.",
    fields:[number("median","Median",4,{unit:"mm",wrong:v=>["5,2","5.2"].includes(v)?"Das ist der Mittelwert. Gesucht ist hier der Wert am mittleren Rang.":"Sortiere nach Regenmenge. Ein trockener Tag zählt als Messung mit 0 mm."})],
    hint:"Bringe die fünf Werte in aufsteigende Reihenfolge. Streiche den kleinsten und den größten Wert gemeinsam, bis nur einer übrig bleibt.",
    solution:"Geordnet sind es 0, 2, 4, 8, 12. Der dritte Wert ist 4 mm. Der Mittelwert wäre 26 mm : 5 = 5,2 mm.",
    transfer:"Wenn der höchste Wert von 12 auf 42 mm steigt, bleibt der dritte Wert bei 4 mm. Die Summe wächst aber um 30 mm. In 7J entscheidest du, welche Mitte deine Frage beantwortet.",
    picture:unfold({body:361,develop:4.7,paper:"tide",start:"fünf Tage",finish:"Median = 4 mm",
      alt:"In Zeitfolge 8, 2, 12, 0 und 4 Millimeter Niederschlag.",
      explain:"Wert und zugehöriger Tag bleiben beim Ordnen zusammen. Tag E mit 4 Millimetern steht in der Mitte.",
      draw({ctx,p,progress,done}){
        orderedBars(ctx,p,[8,2,12,0,4],{max:15,step:5,sort:progress,highlight:+done,h:238,x:105,y:49,size:26});
      }})
  },
  "7J/7E":{
    source:"m07e02",goal:"Das richtige Ganze benennen",
    task:"Im Tal regnet es an 6 von 20 Messtagen. Am Hang regnet es an 9 von 30 Messtagen. Wo ist der Anteil der Regentage größer?",
    fields:[choice("share","Vergleich der beobachteten Anteile",{slope:"Am Hang",valley:"Im Tal",same:"An beiden Orten gleich"},"same",
      {wrong:"Vergleiche jeweils die Regentage mit allen Messtagen desselben Ortes. Die beiden Bezugsgrößen sind verschieden."})],
    hint:"Kürze beide Brüche so, dass im Nenner jeweils 10 steht.",
    solution:"6/20 = 3/10 und 9/30 = 3/10. Beide Anteile betragen 30 %, obwohl am Hang mehr Regentage gezählt wurden.",
    transfer:"Gleiche Anteile machen die Messreihen noch nicht automatisch vergleichbar. In 7J prüfst du auch, ob an denselben Tagen und mit denselben Regeln beobachtet wurde.",
    picture:working([[[frac(6,20),"und",frac(9,30)],"zwei Orte"],[[frac(3,10),"=",frac(3,10)],"gekürzt"],
      ["30 % = 30 %","Anteile"]],{height:405,paper:"night",alt:"Im Tal sechs von zwanzig, am Hang neun von dreißig.",
      explain:"Beide Brüche ergeben gekürzt drei Zehntel. Das sind jeweils dreißig Prozent."})
  },
  "7K/7J":{
    source:"m07j02",goal:"Beobachtung und Erwartung auseinanderhalten",
    task:"Ein Würfel zeigt bei 40 Würfen achtmal eine Sechs. Welche Aussage folgt allein aus dieser Aufzeichnung?",
    fields:[choice("claim","Gesicherte Aussage",{next:"Bei den nächsten fünf Würfen fällt eine Sechs.",frequency:"Die Sechs hatte in dieser Reihe einen Anteil von 20 %.",loaded:"Der Würfel ist sicher gezinkt."},"frequency",
      {wrong:v=>v==="next"?"Die Liste beschreibt vergangene Würfe. Sie legt keine kommenden Ergebnisse fest.":"Auch ein fairer Würfel kann in einer kurzen Reihe acht Sechsen liefern. Vergleiche die gezählte Anzahl mit der Zahl aller Versuche."})],
    hint:"Einen Anteil in der vorhandenen Liste kannst du exakt berechnen. Hast du damit auch schon eine Regel für künftige Würfe?",
    solution:"8/40 = 1/5 = 20 %. Das ist die relative Häufigkeit in diesen 40 Würfen. Über den nächsten Wurf ist damit noch nichts entschieden.",
    transfer:"In 7K kommt eine zusätzliche Annahme ins Spiel. Wenn alle sechs Seiten gleich wahrscheinlich sind, hat eine Sechs im Modell die Wahrscheinlichkeit 1/6. Messwert und Modellwert dürfen verschieden sein.",
    picture:diceRows([
      3,6,6,2,1,4,2,6,
      1,4,2,3,2,4,1,5,
      6,5,3,2,4,1,2,5,
      1,3,6,6,4,5,2,6,
      4,6,2,3,1,2,4,5
    ],6,8,{finish:[frac(8,40),"=",frac(1,5),"= 20 %"],
      alt:"Eine mögliche Aufzeichnung. In fünf Reihen mit je acht Würfen sind insgesamt acht Sechsen verteilt.",
      explain:"Nur die Reihenfolge hat sich geändert. Die acht Sechsen füllen jetzt genau eine der fünf gleich langen Reihen."})
  },
  "7K/7A":{
    source:"m07a02",goal:"Alle Teiler in einer Liste finden",
    task:"Auf sechs Karten stehen die Zahlen 1 bis 6. Welche Karten tragen einen Teiler von 12? Auch 1 und die Zahl selbst zählen als Teiler, sofern sie vorkommen.",
    fields:[multi("divisors","Wähle alle passenden Karten.",{a:"1",b:"2",c:"3",d:"4",e:"5",f:"6"},["a","b","c","d","f"],
      {wrong:"Suche zu jeder Kartenzahl eine ganze Zahl, mit der multipliziert 12 entsteht. Vergiss die 1 nicht."})],
    hint:"Schreibe 12 auf möglichst viele Arten als Produkt zweier positiver ganzer Zahlen.",
    solution:"12 = 1 · 12 = 2 · 6 = 3 · 4. Damit gehören 1, 2, 3, 4 und 6 dazu. Die 5 teilt 12 nicht ohne Rest.",
    transfer:"Eine Eigenschaft wie „teilt 12“ fasst mehrere Ergebnisse zusammen. Beim gleich wahrscheinlichen Ziehen einer der sechs Karten enthält dieses Ereignis fünf von sechs möglichen Ergebnissen.",
    picture:divisorCards(12,[1,2,3,4,5,6],{finish:"12 = 2 · 5 + 2",
      alt:"Neben jeder der sechs Karten liegen zwölf Punkte.",
      explain:"Nur bei der Fünf bleiben Punkte übrig. Zwei Fünfergruppen und zwei einzelne Punkte ergeben zwölf."})
  },
  "7L/7E":{
    source:"m07e02",goal:"Den nutzbaren Anteil ausrechnen",
    task:"Vom Dach fließen 80 l ab. Ein Sieb und die Rinne leiten im Modell 85 % davon ins Fass. Wie viel Wasser erreicht das Fass?",
    fields:[number("water","Wasser im Fass",68,{unit:"l",wrong:"85 % beziehen sich hier auf die 80 l am Dach. Der gesuchte Anteil liegt etwas unter 80 l."})],
    hint:"10 % von 80 l sind 8 l. Bilde 80 % und ergänze die Hälfte von 10 %.",
    solution:"0,85 · 80 l = 68 l. Die fehlenden 15 % entsprechen 12 l. Zusammen ergeben 68 l und 12 l wieder 80 l.",
    transfer:"Im Jahresmodell trennst du die gesamte Regenmenge über der Dachfläche von dem Wasser, das tatsächlich ins Fass gelangt. Der Faktor 0,85 verbindet hier diese beiden Größen.",
    picture:measureStrip({parts:20,filled:17,whole:"80 l vom Dach",part:done=>done?"68 l":"85 %",paper:"tide",
      alt:"Das Ganze von 80 Litern ist in zwanzig gleiche Abschnitte geteilt. Siebzehn davon sind markiert.",
      explain:"Siebzehn Zwanzigstel von achtzig Litern sind achtundsechzig Liter.",
      start:"85 % von 80 l",finish:"0,85 · 80 l = 68 l"})
  },
  "7L/7G":{
    source:"m07g02",goal:"Von der Endmenge auf die Zeit schließen",
    task:"Im Fass stehen zu Beginn 7 l. Pro Minute kommen genau 4 l dazu. Wann sind zum ersten Mal 35 l erreicht? Das Fass ist groß genug.",
    fields:[number("time","Zeit seit Beginn",7,{unit:"min",wrong:"Die ersten 7 l sind schon im Fass. Wie viele Liter müssen tatsächlich hinzukommen?"})],
    hint:"Schreibe für t Minuten die Gleichung 7 + 4t = 35. Entferne auf beiden Seiten zuerst 7.",
    solution:"7 + 4t = 35 führt zu 4t = 28, also t = 7. Die Probe 7 l + 7 · 4 l = 35 l passt.",
    transfer:"Die Gleichung beruht auf einer Annahme über den Zufluss. Wenn der Regen nach fünf Minuten aufhört, steht das Fass bei 27 l. Dann liefert dieselbe Rechnung keine passende Zeit mehr.",
    picture:working([["7 + 4t = 35","in Litern"],["4t = 28","beidseits −7"],["t = 7","beidseits : 4"]],{
      alt:"Zur Anfangsmenge 7 kommt viermal die Minutenzahl hinzu. Das ergibt 35.",
      explain:"Nach Abziehen der Anfangsmenge bleiben 28. Vier Liter pro Minute brauchen dafür sieben Minuten.",paper:"dusk"})
  },
  "7L/7J":{
    source:"m07j02",goal:"Eine Messung für die Dachfläche auswählen",
    task:"Du möchtest wissen, wie viel Regen in einer Stunde auf ein freies Dach fällt. Du hast nur die Messwerte von einem Becher im Garten. Welche Messung passt als Schätzung am besten? Alle Becher zeigen Millimeter an.",
    fields:[choice("sample","Passende Messung",{tree:"Unter einem dichten Baum in derselben Stunde.",open:"Auf freier Fläche direkt neben dem Dach in derselben Stunde.",day:"Auf freier Fläche als Summe des ganzen Tages."},"open",
      {wrong:"Prüfe zwei Bedingungen zugleich. Erreicht der Regen die Öffnung ungehindert, und stimmt das Zeitfenster?"})],
    hint:"Ein Blätterdach kann Tropfen zurückhalten oder an einer Stelle bündeln. Ein ganzer Tag kann viele unterschiedliche Stunden enthalten.",
    solution:"Die freie Fläche in der Nähe und dieselbe Stunde passen am besten. Unter dem Baum ändern Blätter den Zufluss. Aus einer Tagessumme ist die Menge einer einzelnen Stunde nicht bestimmbar.",
    transfer:"Trotz passender Messung bleibt die Annahme, dass es über der ganzen Dachfläche ähnlich regnet. In 7L gehört auch diese Grenze zur Wasserbilanz.",
    picture:openRain()
  },
  "7L/V7":{
    source:"mv07",goal:"Ein Volumen aus Schichten aufbauen",
    task:"Eine rechteckige Kiste ist innen 6 dm lang, 3 dm breit und 2 dm hoch. Wie viele Würfel mit 1 dm Kantenlänge füllen sie lückenlos?",
    fields:[number("layer","Würfel in einer Bodenschicht",18,{wrong:"Zähle Länge mal Breite. Die Höhe kommt erst für die Zahl der Schichten ins Spiel."}),
      number("volume","Würfel in der ganzen Kiste",36,{wrong:"Zwei gleich große Schichten füllen die Kiste."})],
    hint:"Beschreibe zuerst nur den Boden. Wie oft passt die Bodenschicht übereinander?",
    solution:"Eine Schicht hat 6 · 3 = 18 Würfel. Zwei Schichten haben 36 Würfel. Das sind 36 dm³ und damit 36 l.",
    transfer:"Für Regen ist die Schicht auf dem Dach viel dünner. Dieselbe Regel bleibt erhalten. Grundfläche mal Schichthöhe ergibt das Volumen, wenn alle Maße zusammenpassen.",
    picture:unfold({body:314,alt:"Eine Schachtel aus sechs mal drei mal zwei Würfeln. Die hinteren Würfel sind teilweise verdeckt.",
      explain:"Die zwei Schichten rücken auseinander. Jede enthält achtzehn Würfel.",start:"6 dm · 3 dm · 2 dm",finish:"2 · 18 dm³ = 36 dm³",
      draw({ctx,p,progress}){
        blocks(ctx,p,{x:163,y:257,cell:58,a:6,b:3,c:2,gap:progress*1.1,highlight:progress?0:-1,labels:true});
      }})
  },
  "7A/6A":{
    source:"m06a11",goal:"Entscheiden, welche Ziffern zählen",
    task:"Am Samentisch liegen 324 Sonnenblumenkerne und 325 Kürbiskerne. Eine Sorte soll in Vierertüten, die andere in Tüten zu 25 Stück. Alle Tüten sollen voll werden. Welche Aufteilung klappt ohne Rest?",
    fields:[choice("bags","Vier Stück je Tüte",{four:"Sonnenblumenkerne",other:"Kürbiskerne",none:"Keine Aufteilung geht auf."},"four",
      {wrong:"Bilde zuerst aus jedem Hunderter volle Tüten. Probiere dann die übrigen 24 und 25 Kerne."}),
      choice("test","Weshalb genügen für beide Tütengrößen die letzten zwei Ziffern?",{last:"Nur gerade Zahlen sind teilbar.",hundred:"Jeder Hunderter geht bei beiden Größen auf.",all:"Das klappt bei allen Tütengrößen unter hundert."},"hundred",
        {wrong:"Probiere den Gedanken mit Dreiertüten. Was bleibt bei hundert Kernen übrig?"})],
    hint:"100 = 4 · 25. Deshalb kannst du alle vollen Hunderter zuerst beiseitelegen.",
    solution:"Jeder Hunderter füllt 25 Vierertüten oder vier Tüten zu 25 Stück. 24 Sonnenblumenkerne füllen noch sechs Vierertüten. Die 25 Kürbiskerne füllen genau eine große Tüte. Insgesamt sind es 81 kleine und 13 große Tüten.",
    transfer:"In 7A begründest du solche Regeln für beliebig große Zahlen. Auch ein Tausender besteht nur aus vollen Hundertern. Bei Dreiertüten geht der Trick schief, weil schon der erste Hunderter einen Rest lässt.",
    picture:unfold({paper:"meadow",body:343,develop:3.9,start:"Je 4 oder je 25?",finish:"324 = 81 · 4       325 = 13 · 25",size:35,
      alt:"Oben liegen drei Hunderterfelder und 24 Kerne, unten drei Hunderterfelder und 25 Kerne.",
      explain:"Die Hunderter zerfallen oben in Quadrate mit je vier und unten mit je 25 Kernen. Auch die beiden Reste passen genau.",
      draw({ctx,p,progress}){
        for(let i=0;i<2;i++){
          const y=92+161*i,d=i?5:2,ink=i?p.other:p.mark;
          for(let j=0;j<4;j++){
            const x=89+142*j,w=j<3?10:i?5:6,h=j<3?10:i?5:4;
            const reveal=clamp(5*progress-j*.82-i*.79);
            for(let a=0;a<w;a+=d)for(let b=0;b<h;b+=d){
              const pitch=11+reveal*3/d;
              const u=x+(a-w/2)*pitch,v=y+(b-h/2)*pitch;
              group(ctx,{opacity:reveal},()=>box(ctx,u+1,v+1,d*pitch-2,d*pitch-2,p.soft,4,ink));
              for(let k=0;k<d;k++)for(let l=0;l<d;l++)dot(ctx,u+(k+.5)*pitch,v+(l+.5)*pitch,3.55,p.ink);
            }
          }
          label(ctx,i?"325":"324",652,y,{size:41,color:ink,weight:570});
        }
      }})
  },
  "7B/6B":{
    source:"m06b02",goal:"Zwei Stücke mit verschiedenen Ganzen vergleichen",
    task:"Ein 16 cm langer Papierstreifen ist zu drei Vierteln gefärbt. Auf einem zweiten Streifen sind es zwei Drittel von 18 cm. Wie viele Zentimeter sind jeweils gefärbt?",
    fields:[number("first","Erster Farbstreifen",12,{unit:"cm",wrong:"Teile 16 cm in vier gleiche Längen. Drei davon sind gefärbt."}),
      number("second","Zweiter Farbstreifen",12,{unit:"cm",wrong:"Ein Drittel von 18 cm misst mehr als ein Viertel von 16 cm. Nimm zwei der größeren Stücke."})],
    hint:"Markiere auf demselben Lineal die Enden beider Streifen. Wo liegt eine Teilstrecke auf jedem Streifen?",
    solution:"16 : 4 = 4 und 18 : 3 = 6. Dreimal 4 cm und zweimal 6 cm ergeben beide 12 cm. Ein kleinerer Anteil eines längeren Streifens kann also genauso lang sein.",
    transfer:"Beim Messbecher musst du entscheiden, ob ein Bruchteil zur ganzen Kanne oder zu einem Liter gehört. Das ist derselbe Unterschied wie zwischen dem ganzen Streifen und einem Zentimeter.",
    picture:unfold({paper:"linen",body:306,develop:3.1,start:"Drei Viertel und zwei Drittel",finish:"3 · 4 cm = 2 · 6 cm = 12 cm",size:36,
      alt:"Zwei Streifen beginnen an derselben Kante. Der 16 cm lange hat vier Teile, der 18 cm lange drei.",
      explain:"Die drei gefärbten Viertel des oberen und die zwei gefärbten Drittel des unteren Streifens enden auf derselben Linie bei 12 cm.",
      draw({ctx,p,progress}){
        for(let j=0;j<2;j++){
          const y=j?219:71,n=j?18:16;
          label(ctx,n+" cm",74+n*17,y-30,{color:p.ink,size:31});
          strip(ctx,p,{x:74,y,unit:n*34,parts:j?3:4,amount:clamp(2*progress-j*.75)*12/n,paint:j?p.other:p.mark});
        }
        group(ctx,{opacity:8*progress-7},()=>line(ctx,[[482,61],[482,292]],p.ink,3,[6,7]));
      }})
  },
  "7C/6F":{
    source:"m06f04",goal:"Den Startwert aus einer Änderung finden",
    task:"An einem Morgen steigt die Temperatur am See um 4 Grad. Mittags zeigt das Thermometer 2,5 °C. Welche Temperatur hatte es morgens?",
    fields:[number("start","Morgentemperatur","-1.5",{unit:"°C",wrong:"Prüfe deine Zahl vorwärts. Wenn du vier Grad dazugibst, musst du bei 2,5 °C landen."})],
    hint:"Gehe vom Mittag zurück. Mit den ersten 2,5 Grad erreichst du die Null. Wie weit musst du noch gehen?",
    solution:"Vom Mittag aus geht es 4 Grad zurück. Zuerst 2,5 Grad bis null, dann noch 1,5 Grad nach links. Morgens waren es −1,5 °C. Die Probe stimmt, denn −1,5 + 4 = 2,5.",
    transfer:"Auf dem Rückweg ist die Änderung negativ. Die Zahl am Ende kann dabei positiv oder negativ sein. In 7C unterscheidest du den Ort auf der Zahlengeraden von der Richtung eines Schrittes.",
    picture:unfold({paper:"tide",body:299,develop:3.6,start:"? + 4 = 2,5",finish:"2,5 − 4 = −1,5",
      alt:"Die Mittagsmarke steht auf der Temperaturskala genau zwischen zwei und drei Grad.",
      explain:"Vom Mittag bei 2,5 geht es um 4 nach links bis −1,5. Der Vorwärtspfeil geht von dort zum Mittag zurück.",
      draw({ctx,p,progress}){
        const y=149,at=baseline(ctx,p,{from:-3,to:4,y,size:29});
        if(progress>0)walk(ctx,p,at,{a:2.5,b:-1.5,y,lane:71,color:p.mark,progress:clamp(1.7*progress)});
        if(progress>.6)walk(ctx,p,at,{a:-1.5,b:2.5,y,lane:229,color:p.other,progress:clamp((progress-.6)*2.5)});
        dot(ctx,at(2.5),y,10,p.other,p.paper,2);
        if(!progress)label(ctx,"2,5 °C",at(2.5),78,{color:p.ink,size:38});
      }})
  },
  "7D/6G":{
    source:"m06g05",goal:"Den gleichen Vorrat anders verteilen",
    task:"Für sechs Futterstellen reichen die Körner genau zwölf Tage. Jetzt kommen drei Stellen dazu. Jede erhält weiterhin dieselbe Tagesportion. Wie lange reicht derselbe volle Vorrat für alle neun?",
    fields:[number("days","Tage mit neun Futterstellen",8,{unit:"Tage",wrong:raw=>raw==="18"?
      "Für mehr Stellen verbrauchst du jeden Tag mehr. Kann dann derselbe Vorrat länger reichen?":"Zähle alle Tagesportionen im Vorrat. Wie viele davon werden jetzt an einem Tag verbraucht?"}),
      choice("fixed","Was bleibt gleich?",{each:"Der Verbrauch aller Stellen pro Tag.",sum:"Die Summe aus Tagen und Stellen.",product:"Tage mal Anzahl der Stellen."},"product",
        {wrong:"Eine Portion versorgt genau eine Stelle an einem Tag. Welche Rechnung zählt die Portionen im ganzen Vorrat?"})],
    hint:"Male für jeden der zwölf Tage sechs Punkte. Kreise danach immer neun Punkte für einen neuen Tag ein.",
    solution:"Der Vorrat umfasst 6 · 12 = 72 Portionen. Neun Stellen verbrauchen neun am Tag. Damit reicht er 72 : 9 = 8 Tage. Kontrolliere mit 9 · 8 = 72.",
    transfer:"In 7D unterscheidest du zwei Geschichten. Bleibt die Dauer fest, brauchst du für mehr Stellen mehr Futter. Bleibt dagegen der Vorrat fest, verkürzt sich die Dauer.",
    picture:pairTable([["Stellen",6,9],["Tage",12,8]],{arrows:["· 1,5",": 1,5"],paper:"meadow",
      start:"6 · 12 = 9 · ?",finish:"6 · 12 = 9 · 8 = 72",
      alt:"Zu sechs Stellen gehören zwölf Tage. Nebenan ist die Dauer für neun Stellen offen.",
      explain:"Die Stellenzahl wird mit 1,5 multipliziert und die Dauer durch 1,5 geteilt. Die 72 Portionen bleiben erhalten."})
  },
  "7E/6E":{
    source:"m06e02",goal:"Den Platz der Null lesen",
    task:"Auf zwei Saatpäckchen steht der Anteil roter Blüten als Dezimalzahl. Auf A steht 0,07 und auf B steht 0,70. Wie viele von jeweils hundert Blüten sind damit gemeint?",
    fields:[number("small","Bei A",7,{unit:"von 100",wrong:"Bei 0,07 stehen an der ersten Stelle hinter dem Komma keine Zehntel. Wie viele Hundertstel sind es?"}),
      number("large","Bei B",70,{unit:"von 100",wrong:"Wie viele Hundertstel stecken in einem Zehntel? Zähle sie für alle sieben Zehntel."})],
    hint:"Zeichne zwei Quadrate mit jeweils zehn mal zehn Kästchen. Ein Kästchen ist ein Hundertstel, eine ganze Zeile ein Zehntel.",
    solution:"0,07 bedeutet sieben Hundertstel. 0,70 bedeutet sieben Zehntel, also siebzig Hundertstel. Auf der zweiten Fläche sind zehnmal so viele Felder gefärbt.",
    transfer:"Die Prozentangabe benennt den Anteil in Hundertsteln. Das sind hier 7 % und 70 %. Eine Null rechts an 0,7 anzuhängen verändert die Zahl nicht. Die Null zwischen Komma und 7 verändert sie sehr wohl.",
    picture:unfold({paper:"linen",body:343,develop:3.4,start:"Wie viele von hundert?",finish:"0,07 = 7 %       0,70 = 70 %",
      alt:"Zwei gleich große Quadrate aus hundert Kästchen. Beim einen steht 0,07 und beim anderen 0,70.",
      explain:"Bei 0,07 sind sieben einzelne Kästchen gefärbt. Bei 0,70 sind sieben ganze Reihen zu je zehn Kästchen gefärbt.",
      draw({ctx,p,progress}){
        for(let i=0;i<2;i++){
          const x=i?535:225;
          label(ctx,i?"B · 0,70":"A · 0,07",x,41,{size:35,color:p.ink});
          for(let n=0;n<100;n++){
            const row=Math.floor(n/10),col=n%10,u=x+25*(col-5),v=83+25*row;
            box(ctx,u,v,22,22,p.soft,3,p.ink);
            const k=i?row:n;
            if(k<7)group(ctx,{opacity:clamp(7.5*progress-k)},()=>box(ctx,u,v,22,22,p.mark,3,p.ink));
          }
        }
      }})
  },
  "7F/6C":{
    source:"m06c02",goal:"Gleiche Einheiten zusammenfassen",
    task:"Für einen kleinen Rahmen brauchst du eine Leiste von 3/8 m und eine von 2/8 m. Die Stücke liegen zuerst an den beiden Enden des Meterbands. Lege sie in Gedanken links aneinander. Wie viel Holz ist das ohne Verschnitt? Was darfst du in der Summe zusammenzählen?",
    fields:[number("length","Gesamtlänge","5/8",{unit:"m",wrong:"Lege beide Längen auf dieselbe Meterskala. Wie viele Achtel lang sind sie zusammen?"}),
      choice("piece","Welche Größe hat vor und nach dem Zusammenlegen denselben Wert?",{count:"Der Abstand zwischen den äußeren Enden.",unit:"Die Länge eines Achtelmeters.",part:"Der freie Platz zwischen den Leisten."},"unit",
        {wrong:"Stelle dir eine Handvoll gleich langer Bausteine vor. Werden sie kürzer, wenn du mehr davon nimmst?"})],
    hint:"Sprich die Rechnung aus. Drei Achtelmeter und zwei Achtelmeter. Welches Wort nennst du zweimal?",
    solution:"Du zählst drei und zwei Stücke derselben Länge. Zusammen sind das fünf Achtelmeter. Der Nenner 8 nennt die Einteilung des Meters. Er bleibt gleich.",
    transfer:"Setze jetzt für die Länge eines Stücks den Buchstaben x ein. Aus 3x + 2x wird 5x, auch wenn jedes Stück diesmal 7 cm misst. Bei 3x + 2y fehlt die Gewissheit, dass alle Stücke gleich lang sind.",
    picture:unfold({paper:"dusk",body:253,foot:118,develop:3.6,
      start:[frac(3,8),"+",frac(2,8)],finish:["(3 + 2) · ",frac(1,8)," = ",frac(5,8)],
      alt:"Auf einem Meterband liegen drei Achtelmeter links und zwei rechts. Drei Abschnitte dazwischen sind frei.",
      explain:"Die beiden rechten Stücke rücken an die drei linken heran. Die fünf Stücke bedecken zusammen fünf der acht Abschnitte.",
      draw({ctx,p,progress}){
        label(ctx,"1 m",380,39,{color:p.ink,size:34});
        strip(ctx,p,{x:60,y:154,unit:640,parts:8,height:63});
        for(let j=0;j<5;j++){
          const x=60+(j<3?j:j+3*(1-progress))*80;
          box(ctx,x+2,83,76,59,j<3?p.other:p.mark,6,p.ink);
        }
      }})
  },
  "7G/6D":{
    source:"m06d08",goal:"Zwei Entnahmen rückgängig machen",
    task:"Am Morgen nimmst du ein Viertel der Äpfel aus einer Kiste. Am Mittag nimmst du ein Drittel der übrigen Äpfel heraus. Jetzt sind noch 18 da. Wie viele waren vor jeder Entnahme in der Kiste?",
    fields:[number("noon","Kurz vor der zweiten Entnahme",27,{unit:"Äpfel",wrong:"Wenn ein Drittel herauskommt, bleiben zwei Drittel. Wie viele Äpfel bilden also ein Drittel?"}),
      number("first","Ganz am Anfang",36,{unit:"Äpfel",wrong:"Vor der zweiten Entnahme sind noch drei Viertel der ersten Menge da. Ergänze das vierte Viertel."})],
    hint:"Gehe vom letzten Stand aus zurück. Die 18 Äpfel sind zwei Drittel der Mittagsmenge. Wie groß ist eines dieser Drittel?",
    solution:"Zwei Drittel sind 18 Äpfel. Ein Drittel sind neun, also waren es mittags 27. Diese 27 waren drei Viertel der ersten Menge. Ein Viertel waren neun, also waren anfangs 36 Äpfel da.",
    transfer:"Mit x für die erste Menge kannst du die beiden Schritte in einer Gleichung festhalten. Es bleiben 2/3 · 3/4 · x = 18. Beim Rückwärtsrechnen beginnst du mit der letzten Änderung.",
    picture:unfold({paper:"meadow",body:319,develop:4.7,rest:2,start:"Was kam mittags aus der Kiste?",finish:["36 · ",frac(3,4)," · ",frac(2,3)," = 18"],size:40,foot:113,
      alt:"Zwei Kästchen enthalten zusammen die 18 Äpfel, die jetzt noch in der Kiste liegen.",
      explain:"Zu den beiden Kästchen mit 18 Äpfeln kommt eines mit neun für die Mittagsentnahme. Mit den neun vom Morgen waren es anfangs 36.",
      draw({ctx,p,progress,done}){
        const noon=clamp(2.5*progress),first=clamp(2.5*progress-1.42);
        for(let i=0;i<4;i++){
          const x=66+159*i,t=i<2?1:i===2?noon:first;
          group(ctx,{opacity:t,y:30*(1-t)},()=>{
            box(ctx,x,88,149,150,i<2?"#f3d9a1":"#ffefcc",15,p.ink);
            for(let k=0;k<9;k++){
              const u=x+34+40*(k%3),v=125+40*Math.floor(k/3);
              apple(ctx,u,v,15,37+9*i+k);
            }
          });
        }
        label(ctx,"Rest · 18",220,44,{size:31,color:p.ink});
        if(noon===1)label(ctx,"+ 9",459,44,{size:33,color:p.mark});
        if(first===1)label(ctx,"+ 9",618,44,{size:33,color:p.mark});
        label(ctx,done?"Anfang · 36":noon===1?"Vor Mittag · 27":"Vor Mittag · ?",380,282,{color:p.ink,size:36});
      }})
  },
  "7H/6H":{
    source:"m06h09",goal:"Eine Faltkante im Winkel finden",
    task:"Zwei Adern eines Blattes beginnen am selben Punkt und bilden einen Winkel von 76°. Du faltest das Blatt durch diesen Punkt, sodass die Adern genau aufeinanderliegen. Wie groß ist der Winkel zwischen der Falte im Inneren und der rechten Ader?",
    fields:[number("angle","Winkel an der Faltkante",38,{unit:"°",wrong:"Stelle dir die beiden Teile nach dem Falten vor. Wie groß sind zwei gleiche Winkel zusammen?"}),
      choice("why","Was begründet deine Rechnung?",{shape:"Alle Blätter sind symmetrisch.",fold:"Die Falte bleibt fest und die beiden Winkel decken sich.",vertical:"Die Falte steht senkrecht auf der rechten Ader."},"fold",
        {wrong:"Das Blatt darf einen ganz unregelmäßigen Rand haben. Verfolge nur die beiden Adern und die Falte."})],
    hint:"Ein Teilwinkel klappt genau auf den anderen. Wie viel Grad muss jeder haben, damit sie zusammen 76° bilden?",
    solution:"Beim Falten kommt die linke Ader auf der rechten zu liegen. Die Faltkante selbst bleibt fest. Deshalb sind beide Teilwinkel gleich groß. 76° : 2 = 38°. Die Falte im Winkel heißt Winkelhalbierende.",
    transfer:"Dass sich zwei Winkel decken, begründet ihre Gleichheit ohne Ablesen am Geodreieck. Mit derselben Idee kannst du in 7H prüfen, wann sich sogar zwei ganze Dreiecke zur Deckung bringen lassen.",
    picture:unfold({paper:"meadow",body:333,start:"76°",finish:"38° + 38° = 76°",develop:4.2,
      alt:"Zwei Adern bilden ein V mit einem Winkel von 76 Grad. Die Faltkante ist gesucht.",
      explain:"Die Faltkante in der Mitte teilt den Winkel in zweimal 38 Grad. Beim Falten fällt die linke Ader auf die rechte.",
      draw({ctx,p,progress,done}){
        const o=[380,293],a=polar(o,304,rad(-128)),b=polar(o,304,rad(-52)),m=[380,26];
        const angle=Math.PI*clamp((progress-.14)*1.75);
        line(ctx,[a,o,b],p.ink,5);
        if(!progress)wedge(ctx,p,a,o,b,{r:116,ink:p.other,text:"76°",size:40,offset:50});
        else{
          line(ctx,[m,o],p.ink,3,[10,7]);
          wedge(ctx,p,m,o,b,{r:116,ink:p.other,text:done?"38°":"",size:35,offset:70});
          wedge(ctx,p,a,o,m,{r:116,ink:p.mark,text:done?"38°":"",size:35,offset:70});
          group(ctx,{x:380,sx:Math.cos(angle),opacity:1-clamp(6*progress-5)},()=>{
            polygon(ctx,[[a[0]-380,a[1]],[0,o[1]],[0,a[1]]],"#a94b2430");
            line(ctx,[[a[0]-380,a[1]],[0,o[1]]],p.mark,7);
          });
        }
        dot(ctx,...o,7,p.ink);
      }})
  },
  "7I/6I":{
    source:"m06i05",goal:"Bestimmen, was die Fläche offenlässt",
    task:"Die Grundseite eines dreieckigen Segels ist 8 m lang. Es hat 12 m² Fläche. Die Spitze liegt in der Zeichnung oberhalb der Grundseite. Wie hoch ist das Segel? Ist damit seine Form festgelegt?",
    fields:[number("height","Senkrechte Höhe",3,{unit:"m",wrong:"Zwei gleiche Dreiecke bilden ein Parallelogramm. Wie groß ist dessen Fläche und welche Höhe gehört dazu?"}),
      choice("tip","Mögliche Spitzen",{only:"Nur eine, genau über der Mitte.",ends:"Nur zwei, über den Endpunkten.",line:"Alle Punkte auf einer passenden Parallelen."},"line",
        {wrong:"Schiebe die Spitze ein kleines Stück seitwärts, ohne sie höher oder tiefer zu setzen. Welche Zahl in der Flächenrechnung ändert sich?"})],
    hint:"Verdopple zuerst den Flächeninhalt. Berechne die Höhe. Zeichne dann eine Linie in dieser Höhe und probiere verschiedene Spitzen.",
    solution:"Zwei Segel zusammen haben 24 m² Fläche. Aus 8 m · Höhe = 24 m² folgt die Höhe 3 m. Über der Mitte entsteht ein gleichschenkliges Dreieck, über einem Ende ein rechtwinkliges. Beide passen.",
    transfer:"Mit einer Seitenlänge und der Fläche kannst du die Form eines Dreiecks noch nicht eindeutig festlegen. In 7I prüfst du, welche Angaben die Spitze bis auf eine Spiegelung festlegen.",
    picture:unfold({paper:"tide",body:338,develop:4.5,start:"Grundseite 8 m       Fläche 12 m²",finish:"8 m · 3 m : 2 = 12 m²",size:37,
      alt:"Ein dreieckiges Segel über einer acht Meter langen Grundseite. Der Flächeninhalt ist zwölf Quadratmeter.",
      explain:"Die Spitze gleitet drei Meter über der Grundseite seitwärts. Aus dem symmetrischen Dreieck wird ein rechtwinkliges mit unveränderter Fläche.",
      draw({ctx,p,progress}){
        const a=[108,253],b=[652,253],v=[mix(380,108,clamp((progress-.18)*1.3)),49];
        if(progress)line(ctx,[[48,49],[712,49]],p.other,3,[6,7]);
        if(progress>.2)line(ctx,[a,[380,49],b],p.other,2,[7,6]);
        group(ctx,{opacity:.19},()=>polygon(ctx,[a,b,v],p.other));
        line(ctx,[a,b,v,a],p.ink,4);
        if(progress){
          line(ctx,[v,[v[0],253]],p.mark,4,[9,5]);
          line(ctx,[[v[0]+25,253],[v[0]+25,228],[v[0],228]],p.mark,2.4);
          label(ctx,"3 m",v[0]+58,166,{color:p.ink,size:34});
        }
        dot(ctx,...v,8,p.mark);
        label(ctx,"8 m",380,299,{color:p.ink,size:35});
      }})
  },
  "7J/6J":{
    source:"m06j09",goal:"Zwei Regenmesser vergleichbar machen",
    task:"Zwei offene Kästen mit senkrechten Wänden stehen im Regen. A misst innen 10 cm mal 10 cm und sammelt 40 ml. B misst 20 cm mal 10 cm und sammelt 80 ml. Wie hoch steht das Wasser in jedem Kasten?",
    fields:[number("small","In A",4,{unit:"mm",wrong:v=>String(v).replace(",",".")==="0.4"?
      "Die 0,4 sind Zentimeter. Wie viele Millimeter sind das?":"40 ml sind 40 cm³. Teile das Volumen durch die Bodenfläche und achte dann auf die Einheit."}),
      number("wide","In B",4,{unit:"mm",wrong:"Kasten B enthält doppelt so viel Wasser, aber auch der Boden ist doppelt so groß. Prüfe mit der Höhe aus A."})],
    hint:"1 ml ist 1 cm³. Eine 1 cm hohe Schicht in Kasten A hätte 100 cm³. Wie viel davon ist tatsächlich da?",
    solution:"A hat 100 cm² Bodenfläche. 40 cm³ : 100 cm² = 0,4 cm = 4 mm. In B verteilen sich 80 cm³ auf 200 cm². Auch dort sind es 4 mm.",
    transfer:"In der Regenstatistik vergleichst du Millimeter. Die Angabe in Millilitern allein führt hier in die Irre. Bei einem schrägwandigen Auffanggefäß müsstest du die Skala an seine Form anpassen.",
    picture:unfold({paper:"tide",body:327,start:"Blick von oben",finish:"0,4 cm = 4 mm",develop:3.5,
      alt:"Von oben sieht man links ein Quadrat mit 40 ml und rechts ein doppelt so breites Rechteck mit 80 ml.",
      explain:"Eine Trennlinie teilt B in zwei gleich große Hälften mit je 40 ml. Jede der drei gleich großen Bodenflächen trägt eine vier Millimeter hohe Wasserschicht.",
      draw({ctx,p,progress,done}){
        for(let i=0;i<2;i++){
          const x=i?312:61,w=192*(i+1);
          box(ctx,x,81,w,192,"#8accc7",6,p.ink);
          label(ctx,i?"B · 200 cm²":"A · 100 cm²",x+w/2,40,{color:p.ink,size:33});
          if(!i||progress<.34)label(ctx,i?"80 ml":"40 ml",x+w/2,177,{color:p.ink,size:37,weight:570});
        }
        if(progress)line(ctx,[[504,81],[504,81+192*progress]],p.ink,3,[8,6]);
        if(done){
          for(let i=0;i<2;i++)label(ctx,"40 ml",408+192*i,177,{color:p.ink,size:37,weight:570});
          label(ctx,"Wasserhöhe jeweils 4 mm",380,309,{color:p.ink,size:33});
        }
      }})
  },
  "7K/6K":{
    source:"m06k09",goal:"Die Regel für den nächsten Zug beachten",
    task:"Zwei rote und drei helle Bohnen liegen im Beutel. Jede hat die gleiche Chance. Du ziehst eine rote. Wie groß ist die Chance auf Rot beim nächsten Zug, wenn du die Bohne zurücklegst? Und wenn du sie behältst?",
    fields:[number("replace","Mit Zurücklegen","2/5",{placeholder:"Anteil als Bruch",wrong:"Vor dem nächsten Zug liegen wieder beide roten Bohnen im Beutel. Wie viele Bohnen sind es insgesamt?"}),
      number("keep","Ohne Zurücklegen","1/4",{placeholder:"Anteil als Bruch",wrong:"Streiche die erste rote Bohne sowohl bei den roten als auch bei allen Bohnen."})],
    hint:"Zeichne den Inhalt des Beutels vor dem zweiten Zug zweimal. Markiere in jeder Zeichnung alle Bohnen, die zum Ergebnis Rot führen.",
    solution:"Mit Zurücklegen sind wieder zwei von fünf Bohnen rot. Ohne Zurücklegen bleibt eine rote neben drei hellen, also eine von vier. In beiden Fällen zählen nur die Bohnen, die gerade gezogen werden können.",
    transfer:"Ein Modell für den Zufall braucht die Spielregel. Die Angabe „zuerst Rot“ verrät ohne diese Regel noch nicht, wie viele Möglichkeiten beim zweiten Zug zur Verfügung stehen.",
    picture:unfold({paper:"dusk",body:345,foot:118,develop:4,start:"Eine rote Bohne ist gezogen",finish:["Mit ",frac(2,5),"      Ohne ",frac(1,4)],
      alt:"In zwei Varianten liegt links eine herausgenommene rote Bohne. Im Beutel sind jeweils eine rote und drei helle Bohnen.",
      explain:"Oben wandert die rote Bohne zurück. Nun sind zwei von fünf rot. Unten bleibt sie draußen und eine von vier ist rot.",
      draw({ctx,p,progress}){
        for(let i=0;i<2;i++){
          const y=i?264:96;
          label(ctx,i?"Ohne Zurücklegen":"Mit Zurücklegen",380,y-62,{color:p.ink,size:32});
          box(ctx,175,y-41,541,94,"#eabd76",32,"#fff3c9");
          box(ctx,182,y-34,527,80,"#573021",29);
          for(let j=1;j<=4;j++)bean(ctx,241+102*j,y+6,32,{light:j!==1,id:j});
          const u=i?0:progress;
          bean(ctx,mix(86,241,u),y+6-42*Math.sin(Math.PI*u),32,{light:false,id:0});
        }
      }})
  },
  "7L/6L":{
    source:"m06l03",goal:"Gleiche Mengen bei anderer Regenhöhe erkennen",
    task:"Auf ein Viertel Quadratmeter fallen 12 mm Regen. Es geht kein Wasser verloren. Wie viele Liter sind das? Wie hoch wäre dieselbe Wassermenge auf genau einem Quadratmeter?",
    fields:[number("litres","Gesammeltes Wasser",3,{unit:"l",wrong:"Auf einem ganzen Quadratmeter wären es zwölf Liter. Die Öffnung ist nur ein Viertel so groß."}),
      number("height","Höhe auf 1 m²",3,{unit:"mm",wrong:"Verteile dieselbe Menge auf die vierfache Fläche. Ein Millimeter auf einem Quadratmeter entspricht einem Liter."})],
    hint:"Zerlege die 12 mm in vier gleich hohe Schichten. Lege die vier quadratischen Schichten in Gedanken nebeneinander.",
    solution:"Auf einem Quadratmeter ergeben 12 mm Regen zwölf Liter. Auf einem Viertel der Fläche sind es drei Liter. Wenn sich diese drei Liter auf dem ganzen Quadratmeter verteilen, stehen sie 3 mm hoch.",
    transfer:"Beim Glasdach in 7L kehrt dieser Gedanke wieder. Zuerst berechnest du aus Regenhöhe und waagerechter Fläche die mögliche Wassermenge. Erst danach vergleichst du sie mit der wirklichen Lieferung ins Fass.",
    picture:unfold({paper:"dusk",body:364,develop:5.25,start:"12 mm auf ¼ m²",finish:"3 mm auf 1 m² ergeben 3 l",
      alt:"Vier gleich dicke quadratische Wasserschichten liegen übereinander. Ihre Dicke ist 30-fach vergrößert. Die obere ist golden markiert.",
      explain:"Die vier gleich großen Wasserschichten liegen als Quadrat nebeneinander. Die goldene liegt in der hinteren Ecke. Die Fläche vervierfacht sich und die Höhe sinkt auf ein Viertel.",
      draw({ctx,p,progress,done}){
        const c=orbit({center:[309,339],yaw:-.67,pitch:.48,scale:248});
        const tiles=rainStack(progress,30);
        tiles.sort((a,b)=>a.at[2]-b.at[2]||c.depth(a.at)-c.depth(b.at));
        for(const {at,size,row,col} of tiles){
          const colors=row&&col?["#c7791c","#c77b23","#ffd07b"]:["#296780","#478797","#87d0cf"];
          brick(ctx,c,at,size,{colors,edge:"#dcfcf8",width:2.1});
        }
        label(ctx,"Höhe 30-fach vergrößert",380,31,{color:p.ink,size:29});
        if(!progress||done)label(ctx,done?"3 mm":"12 mm",625,207,{color:p.ink,size:35});
      }})
  }
};
