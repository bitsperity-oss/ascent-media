import { number,choice,multi,term } from "../../../shared/math/tasks/answer.js";
import { frac,pow } from "../../../shared/math/view/notation.js";
import { working } from "../../../shared/math/scenes/working.js";
import { pairTable } from "../../../shared/math/scenes/pair-table.js";
import { readAxes } from "../../../shared/math/scenes/read-axes.js";
import { glazedParts } from "../../../shared/math/scenes/glazed-parts.js";
import { measureStrip } from "../../../shared/math/scenes/measure-strip.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { mapping } from "../../../shared/math/view/mapping.js";
import { dot,line,label,group,box } from "../../../shared/math/view/draw.js";
import { spokes } from "../../../shared/math/view/loci.js";
import { arc } from "../../../shared/math/view/geometry.js";
import { compareTriangle,canvasTriangle } from "../../../shared/math/view/similarity.js";
import { pairGrid } from "../../../shared/math/view/pair-grid.js";
import { allotment } from "../../../shared/math/view/survey.js";
import { cubeScale } from "../../../shared/math/view/cube-scale.js";
import { blocks } from "../../../shared/math/view/layers.js";

import { rosette } from "../../../shared/math/material/garden-plan.js";
import { frond } from "../../../shared/math/material/botany.js";

export const eight={
  "8A/7E":{
    source:"m07e02",goal:"Den Bezug beim zweiten Schritt wechseln",
    task:"Eine Wasserfläche misst 200 m². Sie wächst erst um 10 % und schrumpft danach um 10 % der jeweils aktuellen Fläche. Wie groß ist sie am Ende?",
    fields:[number("area","Flächeninhalt am Ende",198,{unit:"m²",wrong:v=>v==="200"?"Beim zweiten Schritt beziehen sich die 10 % auf die bereits gewachsene Fläche.":"Berechne den Zuwachs aus den 200 m². Nimm die Fläche danach als neuen Grundwert."})],
    hint:"Zu Beginn sind 10 % genau 20 m². Wie viel sind 10 % nach dem ersten Schritt?",
    solution:"Der Zuwachs beträgt 20 m². Von den nun 220 m² gehen 22 m² verloren. Übrig bleiben 198 m². Gleiche Prozentsätze ergaben hier verschiedene Flächen.",
    transfer:"In 8A wird das Ergebnis jedes Schritts der Anfangswert des nächsten. Du kannst beide Schritte als Kette 200 · 1,1 · 0,9 schreiben. Der Gesamtfaktor ist 0,99.",
    picture:pairTable([["Schritt",0,1,2],["Fläche in m²",200,220,198]],{key:225,from:1,to:2,arrows:["+ 1","· 0,9"],
      start:"10 % von 220 m²",finish:"220 m² − 22 m² = 198 m²",paper:"tide",
      alt:"Zu Beginn 200 Quadratmeter, nach dem ersten Schritt 220. Die letzte Fläche fehlt.",
      explain:"Im zweiten Schritt wird die aktuelle Fläche mit 0,9 multipliziert. Es bleiben 198 Quadratmeter."})
  },
  "8A/7F":{
    source:"m07f02",goal:"Den Start eines Musters festlegen",
    task:"Am Morgen des Tages 0 stehen bereits fünf Töpfe am Fenster. Jeden weiteren Morgen kommen drei hinzu. Welcher Term gibt für jeden ganzen Tag n ab 0 die Anzahl am Morgen nach dem Dazustellen an?",
    fields:[term("growth","Anzahl am Tag n","n","5+3n",{placeholder:"Term mit n",wrong:"Teste deinen Term bei n = 0 und n = 1. Er muss zuerst 5 und dann 8 ergeben."})],
    hint:"Die fünf Töpfe am Anfang stehen nur einmal da. Die drei neuen Töpfe kommen n-mal dazu.",
    solution:"5 + 3n ergibt am Tag 0 den Wert 5, am Tag 1 den Wert 8 und am Tag 2 den Wert 11. Die 5 zählt den Anfang, 3n zählt den Zuwachs.",
    transfer:"Du kannst den Bestand direkt aus n bestimmen oder vom Vortag weiterrechnen. Die zweite Beschreibung braucht die Regel „drei mehr“ und einen Startwert.",
    picture:pairTable([["Tag",0,1,2,"n"],["Töpfe",5,8,11,"5 + 3n"]],{key:156,
      start:"jeden Tag 3 mehr",finish:"5 + 3n",paper:"meadow",
      alt:"An den Tagen 0, 1 und 2 stehen fünf, acht und elf Töpfe am Fenster.",
      explain:"Zum Anfangswert fünf kommen n Gruppen aus je drei Töpfen."})
  },
  "8B/7F":{
    source:"m07f04",goal:"Eine Klammer vollständig verteilen",
    task:"Fünf Reihen enthalten je x helle und 4 dunkle Steine. Ergänze die beiden Zahlen a und b so, dass 5(x + 4) = ax + b für jede mögliche Reihenlänge gilt.",
    fields:[number("a","Faktor a vor x",5,{wrong:"Wie oft kommt eine Gruppe aus x hellen Steinen vor?"}),
      number("b","Zahl b der dunklen Steine",20,{wrong:"Jede Reihe hat vier dunkle Steine. Auch sie werden fünfmal gezählt."})],
    hint:"Lege erst alle hellen und dann alle dunklen Steine zusammen.",
    solution:"Fünfmal x helle ergeben 5x helle, fünfmal vier dunkle ergeben 20 dunkle. Also ist 5(x + 4) = 5x + 20.",
    transfer:"In 8B kann vor der Klammer selbst eine Summe stehen. Für (x + 4)(x + 4) musst du dann zweimal verteilen und alle vier Teilprodukte berücksichtigen.",
    picture:glazedParts([6,4],[5],{widths:["x",4],areas:[["5x","20"]],start:"5 · (x + 4)",finish:"5x + 20",
      alt:"Fünf Reihen sind in zwei rechteckige Teile mit Breiten x und 4 gegliedert.",
      explain:"Die Rechtecke enthalten fünfmal x und fünfmal vier Plätze."})
  },
  "8B/V6":{
    source:"mv06",goal:"Einen Flächeninhalt zweimal bestimmen",
    task:"Ein rechteckiges Mosaik ist 8 dm breit und 5 dm hoch. Nach 6 dm Breite verläuft eine senkrechte Fuge. Welche Rechnungen liefern die gesamte Fläche in dm²?",
    fields:[multi("parts","Wähle alle passenden Rechnungen.",{a:"5 · (6 + 2)",b:"5 · 6 + 2",c:"6 · 5 + 2 · 5",d:"2 · (8 + 5)"},["a","c"],
      {wrong:"Beide Teile sind fünf Dezimeter hoch. Die Summe aller Kantenlängen beschreibt den Umfang."})],
    hint:"Berechne die Flächen links und rechts der Fuge einzeln. Prüfe danach, ob sie zusammen 8 · 5 ergeben.",
    solution:"Die Teilflächen sind 6 · 5 = 30 und 2 · 5 = 10. Das sind zusammen 40 dm². Dieselbe Fläche ergibt sich aus der gesamten Breite und Höhe.",
    transfer:"Verläuft noch eine waagerechte Fuge durch das Mosaik, entstehen vier Teilflächen. Genau das zeigt in 8B, woher die gemischten Produkte einer binomischen Formel kommen.",
    picture:glazedParts([6,2],[5],{start:"8 dm · 5 dm",finish:"30 dm² + 10 dm² = 40 dm²",
      alt:"Aufteilung eines acht mal fünf Dezimeter großen Mosaiks in zwei gleich hohe Teile.",
      explain:"Die Fläche des breiten Teils beträgt dreißig, die des schmalen zehn Quadratdezimeter.",seed:6})
  },
  "8C/7G":{
    source:"m07g02",goal:"Eine Eingabe aus der Ausgabe zurückgewinnen",
    task:"Ein Automat verdoppelt die eingegebene Zahl und addiert danach 5. Auf dem Display steht 23. Welche Zahl wurde eingegeben?",
    fields:[number("entry","Eingabe",9,{wrong:"Die letzte Aktion war +5. Mache sie rückgängig, bevor du halbierst."})],
    hint:"Schreibe 2x + 5 = 23. Für welche Zahl x stimmt die Gleichung?",
    solution:"Nach Abziehen von 5 bleiben 18. Die Hälfte ist 9. Die Probe 2 · 9 + 5 = 23 bestätigt die Eingabe.",
    transfer:"In 8C betrachtest du alle passenden Paare (x | 2x + 5) zugleich. Aus der einzelnen Lösung entsteht ein Punkt des Graphen, hier (9 | 23).",
    picture:working([["2x + 5 = 23","Ausgabe"],["2x = 18","beidseits −5"],["x = 9","halbieren"]],{
      alt:"Das Doppelte einer Zahl plus fünf ist dreiundzwanzig.",
      explain:"Erst fünf abziehen und dann durch zwei teilen. Die Eingabe war neun.",paper:"dusk"})
  },
  "8C/7D":{
    source:"m07d03",goal:"Gleichen Zuwachs von Proportionalität trennen",
    task:"Ein Fass enthält nach 0, 1 und 2 Minuten jeweils 5, 8 und 11 Liter. Können Zeit und Inhalt direkt proportional sein?",
    fields:[choice("direct","Welche Begründung passt?",{change:"Ja, es kommen immer 3 l pro Minute hinzu.",start:"Nein, bei 0 Minuten müssten es 0 l sein.",half:"Ja, denn nach einer Minute sind es weniger als nach zwei."},"start",
      {wrong:"Beim Verdoppeln der Zeit müsste sich bei direkter Proportionalität auch die Menge verdoppeln. Vergleiche 8 l und 11 l."})],
    hint:"Eine direkte Proportionalität hat die Form Menge = Faktor · Zeit. Was ergibt sich für Zeit null?",
    solution:"Bei 0 Minuten stehen schon 5 l im Fass. Auch die Probe mit doppelter Zeit scheitert. 11 l sind nicht das Doppelte von 8 l.",
    transfer:"Eine Gerade kann trotzdem passen. Unter der Annahme eines gleichmäßigen Zuflusses lautet das Modell y = 3x + 5. Die 5 legt den Start auf der senkrechten Achse fest.",
    picture:unfold({paper:"tide",body:257,start:"Minuten → Liter",finish:"0 Minuten → 5 l",
      alt:"Null Minuten sind fünf Litern, eine Minute acht und zwei Minuten elf Litern zugeordnet.",
      explain:"Die erste Zuordnung hebt den Anfangswert fünf hervor.",
      draw({ctx,p,progress}){mapping(ctx,p,{left:[0,1,2],right:[5,8,11],pairs:[[0,0],[1,1],[2,2]],top:47,bottom:209,
        time:progress?[progress,1,1]:1,accent:progress?[0]:[],inactive:progress?[1,2]:[]});}})
  },
  "8C/V6":{
    source:"mv06",goal:"Ein geordnetes Paar lesen",
    task:"Der Punkt markiert die Mitte einer Pflanze. Vom Ursprung aus zählt jeder Schritt auf der waagerechten und auf der senkrechten Achse genau einen Meter. Gib die Koordinaten in Metern an.",
    fields:[number("east","x nach rechts",5,{wrong:"Beginne mit der waagerechten Achse. Gehe vom Punkt senkrecht zu ihr hinunter."}),
      number("north","y nach oben",3,{wrong:"Die Höhe liest du links an der senkrechten Achse ab."})],
    hint:"Gehe vom Ursprung zuerst nach rechts und anschließend gerade nach oben.",
    solution:"Fünf Schritte nach rechts und drei nach oben führen zum Punkt (5 | 3). Das vertauschte Paar (3 | 5) würde einen anderen Ort bezeichnen.",
    transfer:"In einer Funktion spielt die Reihenfolge ebenfalls eine Rolle. Die erste Zahl kann die Zeit sein, die zweite der zugehörige Wasserstand. Dann können sogar die Einheiten verschieden sein.",
    picture:readAxes({x:[0,10],y:[0,4],point:[5,3],square:true,xTitle:"x in m",yTitle:"y in m",
      draw({ctx,p},g){rosette(ctx,...g.point(5,3),34,43,1);dot(ctx,...g.point(5,3),7,p.ink,p.paper,2);},
      alt:"Quadratisches Raster. Die Pflanze steht an der fünften senkrechten und dritten waagerechten Gitterlinie nach dem Ursprung.",
      explain:"Die Lote schneiden die x-Achse bei fünf und die y-Achse bei drei.",start:"(x | y)",finish:"(5 | 3)",paper:"meadow"})
  },
  "8D/8C":{
    source:"m08c03",goal:"Zwei Zuordnungen an derselben Stelle lesen",
    task:"Zwei Wasserstände in Zentimetern folgen während der ersten fünf Minuten den Regeln A(t) = 2t und B(t) = t + 3. Wie hoch stehen beide nach genau drei Minuten?",
    fields:[number("first","Höhe A nach 3 min",6,{unit:"cm",wrong:"Setze bei A die Zeit 3 ein. Der Faktor 2 verdoppelt die Zeitangabe."}),
      number("second","Höhe B nach 3 min",6,{unit:"cm",wrong:"Bei B kommt zum Anfangswert 3 noch einmal die Zahl der Minuten dazu."})],
    hint:"Ziehe gedanklich eine senkrechte Linie über der Zeit 3. Trifft sie zwei Punkte auf verschiedenen Höhen?",
    solution:"A(3) = 2 · 3 = 6 und B(3) = 3 + 3 = 6. In beiden Gefäßen steht das Wasser zur selben Zeit 6 cm hoch.",
    transfer:"Der Punkt (3 | 6) gehört beiden Graphen. In 8D ist die Zeit nicht vorgegeben. Du suchst sie dann über die Gleichung 2t = t + 3.",
    picture:readAxes({x:[0,5],y:[0,10],point:[3,6],graphs:[t=>2*t,t=>t+3],dy:2,xTitle:"Zeit in min",yTitle:"Höhe in cm",
      start:"A(t) = 2t    B(t) = t + 3",finish:"A(3) = B(3) = 6",paper:"tide",
      alt:"Die durchgezogene Gerade beginnt bei null und steigt doppelt so schnell wie die gestrichelte Gerade ab drei.",
      explain:"Beide Geraden laufen durch den Punkt mit Zeit drei und Höhe sechs."})
  },
  "8E/8C":{
    source:"m08c03",goal:"Die zulässigen Eingaben prüfen",
    task:"Ein Messgerät ordnet jedem Zeitpunkt einer Messung genau einen Wert zu. Im Protokoll stehen die Paare (1 | 4), (2 | 4), (2 | 7). Warum ist das keine Funktion der Zeit?",
    fields:[choice("function","Entscheidender Grund",{twice:"Der Wert 4 tritt bei zwei Zeiten auf.",time:"Zum Zeitpunkt 2 stehen zwei verschiedene Werte.",start:"Das Protokoll beginnt erst bei 1."},"time",
      {wrong:"Verschiedene Eingaben dürfen denselben Wert bekommen. Prüfe für jede Eingabe, wie viele Ausgaben sie hat."})],
    hint:"Schau auf die erste Zahl jedes Paars. Von welcher Zahl gehen zwei Pfeile zu verschiedenen Ergebnissen aus?",
    solution:"Dem Zeitpunkt 2 sind sowohl 4 als auch 7 zugeordnet. Damit ist der Funktionswert bei 2 nicht eindeutig festgelegt. Dass der Wert 4 zweimal vorkommt, wäre erlaubt.",
    transfer:"In 8E kann auch das andere Problem auftreten. Ein Bruchterm liefert für bestimmte Eingaben gar keinen Wert. Deshalb gehört zur Funktion die Angabe ihrer Definitionsmenge.",
    picture:unfold({paper:"night",body:250,start:"Zeit → Messwert",finish:"2 → 4    und    2 → 7",
      alt:"Von 1 führt ein Pfeil zu 4. Von 2 führen zwei Pfeile zu 4 und 7.",
      explain:"Die beiden Pfeile mit Start 2 haben unterschiedliche Ziele.",
      draw({ctx,p,progress}){mapping(ctx,p,{left:[1,2],right:[4,7],pairs:[[0,0],[1,0],[1,1]],top:60,bottom:190,
        time:progress?[1,Math.min(1,progress*2),Math.max(0,progress*2-1)]:1,accent:progress?[1,2]:[],inactive:progress?[0]:[]});}})
  },
  "8E/8B":{
    source:"m08b04",goal:"Eine Differenz als Produkt erkennen",
    task:"Du möchtest x² − 25 als Produkt schreiben. Welche Form ist für jedes x gleichwertig?",
    fields:[choice("factor","Wähle die Zerlegung.",{a:"(x − 5)²",b:"(x − 25)(x + 1)",c:"(x − 5)(x + 5)"},"c",
      {wrong:"Multipliziere aus. Bei der passenden Wahl verschwinden die beiden gemischten Produkte und der konstante Anteil ist −25."})],
    hint:"25 ist das Quadrat von 5. Suche zwei Klammern mit entgegengesetzten Vorzeichen.",
    solution:"(x − 5)(x + 5) = x² + 5x − 5x − 25 = x² − 25. Dagegen enthält (x − 5)² den zusätzlichen Term −10x und die Konstante +25.",
    transfer:"Wenn x − 5 später im Nenner steht, kannst du den gemeinsamen Faktor für x ≠ 5 kürzen. Beim verbotenen Wert 5 bleibt der ursprüngliche Bruch auch danach undefiniert.",
    picture:working([[[pow("x",2),"−",25],"Differenz"],[[pow("x",2),"−",pow(5,2)],"Quadrate"],
      ["(x − 5)(x + 5)","Produkt"]],{alt:"Vom Quadrat einer Zahl werden fünfundzwanzig abgezogen.",
      explain:"Das Ergebnis ist das Produkt aus der um fünf verkleinerten und der um fünf vergrößerten Zahl.",paper:"clay"})
  },
  "8F/8B":{
    source:"m08b02",goal:"Eine Quadratzahl zerlegen",
    task:"Ein quadratisches Beet hat die Seitenlänge 13 m. An zwei benachbarten Seiten zeichnest du nach jeweils 10 m eine Linie parallel zur anderen Seite. Welche Fläche haben die beiden nicht quadratischen Teile zusammen?",
    fields:[number("bands","Fläche beider Rechtecke",60,{unit:"m²",wrong:v=>v==="30"?"Das ist die Fläche eines Streifens. Wie viele gleich große Streifen erkennst du?":"Betrachte nur die zwei Rechtecke mit verschiedenen Seitenlängen."})],
    hint:"Die beiden Quadrate messen 10 m mal 10 m und 3 m mal 3 m. Was bleibt dazwischen?",
    solution:"Jeder Streifen misst 10 m mal 3 m. Zusammen bedecken sie 2 · 10 · 3 = 60 Quadratmeter. Mit den Quadraten ergibt sich 100 + 60 + 9 = 169.",
    transfer:"Du kennst nun eine positive Zahl, deren Quadrat 169 ist. In 8F kehrst du die Frage um und suchst zu einem vorgegebenen Flächeninhalt die passende Seitenlänge.",
    picture:glazedParts([10,3],[10,3],{start:"13 m · 13 m",finish:"2 · 30 m² = 60 m²",seed:32,
      alt:"Ein Quadrat mit Seite 13 ist waagerecht und senkrecht jeweils in 10 und 3 geteilt.",
      explain:"Zwei Streifen mit je dreißig Quadratmetern liegen zwischen den beiden Quadraten."})
  },
  "8F/7A":{
    source:"m07a02",goal:"Gerade Quadrate durch ihre Faktoren erklären",
    task:"Für eine ganze Zahl n ist n² gerade. Welche Begründung zeigt, dass dann auch n gerade sein muss?",
    fields:[choice("proof","Wähle ein vollständiges Argument.",{sample:"Bei 4² und 6² stimmt es.",odd:"Wäre n ungerade, hätten beide Faktoren n keinen Faktor 2. Dann wäre auch ihr Produkt ungerade.",halve:"Weil n² gerade ist, muss sogar n durch 4 teilbar sein."},"odd",
      {wrong:"Ein Beispiel zeigt nicht alle Fälle. Frage, ob aus zwei ungeraden Faktoren eine gerade Zahl entstehen kann."})],
    hint:"Betrachte die einzige andere Möglichkeit, nämlich n ungerade.",
    solution:"Wäre n ungerade, wäre |n| = 2k + 1 für eine ganze Zahl k ≥ 0. Dann wäre n² = (2k + 1)² = 2(2k² + 2k) + 1 ebenfalls ungerade. Das widerspricht der Voraussetzung.",
    transfer:"In 8F brauchst du genau diesen Schluss beim Beweis über √2. Aus einer Annahme über das Quadrat gewinnst du eine Aussage über die Teilbarkeit der Zahl selbst.",
    picture:glazedParts([4,1],[4,1],{widths:["2k","1"],heights:["2k","1"],areas:[["4k²","2k"],["2k","1"]],
      start:"|n| = 2k + 1",finish:"n² = 4k² + 4k + 1",
      alt:"Ein Quadrat mit ungerader Seitenlänge. Jede Seite ist in ein gerades Stück und eine Einheit zerlegt.",
      explain:"Drei Teilflächen haben gerade Flächeninhalte. Das letzte Quadrat hat den Inhalt eins. Im Bild ist k positiv, die Rechnung gilt auch für k gleich null."})
  },
  "8G/7I":{
    source:"m07i04",goal:"Den Mittelpunkt als gemeinsamen Bezug erkennen",
    task:"A und B sind die Enden eines Durchmessers von 10 cm Länge. M ist der Mittelpunkt des Kreises. C ist ein anderer Punkt auf dem Kreis. Welche Längen müssen gleich sein?",
    fields:[choice("equal","Zwingend gleiche Längen",{spokes:"MA, MB und MC",sides:"CA, CB und AB",chords:"CA und CB"},"spokes",
      {wrong:"C darf auf dem Kreis wandern. Welche Strecken beginnen alle im Mittelpunkt und enden auf der Kreislinie?"})],
    hint:"Jeder Punkt der Kreislinie ist gleich weit vom Mittelpunkt entfernt. Halbiere die Länge des Durchmessers.",
    solution:"MA = MB = MC = 5 cm. Nur für besondere Lagen von C sind auch CA und CB gleich lang.",
    transfer:"Verbinde C mit M. Die Dreiecke AMC und BMC sind beide gleichschenklig. Ihre gleichen Basiswinkel bilden den Anfang des Beweises für den Satz des Thales.",
    picture:unfold({paper:"night",body:337,alt:"Waagerechter Durchmesser AB mit Mitte M. C liegt rechts oberhalb von M auf dem Kreis.",
      explain:"Die Strecken von M zu A, B und C sind drei gleich lange Radien.",start:"AB = 10 cm",finish:"MA = MB = MC = 5 cm",
      draw({ctx,p,progress}){
        const m=[380,169],a=[238,169],b=[522,169],c=[465.2,55.4];
        arc(ctx,m,142,0,Math.PI*2,p.other,3);
        line(ctx,[a,b,c,a],p.ink,3);
        if(progress)spokes(ctx,p,m,[a,b,c],{t:progress});
        for(const [pt,txt,dx,dy] of [[a,"A",-30,0],[b,"B",30,0],[m,"M",0,31],[c,"C",24,-18]]){
          dot(ctx,...pt,6,p.ink);
          label(ctx,txt,pt[0]+dx,pt[1]+dy,{color:p.ink,size:30});
        }
      }})
  },
  "8H/7I":{
    source:"m07i02",goal:"Deckungsgleiche Segel erkennen",
    task:"Ein Dreieckssegel hat Seiten von 3 m, 4 m und 5 m. Ein zweites hat dieselben drei Längen, wird aber spiegelverkehrt aufgehängt. Kann man beide zur Deckung bringen, wenn man ein Segel auch umdrehen darf?",
    fields:[choice("sails","Welche Begründung trägt?",{shape:"Ja, drei übereinstimmende Seitenlängen legen die Form und Größe fest.",mirror:"Nein, das Spiegelbild hat andere Winkel.",area:"Ja, gleicher Flächeninhalt genügt für alle Dreiecke."},"shape",
      {wrong:"Entscheidend sind die drei vorgegebenen Seiten. Ein Flächeninhalt allein sagt wenig über die genaue Form aus."})],
    hint:"Konstruiere über einer 4 m langen Grundseite die Spitze mit zwei Kreisen. Welche Lagen der Spitze sind möglich?",
    solution:"Der Kongruenzsatz SSS gilt. Die beiden möglichen Spitzen liegen spiegelbildlich zur Grundseite. Umdrehen und Verschieben bringen die Segel zur Deckung.",
    transfer:"Wenn du stattdessen alle Seiten verdoppelst, bleiben die Winkel gleich. Die Segel sind dann ähnlich. Zur Deckung bräuchtest du zusätzlich eine Größenänderung.",
    picture:unfold({body:293,paper:"tide",start:"Seiten 3 m, 4 m, 5 m",finish:"Seite · Seite · Seite",
      alt:"Zwei spiegelbildliche Segel mit den Seitenlängen drei, vier und fünf Metern.",
      explain:"An beiden Segeln stimmen alle drei Seitenlängen überein. Die entsprechenden Winkel sind markiert.",
      draw({ctx,p,progress}){
        const s=canvasTriangle(94,232,52);
        for(const i of [0,1])compareTriangle(ctx,p,i?s.map(([x,y])=>[760-x,y]):s,{
          oceanBlue:!!i,show:[1,1,1],lengths:[4,5,3],angles:progress,r:30});
      }})
  },
  "8H/8C":{
    source:"m08c03",goal:"Eine Gerade durch den Ursprung deuten",
    task:"Jeder Meter auf einer Schnur steht für 2,5 m auf dem Boden. Der Graph zeigt die Zuordnung. Welche Bodenlänge gehört zu 4 m Schnur?",
    fields:[number("floor","Länge auf dem Boden",10,{unit:"m",wrong:"Die Zuordnung beginnt bei null. Vervierfache den Wert für einen Meter Schnur."})],
    hint:"Gehe von 4 auf der waagerechten Achse senkrecht zur Geraden. Lies die Höhe an der linken Skala ab.",
    solution:"4 · 2,5 m = 10 m. Auch das Verhältnis der zugehörigen Längen liefert wieder 10 : 4 = 2,5.",
    transfer:"Den festen Faktor überträgst du in 8H auf Abstände von einem gemeinsamen Zentrum. Bei einer positiven Streckung mit Faktor 2,5 liegt jeder Bildpunkt auf demselben Strahl wie sein Ausgangspunkt.",
    picture:readAxes({x:[0,6],y:[0,15],point:[4,10],graphs:[x=>2.5*x],dy:5,xTitle:"Schnur in m",yTitle:"Boden in m",
      start:"1 m auf der Schnur",finish:"4 · 2,5 m = 10 m",paper:"meadow",
      alt:"Gerade durch den Ursprung. Zu zwei Metern auf der Schnur gehören fünf Meter am Boden.",
      explain:"Die senkrechte Hilfslinie bei vier trifft die Gerade auf der Höhe zehn."})
  },
  "8I/7K":{
    source:"m07k04",goal:"Die Reihenfolge eines Paars festhalten",
    task:"Ein heller und ein dunkler fairer Würfel werden unabhängig geworfen. Das Paar schreibt den hellen Würfel zuerst. Wie viele geordnete Paare haben die Augensumme 5?",
    fields:[number("pairs","Anzahl der geordneten Paare",4,{wrong:v=>v==="2"?"(1 | 4) und (4 | 1) unterscheiden sich in der Farbe des Würfels mit der Eins.":"Lass den hellen Würfel die Werte 1 bis 6 durchlaufen. Welche Ergänzungen auf 5 sind möglich?"})],
    hint:"Beginne mit (1 | 4). Erhöhe die erste Zahl um eins und verringere die zweite um eins.",
    solution:"Es gehen (1 | 4), (2 | 3), (3 | 2) und (4 | 1). Eine 0 kann kein Würfel zeigen. Die vier passenden Paare unter den 36 gleich wahrscheinlichen ergeben die Wahrscheinlichkeit 4/36 = 1/9.",
    transfer:"Eine erste und eine zweite Ziehung sind ebenfalls unterscheidbar. Im Baumdiagramm entspricht jedem geordneten Paar ein Weg. Später können diese Wege verschieden wahrscheinlich sein.",
    picture:unfold({body:349,paper:"dusk",start:"hell zuerst · dunkel danach",finish:"4 von 36 Paaren",
      alt:"Sechs Zeilen für den hellen und sechs Spalten für den dunklen Würfel. Jede Zelle steht für ein Paar.",
      explain:"Vier Felder erfüllen die Bedingung, von der Zeile eins und Spalte vier bis zur Zeile vier und Spalte eins.",
      draw({ctx,p,progress}){
        const values=[1,2,3,4,5,6];
        pairGrid({rows:values,x:247,y:49,cell:47}).paint(ctx,p,{content(a,b){
          const hit=a+b===5&&progress*4>=a;
          if(hit)dot(ctx,0,0,18,p.mark);
          else dot(ctx,0,0,4,p.other);
        }});
      }})
  },
  "8I/7B":{
    source:"m07b02",goal:"Einen Anteil von einem Anteil nehmen",
    task:"Zwei Drittel eines Beetes liegen im Schatten. Genau die Hälfte des schattigen Teils trägt Farne. Im übrigen Beet stehen keine Farne. Welcher Anteil des gesamten Beetes trägt Farne?",
    fields:[number("fern","Bruchteil des ganzen Beetes","1/3",{wrong:"Die Hälfte bezieht sich nur auf den schattigen Teil. Halbiere dessen zwei Drittel."})],
    hint:"Unterteile das ganze Beet in drei gleiche Streifen. Zwei liegen im Schatten. Wähle die Hälfte dieser beiden Streifen.",
    solution:"Die Hälfte von zwei Dritteln ist ein Drittel des ganzen Beetes. In Zahlen gilt 1/2 · 2/3 = 2/6 = 1/3.",
    transfer:"Im Baumdiagramm kannst du dieselbe Idee verwenden. Die Wahrscheinlichkeit für die zweite Bedingung bezieht sich auf den bereits erreichten Teil der Fälle.",
    picture:unfold({body:234,foot:119,paper:"meadow",start:[frac(1,2),"von",frac(2,3)],finish:[frac(1,2),"·",frac(2,3),"=",frac(1,3)],
      alt:"Zwei von drei gleich breiten Streifen liegen im Schatten. Die Hälfte der Schattenfläche trägt Farne.",
      explain:"Einer der beiden Schattenstreifen ist im Flächenmodell markiert. Er ist ein Drittel des ganzen Beetes.",
      draw({ctx,p,progress}){
        const x=86,y=43,w=196,h=111;
        for(let i=0;i<3;i++)box(ctx,x+i*w,y,w,h,i===2?p.glow:p.soft,0,p.ink);
        if(progress)group(ctx,{},()=>{
          ctx.beginPath();ctx.rect(x+2,y+2,progress*(w-4),h-4);ctx.clip();
          box(ctx,x,y,w,h,p.ink);
          for(let i=0;i<5;i++){
            frond(ctx,x-8+i*47,y+h,113,-1.3+i*.06,193+i);
            frond(ctx,x+56+i*47,y+h+9,82,-2.16,433+i);
          }
        });
        label(ctx,"Schatten",x+w,192,{size:31,color:p.ink});
        label(ctx,"Sonne",x+2.5*w,192,{size:31,color:p.ink});
      }})
  },
  "8J/7J":{
    source:"m07j02",goal:"Die Auswahl der Messorte hinterfragen",
    task:"Ein Team will die Blütenzahl pro Quadratmeter auf einer ganzen Wiese schätzen. Es untersucht zwölf Flächen direkt am schattigen Waldrand. Welche Schwäche bleibt, selbst wenn es noch zwölf Flächen am selben Rand hinzunimmt?",
    fields:[choice("bias","Wichtiger Einwand",{size:"Nur gerade Anzahlen von Messorten sind problematisch.",mean:"Eine größere Stichprobe macht die Auswahl immer repräsentativ.",site:"Die sonnige Mitte der Wiese kommt in der Auswahl weiterhin nicht vor."},"site",
      {wrong:"Prüfe, welche Teile der Wiese überhaupt eine Chance haben, in der Stichprobe aufzutauchen."})],
    hint:"Überlege, wie die Blütenzahl aussehen könnte, wenn am Waldrand andere Pflanzen wachsen als in der Mitte.",
    solution:"Weitere Messungen am Rand geben mehr Informationen über den Rand. Eine mögliche Abweichung zur sonnigen Fläche lässt sich dadurch nicht aufheben.",
    transfer:"Um zwei Wiesen zu vergleichen, brauchst du vergleichbare Auswahlverfahren. In 8J siehst du zudem, wie viel eine einzelne mittlere Zahl über die Unterschiede innerhalb der Wiese verschweigen kann.",
    picture:(()=>{
      let garden;
      const chosen=Array.from({length:24},(_,i)=>10*(i%6)+Math.floor(i/6));
      return unfold({body:337,paper:"linen",start:"12 Flächen am Waldrand",finish:"24 am Rand · 0 in der Sonne",
        alt:"Ein Ausschnitt der Wiese mit dunklem Waldrand links. Alle zwölf weißen Messmarken liegen am Rand.",
        explain:"Auch die zwölf zusätzlichen Messorte liegen im Schatten. Rechts bleibt die sonnige Fläche ohne Messung.",
        draw({ctx,p,progress}){
          garden??=allotment({cols:10,rows:6,cell:51,left:125,top:15,cover:4});
          garden.paint(ctx,p,{chosen,alpha:(_,i)=>i<12?1:12*progress-(i-12)});
        }});
    })()
  },
  "8K/V7":{
    source:"mv07",goal:"Fläche und Anzahl der Schichten unterscheiden",
    task:"Ein Würfel mit 3 cm Kantenlänge besteht aus kleinen Zentimeterwürfeln. Wie viele kleine Würfel berühren mit einer ganzen Fläche die Oberseite? Wie viele stecken insgesamt darin?",
    fields:[number("top","An der Oberseite",9,{wrong:"Eine einzige quadratische Schicht hat drei Reihen mit je drei Würfeln."}),
      number("all","Im ganzen Würfel",27,{wrong:"Hinter den sichtbaren Flächen können weitere Würfel liegen. Zähle drei vollständige Schichten."})],
    hint:"Zeichne die oberste Schicht von oben. Staple dann drei Kopien dieser Schicht.",
    solution:"Oben liegen 3 · 3 = 9 Würfel. Der ganze Körper enthält 3 · 3 · 3 = 27 Würfel. Einer davon hat keine sichtbare Außenseite.",
    transfer:"Für die Oberfläche zählst du äußere Quadrate. Für das Volumen zählst du ganze Würfel, auch innen. Deshalb treten später verschiedene Potenzen des Längenfaktors auf.",
    picture:unfold({body:325,paper:"tide",start:"Kantenlänge 3 cm",finish:"3 · 9 = 27",
      alt:"Ein Würfel mit drei Zentimetern Kantenlänge neben einem einzelnen Zentimeterwürfel.",
      explain:"Die neun obersten Würfel sind hervorgehoben. Darunter liegen zwei weitere Schichten derselben Größe.",
      draw({ctx,p,progress}){
        cubeScale(ctx,p,{n:3,unit:52,center:[275,162],model:[586,162],gap:progress*.31,highlight:"face",subdivision:progress});
      }})
  },
  "8K/8H":{
    source:"m08h03",goal:"Die zugehörigen Seiten zuordnen",
    task:"Ein rechteckiges, 3 cm breites und 5 cm langes Plättchen wird maßstäblich vergrößert. Die neue Breite ist 9 cm. Wie lang ist die neue Platte?",
    fields:[number("long","Neue Länge",15,{unit:"cm",wrong:"Die beiden Breiten geben dir den Faktor. Wende genau denselben Faktor auf die Länge an."})],
    hint:"Von 3 auf 9 wird verdreifacht. Überlege, warum ein bloßes Plus von 6 cm das Seitenverhältnis verändern würde.",
    solution:"9 : 3 = 3. Die neue Länge ist 3 · 5 cm = 15 cm. Das Verhältnis von Breite zu Länge bleibt 3 : 5 = 9 : 15.",
    transfer:"Die neue Platte ist in beiden Richtungen dreimal so groß. Die ursprüngliche Platte passt dadurch neunmal auf sie. So führt die Ähnlichkeit zum Flächenfaktor.",
    picture:pairTable([["Breite in cm",3,9],["Länge in cm",5,15]],{arrows:["· 3","· 3"],key:225,
      alt:"Drei Zentimeter Breite werden zu neun. Aus fünf Zentimetern Länge wird die gesuchte Länge.",
      explain:"Beide Längen werden mit drei multipliziert. Die größere Platte misst neun mal fünfzehn Zentimeter.",
      start:"gleicher Längenfaktor",finish:"3 · 5 cm = 15 cm",paper:"clay"})
  },
  "8L/8C":{
    source:"m08c05",goal:"Anfangsbestand und Zuwachs unterscheiden",
    task:"Der Wasserinhalt eines Speichers wird für die ersten Minuten durch V(t) = 18 + 4t beschrieben. V steht für Liter und t für Minuten seit Beginn. Was bedeutet die 18?",
    fields:[choice("meaning","Die 18 beschreibt …",{initial:"die Liter im Speicher bei t = 0.",rate:"die in jeder Minute hinzukommenden Liter.",limit:"die größte mögliche Füllmenge des Speichers."},"initial",
      {wrong:"Setze t = 0 ein. Welche Wassermenge bleibt übrig, wenn noch keine Zeit vergangen ist?"})],
    hint:"Die Zahl 4 wird mit der Zeit multipliziert. Die Zahl 18 steht auch dann in der Rechnung, wenn t null ist.",
    solution:"V(0) = 18 + 4 · 0 = 18. Zu Beginn stehen 18 l im Speicher. Die 4 gibt den Zuwachs in Litern pro Minute an.",
    transfer:"Im Jahresmodell unterscheidest du den Bestand in Litern vom Zufluss in Litern pro Minute. Zur Höhe des Wasserstands brauchst du zusätzlich eine Information über die Form des Behälters.",
    picture:readAxes({x:[0,4],y:[0,36],dy:6,point:[0,18],graphs:[t=>18+4*t],yTitle:"Inhalt in l",xTitle:"Zeit in min",
      start:"V(t) = 18 + 4t",finish:"V(0) = 18",paper:"tide",
      alt:"Der Graph von 18 plus viermal der Zeit beginnt oberhalb der waagerechten Achse.",
      explain:"Die Gerade schneidet die senkrechte Achse bei 18 Litern."})
  },
  "8L/8D":{
    source:"m08d04",goal:"Gleichen Inhalt zur selben Zeit finden",
    task:"Zwei Behälter fassen je 50 l. In A stehen anfangs 6 l, in B schon 18 l. A gewinnt jede Minute 5 l, B gewinnt 2 l. Nach wie vielen Minuten enthalten beide gleich viel?",
    fields:[number("time","Zeit bis zum Gleichstand",4,{unit:"min",wrong:"A muss den anfänglichen Unterschied einholen. Wie viel holt A pro Minute gegenüber B auf?"})],
    hint:"Setze 6 + 5t = 18 + 2t. Was bleibt übrig, wenn du auf beiden Seiten 2t und dann 6 abziehst?",
    solution:"A holt jede Minute 3 l auf. Für 12 l Abstand braucht A vier Minuten. Die Probe 6 + 5 · 4 = 26 und 18 + 2 · 4 = 26 bleibt bei beiden unter 50 l.",
    transfer:"Ein rechnerischer Schnittpunkt ist erst dann eine Antwort im Modell, wenn beide Füllregeln dort noch gelten. Deshalb gehört zur Rechnung die Prüfung der Kapazität.",
    picture:readAxes({x:[0,6],y:[0,40],point:[4,26],graphs:[t=>6+5*t,t=>18+2*t],dy:10,xTitle:"Zeit in min",yTitle:"Inhalt in l",
      start:"6 + 5t = 18 + 2t",finish:"t = 4     V = 26 l",paper:"night",
      alt:"A startet niedriger und steigt steiler als B. Beide Geraden schneiden sich im gezeigten Zeitfenster.",
      explain:"Nach vier Minuten haben beide Behälter denselben Inhalt von sechsundzwanzig Litern."})
  },
  "8L/8K":{
    source:"m08k04",goal:"Vom Volumen auf die Höhe schließen",
    task:"Ein gerader Behälter hat innen eine rechteckige Grundfläche von 4 dm mal 3 dm. Er enthält 24 l Wasser. Wie hoch steht das Wasser in Dezimetern?",
    fields:[number("height","Wasserhöhe",2,{unit:"dm",wrong:"Ein Liter ist ein Kubikdezimeter. Teile das Volumen durch die Fläche einer Schicht."})],
    hint:"Eine Schicht von 1 dm Höhe fasst 4 · 3 · 1 = 12 dm³. Wie viele davon passen in die vorhandene Menge?",
    solution:"Die Grundfläche ist 12 dm² groß. 24 dm³ : 12 dm² = 2 dm. Als Probe ergibt 12 dm² · 2 dm wieder 24 dm³.",
    transfer:"Wird der Behälter nach oben breiter, trägt eine zusätzliche Höhenschicht mehr Wasser als die vorige. Dann reichen die Bodenmaße allein für diese Rechnung nicht mehr aus.",
    picture:unfold({body:312,paper:"tide",start:"24 l = 24 dm³",finish:"24 dm³ : 12 dm² = 2 dm",
      alt:"Die Grundfläche ist vier Dezimeter lang und drei Dezimeter breit. Eine Schicht umfasst zwölf Kubikdezimeter.",
      explain:"Zwei vollständige Schichten von je einem Dezimeter Höhe fassen vierundzwanzig Liter.",
      draw({ctx,p,progress}){
        blocks(ctx,p,{x:213,y:266,cell:63,a:4,b:3,c:progress?2:1,highlight:progress?1:0,gap:progress?(1-progress)*.6:0});
      }})
  },
  "8L/7L":{
    source:"m07l02",goal:"Die Regenhöhe in eine Menge übersetzen",
    task:"4 mm Regen fallen gleichmäßig auf eine waagerechte Fläche von 6 m². Alles ablaufende Wasser wird aufgefangen. Wie viel kommt zusammen?",
    fields:[number("rain","Aufgefangene Wassermenge",24,{unit:"l",wrong:"Ein Millimeter über einem Quadratmeter ergibt genau einen Liter. Berücksichtige Höhe und Fläche."})],
    hint:"Berechne zuerst, wie viel auf einen Quadratmeter fällt. Dann nimm sechs solcher Flächen.",
    solution:"Auf 1 m² ergeben 4 mm genau 4 l. Auf 6 m² sind es 6 · 4 l = 24 l. In Kubikmetern lautet die Rechnung 6 m² · 0,004 m = 0,024 m³.",
    transfer:"Diese Rechnung liefert eine Menge. Wie schnell der Speicher gefüllt wird, weißt du erst mit der Zeitangabe. Dieselbe Regenmenge kann in Minuten oder Stunden ankommen.",
    picture:measureStrip({parts:6,filled:6,whole:"6 m² waagerechte Fläche",part:"4 l je Quadratmeter",
      alt:"Die Fläche besteht aus sechs gleichen Quadratmetern. Auf jeden fallen vier Liter.",
      explain:"Sechs gleich große Flächen zu je vier Litern liefern zusammen vierundzwanzig Liter.",
      start:"4 mm Regen",finish:"6 · 4 l = 24 l"})
  }
};
