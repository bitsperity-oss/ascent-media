import { beanBowls } from "../../../shared/math/scenes/bean-bowls.js";
import { metreBand } from "../../../shared/math/scenes/metre-band.js";
import { bentWire } from "../../../shared/math/scenes/bent-wire.js";
import { number,choice,multi } from "../../../shared/math/tasks/answer.js";
import { frac } from "../../../shared/math/view/notation.js";
import { nutPortions } from "../../../shared/math/scenes/nut-portions.js";
import { measureStrip } from "../../../shared/math/scenes/measure-strip.js";
import { fillMark } from "../../../shared/math/scenes/fill-mark.js";
import { tileBed } from "../../../shared/math/scenes/tile-bed.js";
import { missingLoad } from "../../../shared/math/scenes/missing-load.js";
import { pairTable } from "../../../shared/math/scenes/pair-table.js";

export const bridges={
  "V2/V1":{
    source:"mv01",goal:"Den Rest mitzählen",
    task:"Auf dem Tisch liegen 22 Haselnüsse. In jedes Fach passen vier. Wie viele Fächer werden ganz voll, und wie viele Nüsse bleiben danach übrig?",
    fields:[number("full","Ganz gefüllte Fächer",5,{wrong:"Sechs Fächer hätten 24 Plätze. Zähle nur die vollständig gefüllten."}),
      number("rest","Übrige Nüsse",2,{wrong:"Ziehe die Nüsse der vollen Fächer von 22 ab. Der Rest muss kleiner als vier sein."})],
    hint:"Zähle in Viererschritten. Stoppe vor dem ersten Vielfachen, das größer als 22 ist.",
    solution:"Fünf volle Fächer nehmen 5 · 4 = 20 Nüsse auf. Im letzten Fach liegen nur zwei. Die Probe 20 + 2 = 22 erfasst jede Nuss genau einmal.",
    transfer:"In V2 suchst du Fächergrößen, bei denen nichts übrig bleibt. 4 ist also kein Teiler von 22. Für Fächer mit je 2 Nüssen würde es genau aufgehen.",
    picture:nutPortions(22,4)
  },
  "V3/V1":{
    source:"mv01",goal:"Aus gleich großen Teilen das Ganze bauen",
    task:"Eine einzige lange Latte entsteht aus fünf gleich langen Stücken. Drei Stücke sind zusammen 21 cm lang. Fugen und Schnittverlust lassen wir weg. Wie lang ist die ganze Latte?",
    fields:[number("piece","Länge eines Stücks",7,{unit:"cm",wrong:"Teile 21 cm durch die Zahl der Stücke, die schon vermessen sind."}),
      number("whole","Länge aller fünf Stücke",35,{unit:"cm",wrong:"Fünfmal dasselbe Stück ergibt die gesuchte Länge."})],
    hint:"Suche zuerst die Länge, die dreimal hintereinander genau 21 cm ergibt.",
    solution:"21 : 3 = 7. Jedes Stück ist 7 cm lang. Fünf solcher Stücke messen 5 · 7 cm = 35 cm.",
    transfer:"Damit kennst du den Weg von drei Fünfteln zum Ganzen. Durch 3 kommst du zu einem Fünftel, mal 5 zu allen fünf Fünfteln.",
    picture:measureStrip({parts:5,filled:3,whole:"ganze Latte",part:"21 cm",paper:"clay",
      alt:"Fünf gleiche Stücke. Die ersten drei messen zusammen 21 Zentimeter.",
      explain:"Jedes Stück misst 7 Zentimeter. Fünf davon sind 35 Zentimeter.",
      start:"3 · ? cm = 21 cm",finish:"5 · 7 cm = 35 cm"})
  },
  "V3/V2":{
    source:"mv02",goal:"Zwei Anzahlen zugleich teilen",
    task:"Ein Beutel enthält 12 helle und 18 dunkle Bohnen. Du verteilst sie auf mehrere Schalen. In jeder Schale sollen gleich viele helle und auch gleich viele dunkle Bohnen liegen. Nichts bleibt übrig.",
    fields:[multi("divisors","Welche Anzahlen an Schalen gehen? Wähle alle.",{a:"2 Schalen",b:"3 Schalen",c:"4 Schalen",d:"6 Schalen"},["a","b","d"],
      {wrong:"Prüfe für jede Schalenanzahl beide Farben einzeln. Geht die Division bei beiden ohne Rest auf?"})],
    hint:"Vier Schalen könnten je drei helle Bohnen bekommen. Was passiert mit den dunklen?",
    solution:"2, 3 und 6 teilen sowohl 12 als auch 18. Bei vier Schalen bleiben zwei dunkle Bohnen übrig. Bei sechs Schalen erhält jede zwei helle und drei dunkle.",
    transfer:"Das Verhältnis bleibt beim Aufteilen gleich. Aus 12 zu 18 wird 2 zu 3. In V3 kürzt du auf dieselbe Weise den Bruch 12/18 zu 2/3.",
    picture:beanBowls(12,18,6)
  },
  "V4/V3":{
    source:"mv03",goal:"Die Teilung wechseln, die Menge behalten",
    task:"Drei Viertel eines Beetes sind gesät. Du halbierst jedes Viertel der Länge nach. Wie viele Achtel des Beetes sind jetzt gesät?",
    fields:[number("pieces","Anzahl der gesäten Achtel",6,{wrong:"Ein Viertel zerfällt in zwei Achtel. Beginne bei den drei gesäten Vierteln."})],
    hint:"Zeichne den neuen Strich in jedes alte Feld. Gesät wird dabei nichts.",
    solution:"Aus drei von vier Streifen werden sechs von acht. 3/4 und 6/8 bezeichnen dieselbe Fläche im selben Beet.",
    transfer:"Erst mit gleich großen Stücken kannst du Stückzahlen addieren. Käme noch 1/8 hinzu, wären es 6/8 + 1/8 = 7/8 des Beetes.",
    picture:measureStrip({parts:4,filled:3,factor:2,whole:"ein Beet",paper:"meadow",
      start:[frac(3,4),"=",frac("?",8)],alt:"Drei von vier gleich breiten Streifen sind gesät.",
      explain:"Jedes Viertel wird halbiert. Sechs von acht Streifen sind gesät."})
  },
  "V5/V1":{
    source:"mv01",goal:"Ein Hunderterbündel auflösen",
    task:"Auf einer Rolle liegen drei ganze Meter Band und weitere 7 cm. Ein Meter hat 100 cm. Wie viele Zentimeter sind das insgesamt?",
    fields:[number("length","Gesamtlänge",307,{unit:"cm",wrong:v=>v==="370"?"70 cm wären sieben Zehner. Hier sind es sieben einzelne Zentimeter.":"Zerlege die Länge in ganze Hunderter und einzelne Zentimeter."})],
    hint:"Schreibe die 3 an die Hunderterstelle. Gibt es außer den ganzen Metern noch einen vollständigen Zehner?",
    solution:"3 m sind 300 cm. Dazu kommen 7 cm. In 307 zeigt die Null, dass kein weiterer Zehner dazukommt.",
    transfer:"In V5 wirst du dieselbe Länge als 3,07 m schreiben. Deshalb brauchst du den Stellenwert auf beiden Seiten des Kommas.",
    picture:metreBand(3,7)
  },
  "V5/V3":{
    source:"mv03",goal:"Einen Teil einer Größe bestimmen",
    task:"Eine Flasche fasst genau 1 l, also 1 000 ml. Sie ist zu drei Fünfteln gefüllt. Wie viel Wasser ist darin?",
    fields:[number("water","Wassermenge",600,{unit:"ml",wrong:"Wie viele Milliliter enthält erst ein Fünftel, wie viele enthalten dann drei?"})],
    hint:"Verteile 1 000 ml gleichmäßig auf fünf Gläser. Nimm davon drei.",
    solution:"Ein Fünftel entspricht 1 000 ml : 5 = 200 ml. Drei Fünftel sind 600 ml.",
    transfer:"Die Menge bleibt gleich, wenn du die Einheit wechselst. Derselbe Wasserstand heißt 3/5 l, 0,6 l oder 600 ml.",
    picture:fillMark({volume:3/5,parts:5,interval:1/5,caption:"3/5 l",reading:"600 ml",start:["1 l","=","1 000 ml"],
      finish:[frac(3,5),"·","1 000 ml","=","600 ml"],
      alt:"Ein gerades Gefäß mit fünf gleichen Abschnitten ist bis zur dritten Marke gefüllt.",
      explain:"Jeder Abschnitt umfasst 200 Milliliter. Drei zusammen fassen 600 Milliliter."})
  },
  "V6/V1":{
    source:"mv01",goal:"Eine Reihe mehrfach zählen",
    task:"Auf einer kleinen Terrasse liegen fünf Reihen mit je vier quadratischen Platten. Es gibt keine Lücken. Wie viele Platten sind es insgesamt?",
    fields:[number("tiles","Anzahl der Platten",20,{wrong:"Fünf und vier sind verschiedene Anzahlen. Addiere fünfmal eine ganze Reihe."})],
    hint:"Stelle dir eine einzige Reihe aus vier Platten vor. Wie viele Kopien dieser Reihe brauchst du?",
    solution:"4 + 4 + 4 + 4 + 4 = 5 · 4 = 20. Jede Platte gehört zu genau einer Reihe.",
    transfer:"Sind die Platten je einen Quadratmeter groß, bedecken sie 20 m². Für den Rand zählst du dagegen die äußeren Kanten.",
    picture:tileBed(4,5,{alt:"Vier Plätze nebeneinander und fünf Reihen übereinander.",
      explain:"Fünf volle Reihen mit je vier Platten ergeben 20 Platten.",start:"5 Reihen",finish:"5 · 4 = 20"})
  },
  "V6/V5":{
    source:"mv05",goal:"Vor der Subtraktion dieselbe Einheit wählen",
    task:"Ein Stück Draht ist 1 m 20 cm lang. Nach den ersten 45 cm biegst du ihn um eine Ecke. Wie viel Draht liegt noch vor dir?",
    fields:[number("wire","Restlänge",75,{unit:"cm",wrong:"Arbeite in Zentimetern. Das gerade Stück misst vor dem Biegen mehr als 100 cm."})],
    hint:"Ersetze 1 m durch 100 cm und addiere die 20 cm. Erst jetzt ziehst du 45 cm ab.",
    solution:"1 m 20 cm sind 120 cm. Nach 45 cm bleiben 120 cm − 45 cm = 75 cm.",
    transfer:"Wenn du den Draht zu einer geschlossenen Figur biegst, ist seine ganze Länge der Umfang. Die eingeschlossene Fläche hängt auch von der Form ab.",
    picture:bentWire(120,45,{start:"1 m 20 cm"})
  },
  "V7/V5":{
    source:"mv05",goal:"Eine Kante und eine Fläche unterscheiden",
    task:"Der Deckel einer Würfelschachtel ist ein Quadrat mit 1 dm Seitenlänge. Ein Dezimeter hat zehn Zentimeter. Welche Fläche hat der Deckel?",
    fields:[number("lid","Flächeninhalt",100,{unit:"cm²",wrong:"Der Umrechnungsfaktor 10 wirkt zweimal. Wie viele Quadratzentimeter passen in eine Reihe, und wie viele Reihen gibt es?"})],
    hint:"Schreibe an zwei benachbarte Kanten je 10 cm.",
    solution:"Eine Reihe umfasst zehn Quadrate von 1 cm². Zehn Reihen ergeben 100 cm². Also ist 1 dm² = 100 cm².",
    transfer:"Für den Inhalt der Schachtel kommt die Höhe hinzu. Passen zehn Schichten von je hundert Zentimeterwürfeln hinein, fasst die Schachtel 1 000 cm³.",
    picture:tileBed(10,10,{start:"1 dm = 10 cm",finish:"10 cm · 10 cm = 100 cm²",paper:"linen"})
  },
  "V7/V6":{
    source:"mv06",goal:"Den Boden einer Schachtel auslegen",
    task:"Der Boden ist innen 6 cm lang und 4 cm breit. Wie viele quadratische Plättchen mit 2 cm Seitenlänge bedecken ihn ohne Lücken oder Überlappung?",
    fields:[number("squares","Anzahl der Plättchen",6,{wrong:"24 zählt die Quadratzentimeter. Jedes Plättchen bedeckt mehrere davon."})],
    hint:"Lege 2 cm lange Kanten nacheinander an die lange Seite. Wie viele solche Reihen passen quer?",
    solution:"Entlang der 6 cm passen drei Plättchen. In der Breite sind es zwei Reihen. 3 · 2 = 6 Plättchen bedecken zusammen 6 · 4 cm² = 24 cm².",
    transfer:"Jedes Plättchen kann die Grundfläche eines Würfels mit Kantenlänge 2 cm sein. Sechs Würfel bilden dann die unterste Schicht.",
    picture:tileBed(6,4,{side:2,paper:"clay",start:"6 cm · 4 cm",finish:"3 · 2 = 6 Plättchen",
      explain:"Die sechs mal vier Zentimeter sind mit zwei Reihen aus je drei Plättchen bedeckt."})
  },
  "V8/V1":{
    source:"mv01",goal:"Zwei Rechnungen auf denselben Wert bringen",
    task:"Die beiden Waagschalen tragen gleich viel. Links liegen 17 g und 5 g. Rechts liegen 9 g und ein weiteres Gewicht. Wie schwer ist es?",
    fields:[number("mass","Masse des zweiten Gewichts rechts",13,{unit:"g",wrong:"Die 9 g gehören zur rechten Seite. Sie sind schon ein Teil der gesuchten Gesamtmasse."})],
    hint:"Rechne erst aus, wie schwer die linke Seite insgesamt ist. Ergänze dann von 9 g bis zu diesem Wert.",
    solution:"17 g + 5 g = 22 g. Die 9 g rechts brauchen noch 13 g, denn 9 g + 13 g = 22 g.",
    transfer:"Im Ausdruck 17 + 5 = 9 + □ bedeutet das Gleichheitszeichen, dass beide Terme denselben Wert haben. Die Lücke darf auf jeder Seite stehen.",
    picture:missingLoad(17,5,9,{paper:"clay"})
  },
  "V9/V3":{
    source:"mv03",goal:"Zur Anzahl das passende Ganze finden",
    task:"Bei einer Zählung sind drei der zwölf beobachteten Vögel Amseln. Welcher Bruch beschreibt den Anteil der Amseln an allen beobachteten Vögeln?",
    fields:[choice("part","Anteil",{rest:"3/9",all:"3/12",other:"9/12"},"all",
      {wrong:v=>v==="rest"?"Neun sind die übrigen Vögel. Die Amseln gehören auch zum Ganzen.":"Neun Vögel sind keine Amseln. Welche Gruppe willst du im Zähler zählen?"})],
    hint:"Der Nenner zählt alle Beobachtungen, auch die Amseln.",
    solution:"3 von 12 ergibt 3/12 = 1/4. Die übrigen neun machen zusammen 9/12 = 3/4 aus.",
    transfer:"Die Zahl 3 allein verrät noch keinen Anteil. Bei drei Amseln unter sechs Vögeln wäre die relative Häufigkeit doppelt so groß.",
    picture:measureStrip({parts:12,filled:3,whole:"12 Vögel",part:"3 Amseln",paper:"meadow",
      start:"Anteil der Amseln",finish:[frac(3,12),"=",frac(1,4)],
      alt:"Zwölf gleich breite Abschnitte stehen für alle Vögel, drei davon für Amseln.",
      explain:"Drei von zwölf entsprechen einem Viertel der gezählten Vögel."})
  },
  "V9/V5":{
    source:"mv05",goal:"Messungen vergleichbar machen",
    task:"Zwei Wege sind mit 850 m und 0,9 km angegeben. Um wie viele Meter unterscheiden sie sich?",
    fields:[number("gap","Unterschied",50,{unit:"m",wrong:"Beide Längen müssen vor dem Vergleich in Metern stehen. Ein Kilometer misst 1 000 Meter."})],
    hint:"0,9 km sind neun Zehntel eines Kilometers. Ein Zehntel eines Kilometers sind 100 m.",
    solution:"0,9 km = 900 m. Der zweite Weg ist 900 m − 850 m = 50 m länger.",
    transfer:"Auch bei Messreihen musst du zuerst eine gemeinsame Einheit wählen. Dann entspricht die Spannweite der Differenz aus größtem und kleinstem Messwert.",
    picture:pairTable([["Weg","A","B"],["Länge","850 m","900 m"]],{
      alt:"Weg A misst 850 Meter. Die Länge von B in Metern wird gesucht.",
      explain:"850 und 900 Meter unterscheiden sich um 50 Meter.",start:"Weg B misst 0,9 km",finish:"900 m − 850 m = 50 m",paper:"night"})
  }
};
