import { number,choice } from "../../../shared/math/tasks/answer.js";
import { equalGaps } from "../../../shared/math/scenes/equal-gaps.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { commonStep } from "../../../shared/math/scenes/common-step.js";
import { measureStrip } from "../../../shared/math/scenes/measure-strip.js";
import { pairTable } from "../../../shared/math/scenes/pair-table.js";
import { fillMark } from "../../../shared/math/scenes/fill-mark.js";
import { seedShares } from "../../../shared/math/scenes/seed-shares.js";
import { missingLoad } from "../../../shared/math/scenes/missing-load.js";
import { blocks } from "../../../shared/math/view/layers.js";
import { frac } from "../../../shared/math/view/notation.js";
import { box,line,dot,label } from "../../../shared/math/view/draw.js";

export const six={
  "6A/V1":{
    source:"mv01",goal:"Prüfen, ob beim Umlegen alle Bohnen da sind",
    task:"In drei Schälchen liegen je acht Bohnen. Du gibst sieben davon in einen Beutel. Wie viele Bohnen bleiben in den Schälchen zusammen?",
    fields:[number("left","Bohnen in den Schälchen",17,{wrong:"Sieben wandern in den Beutel. Nimm sie nur einmal von allen Bohnen weg."})],
    hint:"Zähle erst alle drei Schälchen zusammen. Zeichne für jedes eine Reihe mit acht Punkten.",
    solution:"Zusammen sind es 8 + 8 + 8 = 24. Nach dem Umfüllen bleiben 24 − 7 = 17 Bohnen in den Schälchen. Mit den sieben im Beutel sind es wieder 24.",
    transfer:"In der nächsten Tüte können zehn Bohnen stecken. Wer nur die Tüten zählt, muss auch wissen, wie viele jeweils darin sind.",
    picture:unfold({paper:"meadow",alt:"Drei Schälchen mit je acht Bohnen stehen neben einem leeren Beutel.",
      explain:"Sieben Bohnen aus der untersten Reihe wandern in den Beutel. In den Schälchen bleiben zweimal acht und eine einzelne Bohne.",
      start:"8 + 8 + 8 − 7",finish:"17 + 7 = 24",body:274,
      draw({ctx,p,progress}){
        box(ctx,465,170,267,78,p.soft,25,p.ink);
        for(let j=0;j<3;j++){
          box(ctx,35,26+74*j,359,65,p.soft,26,p.ink);
          for(let i=0;i<8;i++){
            const t=j===2&&i>0?progress:0;
            const x=66+42*i;
            dot(ctx,x+t*(489+36*(i-1)-x),58+74*j+3*t,13,j===2&&i>0?p.mark:p.ink);
          }
        }
        label(ctx,"Beutel",596,122,{size:31,color:p.ink});
      }})
  },
  "6B/6A":{
    source:"m06a06",goal:"Gleich große Stücke ohne Rest abteilen",
    task:"Du schneidest einen 32 cm langen Streifen in vier gleiche Stücke. Wie lang ist jedes Stück?",
    fields:[number("piece","Länge eines Stücks",8,{unit:"cm",wrong:"Lege vier Stücke deiner Länge hintereinander. Endet das letzte genau bei 32 cm?"})],
    hint:"Halbiere den Streifen und halbiere jede Hälfte noch einmal.",
    solution:"Vier Stücke von je 8 cm ergeben zusammen 32 cm. Die Rechnung 4 · 8 = 32 prüft die Teilung.",
    transfer:"Ein Stück ist ein Viertel dieses Streifens. Wie lang ein Viertel ist, hängt von der Länge des ganzen Streifens ab.",
    picture:commonStep(32,16,8,{alt:"Unter dem 32 cm langen Streifen liegt eine Hälfte von 16 cm.",
      explain:"Vier gleiche Stücke passen in den ganzen Streifen, zwei in seine Hälfte. Jedes ist 8 cm lang.",
      start:"32 cm : 4",finish:"4 · 8 cm = 32 cm"})
  },
  "6C/6B":{
    source:"m06b05",goal:"Denselben Anteil feiner einteilen",
    task:"Du hast drei von vier gleich großen Feldern bepflanzt. Jedes Feld wird halbiert. Wie viele der acht kleinen Felder sind bepflanzt?",
    fields:[number("beds","Bepflanzte kleine Felder",6,{wrong:"Auf jedem der drei bepflanzten Felder liegen nach dem Teilen zwei bepflanzte Hälften."})],
    hint:"Ziehe mitten durch jedes Feld eine Linie. An den Pflanzen selbst ändert sich nichts.",
    solution:"Aus drei bepflanzten Feldern werden sechs kleinere. Drei Viertel und sechs Achtel bezeichnen hier dieselbe Fläche.",
    transfer:"Für eine Summe kannst du ein Viertel als zwei Achtel schreiben. Dann haben alle Stücke denselben Namen.",
    picture:measureStrip({parts:4,filled:3,factor:2,whole:"ein Beet",part:done=>done?"6 kleine Felder":"3 Felder",
      alt:"Drei von vier gleich großen Teilen eines Beets sind markiert.",
      explain:"Vier neue Schnitte halbieren die vier Felder. Sechs von acht kleinen Feldern sind markiert."})
  },
  "6C/6A":{
    source:"m06a12",goal:"Eine Stücklänge finden, die bei beiden Bändern passt",
    task:"Zwei Bänder sind 18 cm und 24 cm lang. Du willst beide restlos in möglichst lange gleich große Stücke schneiden. Welche Länge wählst du?",
    fields:[number("length","Längstes gemeinsames Stück",6,{unit:"cm",wrong:"Deine Länge muss in beide Bänder ohne Rest passen. Prüfe auch das längere Band."})],
    hint:"Lege die Bänder an einem Ende bündig aufeinander. Wie viel steht über? Auch dort müssen ganze Stücke hinpassen.",
    solution:"Der Überstand ist 6 cm. Jedes gemeinsame Stück muss auch diesen Überstand teilen. Sechs Zentimeter passen dreimal in 18 und viermal in 24.",
    transfer:"Gleich lange Stücke lassen sich zusammenzählen. Bei Brüchen suchst du eine Einteilung, die auf beide Streifen passt.",
    picture:commonStep(18,24,6,{alt:"Zwei ungeschnittene Bänder mit gleichem Anfang. Das zweite ragt rechts über das erste hinaus.",
      explain:"Die Bänder sind in drei und vier Stücke zu je sechs Zentimetern geteilt. Das letzte Stück bildet den Überstand.",
      start:"18 cm   und   24 cm",finish:"3 · 6 cm   und   4 · 6 cm"})
  },
  "6D/6C":{
    source:"m06c02",goal:"Gleich lange Schritte zusammenzählen",
    task:"Dreimal gießt du einen Viertelliter in eine leere Kanne. Wie viel Wasser ist jetzt darin?",
    fields:[number("volume","Wassermenge","3/4",{unit:"l",wrong:"Jede Portion reicht von einem Strich bis zum nächsten. Zähle die Abstände und gib den Anteil als Bruch ein."})],
    hint:"Der erste Schuss endet an der ersten Viertelmarke. Wo steht das Wasser nach dem zweiten und dem dritten?",
    solution:"Ein Viertel, zwei Viertel, drei Viertel. Das sind 3/4 Liter. Die Größe eines einzelnen Schritts bleibt immer gleich.",
    transfer:"Drei gleiche Portionen lassen sich auch als 3 · 1/4 l schreiben. Gleich lernst du, was ein halber Schritt bedeutet.",
    picture:fillMark({volume:.75,capacity:1,parts:4,interval:.25,markers:[0,1],caption:"Drei Portionen",reading:"3 · ¼ l",
      start:[frac(1,4),"+",frac(1,4),"+",frac(1,4)],finish:[3,"·",frac(1,4),"=",frac(3,4)],
      alt:"Ein Gefäß mit vier gleichen Höhenabschnitten enthält drei gleich große Portionen.",
      explain:"Drei von vier Schritten sind gefüllt. Das ergibt drei Viertel eines Liters."})
  },
  "6E/6D":{
    source:"m06d02",goal:"Den Teil einer Menge bestimmen",
    task:"Ein Band ist einen Meter lang. Du markierst drei Viertel davon. Wie viele Zentimeter sind das?",
    fields:[number("cm","Markierte Länge",75,{unit:"cm",wrong:"Ein Meter sind 100 cm. Teile zuerst durch vier, bevor du drei Stücke zusammenzählst."})],
    hint:"Suche die Hälfte von 100 cm und dann die Hälfte der Hälfte.",
    solution:"Ein Viertel sind 25 cm. Drei Viertel sind dreimal so viel, also 75 cm.",
    transfer:"75 von 100 gleich großen Schritten sind 75 Hundertstel. Die kurze Schreibweise dafür ist 0,75.",
    picture:measureStrip({whole:"100 cm",parts:4,filled:3,part:done=>done?"75 cm":"?",paper:"linen",
      start:[frac(3,4),"·","100 cm"],finish:"3 · 25 cm = 75 cm",
      alt:"Ein Meter ist in vier gleich lange Stücke geteilt. Drei davon sind farbig.",
      explain:"Jedes Viertel ist 25 cm lang. Drei Viertel zusammen reichen von null bis 75 cm."})
  },
  "6F/6E":{
    source:"m06e02",goal:"Eine Strecke in Zehnteln lesen",
    task:"Zwischen 0 und 1 m liegen zehn gleich lange Abschnitte. Du gehst ab null vier davon. Wie viele Meter legst du zurück?",
    fields:[number("distance","Strecke in Metern","0.4",{unit:"m",wrong:"Ein kleiner Schritt ist ein Zehntelmeter. Das Komma steht direkt hinter den ganzen Metern."})],
    hint:"Ein Abschnitt ist 0,1 m lang. Zähle vier solche Abschnitte ab.",
    solution:"Vier Zehntelmeter sind 0,4 m. Das ist weniger als ein halber Meter.",
    transfer:"Links von der Null liegen dieselben Abstände. Ob du nach links oder rechts gehst, macht später das Vorzeichen sichtbar.",
    picture:measureStrip({parts:10,filled:4,whole:"1 m",part:done=>done?"0,4 m":"4 Schritte",
      start:"4 · 0,1 m",finish:"4 · 0,1 m = 0,4 m",
      alt:"Der Meterstreifen hat zehn gleich große Abschnitte. Vier sind markiert.",
      explain:"Die ersten vier der zehn Schritte enden bei vier Zehnteln. Das sind 0,4 m."})
  },
  "6G/6F":{
    source:"m06f09",goal:"Den fehlenden Wert rückwärts finden",
    task:"Eine Waage ist im Gleichgewicht. Links liegen 15 g und 7 g. Rechts liegen 4 g und ein Beutel. Was wiegt der Beutel?",
    fields:[number("mass","Masse des Beutels",18,{unit:"g",wrong:"Vergleiche die ganze linke Seite mit der ganzen rechten Seite. Die 4 g sind schon da."})],
    hint:"Addiere zuerst die beiden Zahlen links. Gehe von dieser Summe vier zurück.",
    solution:"Links sind es 15 g + 7 g = 22 g. Die 4 g und der Beutel ergeben auch 22 g. Der Beutel wiegt 18 g.",
    transfer:"In einer Tabelle steht manchmal nur die Gesamtmenge. Mit dem Rückweg kannst du herausfinden, wie viel zu einer Reihe gehört.",
    picture:missingLoad(15,7,4)
  },
  "6G/6D":{
    source:"m06d02",goal:"Von mehreren gleichen Portionen auf eine kommen",
    task:"Eine Mischung aus Nüssen und Rosinen wiegt 180 g. Zwei Drittel der Masse sind Nüsse. Wie schwer sind die Nüsse?",
    fields:[number("nuts","Masse der Nüsse",120,{unit:"g",wrong:"Du brauchst zwei der drei gleichen Teile. Prüfe, wie viel dann für Rosinen bleibt."})],
    hint:"Die Masse eines Drittels erhältst du durch Teilen. Wie viele dieser Teile sind Nüsse?",
    solution:"Ein Drittel von 180 g sind 60 g. Zwei Drittel sind also 120 g. Die übrigen 60 g sind Rosinen.",
    transfer:"Zu zwei gleich schweren Portionen Nüsse gehört eine Portion Rosinen. Dieses Verhältnis bleibt auch bei einer größeren Mischung gleich, wenn du das Rezept beibehältst.",
    picture:measureStrip({parts:3,filled:2,whole:"180 g",part:done=>done?"120 g":"Nüsse",paper:"meadow",
      start:[frac(2,3),"·","180 g"],finish:"2 · 60 g = 120 g",
      alt:"Zwei von drei gleich schweren Portionen der 180 Gramm schweren Mischung sind markiert.",
      explain:"Die markierten Portionen wiegen zusammen 120 Gramm. Für die dritte bleiben 60 Gramm."})
  },
  "6H/6F":{
    source:"m06f03",goal:"Links und rechts denselben Abstand abtragen",
    task:"Ein Kiesel liegt auf der Zahlengeraden bei 4. Wo liegt ein zweiter Kiesel auf der anderen Seite der Null mit demselben Abstand zur Null?",
    fields:[number("mirror","Ort des zweiten Kiesels",-4,{wrong:"Eine Entfernung hat kein Minuszeichen. Ein Ort links von der Null hat eins."})],
    hint:"Beginne bei null und gehe vier Schritte nach links.",
    solution:"Die Zahl −4 liegt vier Schritte links von null. Bei 4 und bei −4 ist der Abstand zur Null genau vier.",
    transfer:"Eine Spiegelachse liegt in der Mitte zwischen einem Punkt und seinem Spiegelbild. Gemessen wird senkrecht zur Achse.",
    picture:equalGaps(0,4)
  },
  "6H/6G":{
    source:"m06g07",goal:"Die Einheit eines Plans ablesen",
    task:"Auf einer Wanderkarte stehen 2 cm für 60 m. Ein Steg ist in der Zeichnung 3 cm lang. Wie lang ist der Steg in Wirklichkeit?",
    fields:[number("jetty","Länge des Stegs",90,{unit:"m",wrong:"Die 60 m stehen für zwei Zentimeter. Wie viel ist ein Zentimeter wert?"})],
    hint:"Ergänze die Länge für einen Zentimeter. Dann passen drei gleiche Stücke in den Steg.",
    solution:"Ein Zentimeter steht für 30 m. Drei Zentimeter stehen für 3 · 30 m = 90 m.",
    transfer:"Auch bei den Achsen in einem Koordinatensystem musst du zuerst herausfinden, was ein Schritt bedeutet.",
    picture:pairTable([["Plan in cm",2,1,3],["Weg in m",60,30,90]],{hidden:[[1,1],[1,2]],arrows:["· 1,5","· 1,5"],
      start:"2 cm   für   60 m",finish:"3 · 30 m = 90 m",
      alt:"Zu zwei Zentimetern gehören sechzig Meter. Die Werte für einen und drei Zentimeter fehlen.",
      explain:"Zu einem Zentimeter gehören dreißig Meter und zu drei Zentimetern neunzig Meter."})
  },
  "6I/6H":{
    source:"m06h04",goal:"Die Höhe von der schrägen Seite unterscheiden",
    task:"Eine Schnur führt von der Baumspitze schräg zum Boden. Eine zweite hängt senkrecht herunter. Der Boden ist waagerecht. Welche Länge misst die Höhe?",
    fields:[choice("height","Die Höhe ist die Länge …",{side:"der schrägen Schnur",perp:"der senkrechten Schnur",both:"beider Schnüre"},"perp",
      {wrong:"Suche die Schnur, die mit dem Boden einen rechten Winkel bildet."})],
    hint:"Die kürzeste Verbindung zum Boden führt am Lot entlang.",
    solution:"Die senkrechte Schnur trifft den Boden unter einem rechten Winkel. Die schräge Schnur ist länger.",
    transfer:"Für die Fläche eines Dreiecks brauchst du genau die Höhe, die senkrecht auf der gewählten Grundseite steht.",
    picture:unfold({alt:"Vom höchsten Punkt führen zwei Strecken zu einer waagerechten Geraden.",
      explain:"An der senkrechten Strecke ist der rechte Winkel markiert. Diese Strecke misst die Höhe.",
      start:"Welche Strecke ist die Höhe?",finish:"Höhe und Boden bilden 90°",paper:"meadow",
      draw({ctx,p,progress}){
        line(ctx,[[98,214],[660,214]],p.ink,4);
        line(ctx,[[216,214],[216,43],[540,214]],p.ink,4);
        dot(ctx,216,43,9,p.mark);
        if(progress){
          line(ctx,[[216,43],[216,43+171*progress]],p.mark,7);
          line(ctx,[[216,184],[246,184],[246,214]],p.mark,3);
          dot(ctx,231,199,3,p.mark);
        }
      }})
  },
  "6I/6E":{
    source:"m06e06",goal:"Zwei Längen mit Komma multiplizieren",
    task:"Die Seiten eines rechteckigen Tuchs sind 1,5 m und 0,4 m lang. Berechne zunächst nur die Zahl 1,5 · 0,4.",
    fields:[number("product","Wert des Produkts","0.6",{wrong:"0,4 ist kleiner als eine Hälfte. Das Produkt muss kleiner als die Hälfte von 1,5 sein."})],
    hint:"Multipliziere 15 mit 4. Beide Faktoren sind dabei zehnmal so groß geworden.",
    solution:"15 · 4 = 60. Das ist hundertmal so viel wie gesucht. Das Produkt ist 60 Hundertstel, also 0,6.",
    transfer:"Mit Einheiten ergibt sich 0,6 m². Warum die kleine Zwei dazugehört, siehst du an den Reihen und Spalten des Tuchs.",
    picture:unfold({alt:"Ein Gitter hat fünfzehn Spalten und vier Reihen aus gleich großen Kästchen.",
      explain:"Sechzig Kästchen füllen die Fläche. Jedes steht für ein Hundertstel eines Quadratmeters.",
      start:"1,5 · 0,4",finish:"60 : 100 = 0,6",draw({ctx,p,progress}){
        for(let i=0;i<60;i++)box(ctx,110+36*(i%15),54+36*Math.floor(i/15),34,34,i<progress*60?p.mark:p.soft,2,p.ink);
      }})
  },
  "6J/6I":{
    source:"m06i02",goal:"Kästchen in einer Bodenschicht zählen",
    task:"Auf den Boden einer Kiste passen fünf Würfel nebeneinander und vier Reihen hintereinander. Wie viele Würfel füllen genau eine Schicht?",
    fields:[number("layer","Würfel pro Schicht",20,{wrong:"Eine Reihe hat fünf Plätze. Lege für jede Reihe noch einmal fünf dazu."})],
    hint:"Zeichne den Boden von oben. Markiere zuerst nur die vorderste Reihe.",
    solution:"Jede der vier Reihen enthält fünf Würfel. Das sind 4 · 5 = 20 Würfel in einer Schicht.",
    transfer:"In der nächsten Schicht ist wieder Platz für genauso viele Würfel. Die Höhe bestimmt, wie viele solcher Schichten übereinanderpassen.",
    picture:unfold({paper:"clay",body:274,alt:"Eine rechteckige Grundfläche ist in fünf Spalten und vier Reihen eingeteilt.",
      explain:"Die vier Reihen sind nacheinander gefüllt. Jede enthält fünf Felder, zusammen zwanzig.",
      start:"4 Reihen mit je 5 Plätzen",finish:"4 · 5 = 20",
      draw({ctx,p,progress}){
        for(let i=0;i<20;i++)box(ctx,225+62*(i%5),13+62*Math.floor(i/5),59,59,
          i<Math.floor(progress*4)*5?p.mark:p.soft,5,p.ink);
      }})
  },
  "6J/6G":{
    source:"m06g07",goal:"Vom Bauplan zur wirklichen Länge wechseln",
    task:"Eine Schachtel ist im Plan 6 cm lang und 4 cm breit gezeichnet. Jede Länge ist dort halb so groß wie in Wirklichkeit. Wie breit ist die Schachtel?",
    fields:[number("width","Wirkliche Breite",8,{unit:"cm",wrong:"Gesucht ist die Breite. Im Plan liest du dafür vier Zentimeter ab."})],
    hint:"Im Plan ist alles verkleinert. Welche Rechnung macht das Halbieren rückgängig?",
    solution:"Du musst die gezeichnete Breite verdoppeln. Die Schachtel ist 8 cm breit. Die 6 cm gehören zur Länge.",
    transfer:"Im Schrägbild kann eine Richtung verkürzt sein, während die Vorderseite ihre Größe behält. Lies die Zeichenregel, bevor du nachmisst.",
    picture:pairTable([["Plan in cm",6,4],["Echt in cm",12,8]],{paper:"dusk",
      start:"Maßstab 1 : 2",finish:"2 · 4 cm = 8 cm",
      alt:"Im Plan stehen sechs und vier Zentimeter. In Wirklichkeit gehören zwölf Zentimeter zur Sechs.",
      explain:"Die tatsächliche Breite ist doppelt so groß wie die vier Zentimeter im Plan."})
  },
  "6K/6G":{
    source:"m06g09",goal:"Verschiedene Anzahlen als Teile des Ganzen vergleichen",
    task:"Im Beet A keimen drei von vier Samen. Im Beet B keimen fünf von acht. In welchem Beet ist der Anteil größer?",
    fields:[choice("bed","Größerer Anteil",{a:"Im Beet A",b:"Im Beet B",same:"Beide sind gleich"},"a",
      {wrong:"Vergleiche gleich lange Streifen. Welcher würde weiter gefüllt, wenn beide Beete acht Samen hätten?"})],
    hint:"Verdopple im ersten Beet beide Zahlen. Der Anteil bleibt gleich.",
    solution:"Drei von vier sind sechs von acht. Das ist mehr als fünf von acht. Der Anteil ist in A größer, obwohl du in B mehr Keime zählst.",
    transfer:"Beim Vergleichen von Gruppen brauchst du beides. Wie viele sind es und wie viele waren es insgesamt?",
    picture:seedShares([[1,1,0,1],[0,1,1,1,0,1,0,1]],{start:"3 von 4   oder   5 von 8?",finish:[frac(3,4),"=",frac(6,8),">",frac(5,8)],
      alt:"Im ersten Beet haben drei von vier Samen Blätter. Im zweiten sind es fünf von acht.",
      explain:"Zwei gleich lange Leisten zeigen die Anteile. Die obere reicht einen Achtelschritt weiter."})
  },
  "6K/6I":{
    source:"m06i02",goal:"Eine Fläche in gleich große Zählfelder teilen",
    task:"Eine rechteckige Wiese ist 6 m lang und 3 m breit. Du willst immer auf einem Quadratmeter zählen. Wie viele solcher Felder bedecken die Wiese ohne Lücken?",
    fields:[number("squares","Zählfelder",18,{wrong:"Zähle alle Felder, auch die in der Mitte. In jeder Reihe müssen gleich viele liegen."})],
    hint:"Eine Reihe ist einen Meter breit und sechs Meter lang. Wie viele Reihen passen nebeneinander?",
    solution:"Drei Reihen mit je sechs Quadraten ergeben 18 Zählfelder. Jedes davon hat eine Fläche von 1 m².",
    transfer:"Du kannst aus den 18 Feldern einige für eine Zählung auslosen. So haben auch die unscheinbaren Stellen eine Chance, ausgewählt zu werden.",
    picture:unfold({paper:"meadow",body:271,alt:"Ein rechteckiges Wiesenstück ist sechs Meter lang und drei Meter breit.",
      explain:"Drei Reihen aus je sechs gleich großen Feldern bedecken die ganze Wiese.",
      start:"Ein Feld misst 1 m²",finish:"6 · 3 = 18",
      draw({ctx,p,progress}){
        box(ctx,188,60,384,192,p.soft,1,p.ink);
        for(let i=1;i<6;i++)line(ctx,[[188+64*i,60],[188+64*i,60+192*progress]],p.ink,3);
        for(let i=1;i<3;i++)line(ctx,[[188,60+64*i],[188+384*progress,60+64*i]],p.ink,3);
        label(ctx,"6 m",380,28,{size:31,color:p.ink});
        label(ctx,"3 m",137,156,{size:31,color:p.ink});
      }})
  },
  "6L/6J":{
    source:"m06j08",goal:"Eine Schicht in kleine Würfel zerlegen",
    task:"Ein Quader ist 5 cm lang, 3 cm breit und 2 cm hoch. Wie viele Würfel mit 1 cm Kantenlänge passen genau hinein?",
    fields:[number("cubes","Kleine Würfel",30,{wrong:"Fünf mal drei gibt die unterste Schicht. Welche Zahl verrät dir, wie viele Schichten du brauchst?"})],
    hint:"Zähle die Würfel in der unteren Lage und danach die Lagen.",
    solution:"Unten liegen 5 · 3 = 15 Würfel. Darüber liegen noch einmal 15. Das sind 30 Würfel oder 30 cm³.",
    transfer:"Auch Regen bildet eine Schicht. Sie ist viel dünner als ein Zentimeter. Die Rechnung mit Grundfläche und Höhe funktioniert trotzdem.",
    picture:unfold({paper:"tide",body:292,alt:"Ein Quader mit fünf Würfeln in der Länge, drei in der Tiefe und zwei in der Höhe.",
      explain:"Die beiden Lagen rücken auseinander. Auf jeder Lage sind fünfmal drei Einheitswürfel zu sehen.",
      start:"5 cm × 3 cm × 2 cm",finish:"2 · 15 cm³ = 30 cm³",
      draw({ctx,p,progress}){blocks(ctx,p,{x:182,y:267,cell:64,a:5,b:3,c:2,gap:.86*progress,highlight:progress>0?0:-1});}})
  },
  "6L/6K":{
    source:"m06k07",goal:"Wasser auf mehrere Tage gleichmäßig verteilen",
    task:"An drei Tagen fallen 2 mm, 1 mm und 6 mm Regen. Wie viel wäre das pro Tag, wenn an allen drei Tagen gleich viel fiele?",
    fields:[number("mean","Regenhöhe pro Tag",3,{unit:"mm",wrong:"Der mittlere Wert beim Sortieren ist etwas anderes. Hier sollen alle Tage gleich viel erhalten."})],
    hint:"Die Summe der Regenhöhen bleibt beim Umverteilen gleich. Finde zuerst die Summe.",
    solution:"Zusammen sind es 9 mm. Gleich verteilt sind es 9 mm : 3 = 3 mm pro Tag. Das ist der Mittelwert.",
    transfer:"Für den Vorrat ist auch die Reihenfolge wichtig. Wenn es erst am dritten Tag viel regnet, kann die Tonne vorher schon leer sein.",
    picture:unfold({paper:"tide",body:294,alt:"Für drei Tage stehen Balken bei zwei, einem und sechs Millimetern.",
      explain:"Vom höchsten Balken geht ein Millimeter zum ersten und zwei zum zweiten. Alle drei Balken zeigen jetzt drei Millimeter.",
      start:"2 mm + 1 mm + 6 mm",finish:"9 mm : 3 = 3 mm",
      draw({ctx,p,progress,done}){
        line(ctx,[[86,244],[674,244]],p.ink,3);
        for(const [i,n] of [2,1,6].entries()){
          const h=32*(n+(3-n)*progress),x=201+179*i;
          box(ctx,x-53,244-h,106,h,p.mark,3);
          label(ctx,"Tag "+(i+1),x,271,{size:30,color:p.ink});
          if(!progress||done)label(ctx,(done?3:n)+" mm",x,219-h,{size:29,color:p.ink});
        }
      }})
  }
};
