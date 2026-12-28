import { number,choice,multi,term } from "../../../shared/math/tasks/answer.js";
import { frac,pow,parens,root,sub,notation } from "../../../shared/math/view/notation.js";
import { working } from "../../../shared/math/scenes/working.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { readAxes,plotStudy } from "../../../shared/math/scenes/read-axes.js";
import { pairTable } from "../../../shared/math/scenes/pair-table.js";
import { zoomPlot } from "../../../shared/math/scenes/zoom-plot.js";
import { dot,line,label,group,box } from "../../../shared/math/view/draw.js";
import { curve,shade } from "../../../shared/math/view/plot.js";
import { schoolPolynomial } from "../../../shared/math/models/polynomial.js";
import { newton } from "../../../shared/math/models/newton.js";
import { newtonTrace } from "../../../shared/math/view/newton.js";
import { reciprocal } from "../../../shared/math/models/reciprocal.js";
import { hyperbola } from "../../../shared/math/view/reciprocal.js";
import { signedRegion } from "../../../shared/math/view/accumulation.js";
import { integralLine,integral,evaluateAt } from "../../../shared/math/view/integral.js";
import { pairedCylinders } from "../../../shared/math/scenes/cylinder-parts.js";
import { slopeLine } from "../../../shared/math/view/rates.js";
import { filling } from "../../../shared/math/models/iteration.js";
import { fractionGap } from "../../../shared/math/view/fraction-gap.js";
import { exchange } from "../../../shared/math/models/exchange.js";
import { lightPassage } from "../../../shared/math/models/light-passage.js";
import { meadowPair } from "../../../shared/math/scenes/meadow-pair.js";
import { arrowRun } from "../../../shared/math/scenes/arrow-run.js";
import { spaceFrame } from "../../../shared/math/models/space-frame.js";
import { spacePlane } from "../../../shared/math/models/space-plane.js";
import { planeFoot } from "../../../shared/math/view/plane-foot.js";
import { dilation } from "../../../shared/math/models/similarity.js";
import { interpolate,plane } from "../../../shared/math/models/plane.js";
import { haloLabel } from "../../../shared/math/view/halo.js";
import { massWindow } from "../../../shared/math/scenes/mass-window.js";
import { standardPair } from "../../../shared/math/scenes/standard-pair.js";
import { scale,baseline } from "../../../shared/math/view/boxplot.js";
import { spread } from "../../../shared/math/view/spread.js";
import { rootScales } from "../../../shared/math/scenes/root-scales.js";
import { unitCircle,orbitPoint } from "../../../shared/math/view/wave.js";
import { rightMark,wedge } from "../../../shared/math/view/angles.js";
import { Fraction } from "../../../shared/math/core/numbers.js";
import { band,inverseTail } from "../../../shared/math/models/limits.js";
import { plotFlight } from "../../../shared/math/models/plot-flight.js";
import { limitPlot } from "../../../shared/math/view/limits.js";
import { missingPlants } from "../../../shared/math/scenes/missing-plants.js";
import { testLine } from "../../../shared/math/view/test-line.js";
import { levelEnvelope } from "../../../shared/math/models/level-envelope.js";
import { envelopePlot } from "../../../shared/math/view/level-envelope.js";
import { cuboidTank } from "../../../shared/math/models/catchment.js";
import { trough } from "../../../shared/math/view/trough.js";

export const thirteen={
  "13A/12C":{
    source:"m12c06",goal:"Den Schnitt der Tangente von der echten Nullstelle unterscheiden",
    task:"Für f(x) = x² − 2 beginnt ein Newton-Schritt bei x = 2. Wo schneidet die Tangente die x-Achse? Welchen Wert hat die ursprüngliche Funktion an dieser neuen Stelle?",
    fields:[number("next","Schnittstelle der Tangente","3/2",{wrong:"Der Berührpunkt ist (2 | 2), die Steigung 4. Setze 2 + 4(x − 2) gleich null."}),
      number("value","Funktionswert dort","1/4",{wrong:"Setze den neuen x-Wert in x² − 2 ein. Die Tangente hat an dieser Stelle bereits den Wert null."})],
    hint:"Gehe vom Berührpunkt zwei Einheiten nach unten. Wie weit nach links führt das bei Steigung vier? Prüfe die gefundene Stelle an der Parabel.",
    solution:"Die Nullstelle von 2 + 4(x − 2) ist x = 3/2. Aber f(3/2) = 9/4 − 2 = 1/4. Das ist der verbleibende Funktionswert. Er misst die Abweichung in der Höhe, nicht den waagerechten Abstand zur Nullstelle √2.",
    transfer:"In 13A prüfst du, wie weit eine lokale Näherung trägt. Bei dieser Parabel ist der Höhenunterschied zur Tangente genau (x − 2)². Die Nähe zum Berührpunkt entscheidet.",
    picture:(()=>{
      const f=schoolPolynomial("x^2-2"),step=newton(f)(2);
      return zoomPlot([[.5,2.4],[-2,4]],[[1.32,1.68],[-.4,.8]],{paper:"night",
        dx:[.5,.25,.1,.05],dy:[1,.5,.25,.2],gapX:65,gapY:35,move:[2.64,5.9],develop:7.54,foot:129,
        start:"f(x) = x² − 2    bei    x = 2",finish:["f",parens(frac(3,2)),"=",frac(1,4)],
        alt:"Auf der Parabel ist der Berührpunkt mit den Koordinaten zwei und zwei markiert.",
        explain:"Der Pfeil folgt der Tangente bis zur Stelle 1,5. Die vergrößerte Ansicht zeigt dort den Abstand ein Viertel nach oben zur Parabel.",
        draw({ctx,p,m,model},g){
          curve(ctx,g,f.value,p.other,{width:5});
          const show=Number(model.show);
          newtonTrace(ctx,p,g,f,step,{ink:p.ink,tangent:show*m.range(.06,1.28),walk:show*m.range(1.37,2.53),back:show*m.range(6.08,7.39)});
        }});
    })()
  },
  "13A/12F":{
    source:"m12f02",goal:"Die Stammfunktion des Kehrwerts auf einem negativen Intervall einsetzen",
    task:"Gesucht ist die orientierte Fläche unter f(x) = 1/x von −4 bis −2. Welche Stammfunktion ist auf diesem ganzen Intervall reell definiert und liefert den passenden Wert?",
    fields:[choice("result","Stammfunktion und Integral",{pos:"ln x und ln 2",negative:"ln(−x) und −ln 2",reverse:"ln(−x) und ln 2",none:"Es gibt keine reelle Stammfunktion, weil x negativ ist."},"negative",
      {wrong:"Zwischen −4 und −2 ist −x positiv. Berechne die Differenz am rechten und linken Rand und prüfe das Vorzeichen am Graphen."})],
    hint:"Auf der negativen Halbachse gilt ln |x| = ln(−x). Die Ableitung ist (−1)/(−x) = 1/x.",
    solution:"Die Differenz lautet ln 2 − ln 4 = −ln 2. Ihr Vorzeichen passt zum gesamten Kurvenstück unterhalb der x-Achse. Die geometrische Fläche hätte den positiven Inhalt ln 2.",
    transfer:"In 13A legst du für jede Formel den gültigen Bereich fest. Die beiden Äste sind durch eine Polstelle getrennt. Randwerte auf verschiedenen Seiten von null darfst du hier nicht einfach voneinander abziehen.",
    picture:plotStudy({paper:"tide",x:[-5,3],y:[-2,2],yTitle:"f(x)",foot:144,formula:integralLine,
      start:[integral(-4,-2,frac(1,"x"))],finish:[evaluateAt(-4,-2,"ln |x|"),"= −ln 2"],
      alt:"Die Kurve des Kehrwerts besteht aus zwei getrennten Ästen. Die Integrationsgrenzen liegen beide links von null.",
      explain:"Nur der Bereich zwischen minus vier und minus zwei wird markiert. Er liegt vollständig unter der Achse.",
      draw({ctx,p,progress},g){
        hyperbola(ctx,p,g,reciprocal(1),{width:5});
        for(const x of [-4,-2])line(ctx,[g.point(x,0),g.point(x,1/x)],p.ink,3.8);
        if(progress)signedRegion(ctx,p,g,x=>1/x,-4,-4+progress*2,{opacity:.67});
      }})
  },
  "13B/12F":{
    source:"m12f02",goal:"Das Integral eines Quadrats mit der Potenzregel berechnen",
    task:"Eine Pumpe liefert im Zeitfenster von 1 bis 3 Minuten die Rate r(t) = (2t)² in Litern pro Minute. Wie viele Liter kommen in genau diesem Zeitfenster zusammen?",
    fields:[number("litres","Menge in L","104/3",{wrong:"Beim Quadrieren wird auch die 2 quadriert. Ziehe am Ende den Wert der Stammfunktion bei 1 ab."})],
    hint:"Löse die Klammer auf und bestimme eine Stammfunktion von 4t². Prüfe sie durch Ableiten.",
    solution:"Für r(t) = 4t² ist R(t) = 4t³/3 eine Stammfunktion. Damit ergeben sich 4 · (27 − 1)/3 = 104/3 Liter. Das Quadrat gehört schon zur Rate und wird vor dem Integrieren gebildet.",
    transfer:"In 13B quadrierst du an jeder Stelle den Radius und multiplizierst mit π. Erst diese Querschnittsfläche integrierst du entlang der Achse. So wird aus Quadratzentimetern mal Zentimetern ein Volumen.",
    picture:plotStudy({paper:"linen",x:[0,3.2],y:[0,40],dx:.5,dy:10,xTitle:"min",yTitle:"L/min",graphs:[t=>4*t*t],
      formula:integralLine,foot:168,start:[integral(1,3,pow(parens("2t"),2),"t")],
      finish:[evaluateAt(1,3,frac(["4",pow("t",3)],3)),"=",frac(104,3)],
      alt:"Die Kurve wird nur zwischen einer und drei Minuten ausgewertet.",
      explain:"Die markierte Fläche beginnt erst bei eins. Die Differenz der Stammfunktionswerte beträgt einhundertvier Drittel.",
      draw({ctx,p,progress},g){
        for(const t of [1,3])line(ctx,[g.point(t,0),g.point(t,4*t*t)],p.ink,3.5);
        if(progress)signedRegion(ctx,p,g,t=>4*t*t,1,1+2*progress);
      }})
  },
  "13B/9G":{
    source:"m09g08",goal:"Die quadratische Rolle des Radius von der linearen Rolle der Höhe trennen",
    task:"Eine runde Tonscheibe A hat Radius 2 cm und Höhe 4 cm. Bei B verdoppelt sich der Radius auf 4 cm und die Höhe halbiert sich auf 2 cm. Wie groß ist das Volumenverhältnis B zu A? Beide Körper sind volle Zylinder.",
    fields:[number("factor","Volumen von B geteilt durch Volumen von A",2,{wrong:"Im Volumen πr²h steht der Radius im Quadrat. Welcher Faktor folgt daraus für die Grundfläche?"})],
    hint:"Halbiere A waagerecht. Vergleiche dann das Volumen einer Hälfte mit einem Viertel der breiten Scheibe B.",
    solution:"A hat das Volumen π · 2² · 4 = 16π cm³. B hat π · 4² · 2 = 32π cm³. Jedes der zwei Stücke von A und jedes der vier Stücke von B fasst 8π cm³. Die Formen unterscheiden sich trotz gleicher Teilvolumina.",
    transfer:"In 13B besteht ein Näherungskörper aus solchen Scheiben. Ihre Dicken gehen einfach, ihre Radien quadratisch ein. Eine Halbierung der Dicke gleicht deshalb eine Verdopplung des Radius nur zum Teil aus.",
    picture:pairedCylinders({radius:2,height:4,widen:2,layers:2},{paper:"night",
      headings:["A     r = 2     h = 4","B     r = 4     h = 2"],start:"V = π r² h",finish:"A   2 · 8π cm³       B   4 · 8π cm³",
      alt:"Ein schmaler hoher und ein breiter flacher Tonzylinder stehen im gleichen Maßstab nebeneinander. Die Maße stehen in Zentimetern.",
      explain:"Der schmale Zylinder öffnet sich in zwei Schichten. Die breite Scheibe trennt sich in vier Viertel. Jedes Stück hat das Volumen acht Pi Kubikzentimeter."})
  },
  "13B/11B":{
    source:"m11b02",goal:"Eine rechtsseitige Annäherung an einen unbeschränkten Rand beschreiben",
    task:"Für x > 0 gilt f(x) = 1/√x. Wie groß ist f(1/100)? Welche Aussage trifft zu, wenn sich x von rechts der Null nähert?",
    fields:[number("sample","f(1/100)",10,{wrong:"Ziehe zuerst die positive Wurzel aus 1/100. Bilde dann ihren Kehrwert."}),
      choice("limit","Verhalten am linken Rand",{infinite:"Die Höhen überschreiten schließlich jede vorgegebene positive Zahl.",zero:"Die Höhen gehen gegen null.",point:"Der Funktionswert f(0) ist die reelle Zahl unendlich.",fixed:"Die Höhen nähern sich 10, weil der berechnete Punkt so hoch liegt."},"infinite",
        {wrong:"Vergleiche mit x = 1/10 000. Unterscheide das Verhalten in der Nähe des Randes vom Einsetzen des Randwerts."})],
    hint:"Für jede positive Zahl n kannst du x = 1/n² einsetzen. Welchen Wert erhältst du dann?",
    solution:"f(1/100) = 10. Für jede Schranke M > 0 genügt 0 < x < 1/M², dann ist 1/√x > M. Die Höhen wachsen unbeschränkt. An der Stelle 0 ist die Formel nicht definiert.",
    transfer:"In 13B lässt du die linke Grenze der Flächenberechnung gegen null wandern. Ob die aufsummierte Fläche endlich bleibt, ist eine neue Frage. Bei dieser Kurve kann sie trotz der unbeschränkten Höhen endlich bleiben.",
    picture:zoomPlot([[0,1],[0,11]],[[0,.04],[0,26]],{paper:"meadow",dx:[.5,.1,.05,.01,.005],dy:[10,5,2],gapX:77,gapY:33,
      yTitle:"f(x)",foot:142,start:["f(x) =",frac(1,root("x"))],finish:["f",parens(frac(1,400)),"= 20"],
      alt:"Die Kurve des Kehrwerts der Wurzel steigt am linken Rand steil an.",
      explain:"Der Bildausschnitt rückt näher an null. Bei einem Hundertstel ist die Höhe zehn, bei einem Vierhundertstel schon zwanzig.",
      move:[1.86,5.63],develop:6.17,
      draw({ctx,p,m,model},g){
        const q=Array.from({length:169},(_,i)=>{const y=1/Math.sqrt(g.x1)*(g.y1*Math.sqrt(g.x1))**(i/168);return g.point(1/(y*y),y);});
        line(ctx,q,p.other,4.7);
        if(model.show){
          const y=1+9*m.range(.12,1.56)+10*m.range(2.07,5.76);
          const x=1/(y*y);
          line(ctx,[g.point(x,0),g.point(x,y),g.point(0,y)],p.ink,2.4,[7,6]);
          dot(ctx,...g.point(x,y),8,p.mark,p.paper,2.2);
        }
      }})
  },
  "13C/12A":{
    source:"m12a04",goal:"Die Rate einer Exponentialfunktion mit ihrem Bestand verbinden",
    task:"Ein Bestand wird für kurze Zeit durch B(t) = 5 · eᵗ beschrieben. Die Zeit t wird in Tagen gezählt. Wie groß ist B′(0)? Wie groß ist B′(ln 3)?",
    fields:[number("first","Anfangsrate pro Tag",5,{wrong:"Der konstante Faktor bleibt beim Ableiten stehen. Setze t = 0 ein."}),
      number("later","Rate bei ln 3 pro Tag",15,{wrong:"e hoch ln 3 ist 3. Multipliziere wieder mit dem Anfangsfaktor."})],
    hint:"Die Ableitung der natürlichen Exponentialfunktion ist wieder die natürliche Exponentialfunktion.",
    solution:"B′(t) = 5 · eᵗ. Bei 0 ergibt das 5, bei ln 3 erhältst du 5 · 3 = 15. Die Zahlenwerte der Rate und des Bestands sind in den gewählten Einheiten jeweils gleich. Zur Rate gehört zusätzlich die Einheit pro Tag.",
    transfer:"In 13C formulierst du die Beziehung B′ = k · B als Gesetz. Hier hat k den Zahlenwert 1 pro Tag. Das Gesetz beschreibt die momentane Steigung und damit noch keine feste absolute Zunahme pro Kalendertag.",
    picture:plotStudy({paper:"night",x:[-.2,1.4],y:[0,22],dx:.2,dy:5,xTitle:"t",yTitle:"B(t)",graphs:[t=>5*Math.exp(t)],
      develop:4.7,start:["B(t) = 5 ·",pow("e","t")],finish:"B′(0) = 5      B′(ln 3) = 15",
      alt:"Die Kurve für den Bestand geht bei null Tagen durch fünf.",
      explain:"Die Tangente wandert von der Höhe fünf zur Höhe fünfzehn. Dabei wächst auch die Steigung von fünf auf fünfzehn.",
      draw({ctx,p,m,model},g){
        const t=model.show?Math.log(3)*m.range(.9,4.52):0,v=5*Math.exp(t);
        if(model.show)slopeLine(ctx,p,g,[t,v],v,{width:3.8,dash:[8,5]});
        dot(ctx,...g.point(t,v),8,p.mark,p.paper,2.1);
      }})
  },
  "13C/12B":{
    source:"m12b04",goal:"Doppeltes Minus und inneren Faktor beim Ableiten beachten",
    task:"Eine Kurve ist durch B(t) = 120 − 100 · e hoch (−0,2t) gegeben. Welche Formel beschreibt ihre Ableitung? Wie groß ist die Anfangssteigung?",
    fields:[choice("rate","B′(t)",{lose:"−100 · e hoch (−0,2t)",minus:"−20 · e hoch (−0,2t)",plus:"20 · e hoch (−0,2t)",keep:"120 + 20 · e hoch (−0,2t)"},"plus",
        {wrong:"Der konstante Summand fällt weg. Zur äußeren Ableitung gehört als Faktor die innere Ableitung −0,2."}),
      number("value","B′(0)",20,{wrong:"Setze nach dem Ableiten t = 0 ein. Das Produkt der beiden negativen Faktoren ist positiv."})],
    hint:"Schreibe u(t) = −0,2t. Was wird aus −100 · e hoch u(t), wenn du die Kettenregel anwendest?",
    solution:"Es gilt B′(t) = −100 · e hoch (−0,2t) · (−0,2) = 20 · e hoch (−0,2t). Mit e⁰ = 1 folgt B′(0) = 20. Der negative Exponent ist hier mit positivem Wachstum des Bestands vereinbar.",
    transfer:"In 13C kannst du den Exponentialterm durch die noch offene Lücke 120 − B(t) ersetzen. Die Gleichung B′(t) = 0,2 · (120 − B(t)) sagt direkt, warum die Kurve immer flacher wird.",
    picture:working([[["B(t) = 120 − 100 ·",pow("e","−0,2t")],"Bestand"],["u′(t) = −0,2","innere Ableitung"],
      [["B′(t) = −100 ·",pow("e","−0,2t"),"· (−0,2)"],"Kettenregel"],[["B′(t) = 20 ·",pow("e","−0,2t")],"zwei Minuszeichen"]],
      {height:421,paper:"meadow",size:37,alt:"Ein konstanter Wert minus ein fallender Exponentialterm.",
        explain:"Die innere Ableitung minus null Komma zwei kehrt das Vorzeichen von minus hundert um. Die Anfangssteigung ist zwanzig."})
  },
  "13C/10F":{
    source:"m10f02",goal:"Bei jedem Schritt einen festen Anteil der aktuellen Lücke nehmen",
    task:"Ein Gefäß fasst 20 Liter. Anfangs enthält es 5 Liter. Bei jedem Nachfüllen kommt ein Fünftel des jeweils noch freien Raums dazu. Wie viel Wasser ist nach dem ersten und nach dem zweiten Nachfüllen im Gefäß?",
    fields:[number("one","Nach dem ersten Schritt in L",8,{wrong:"Am Anfang fehlen 15 Liter. Gib ein Fünftel dieser Lücke zu den 5 Litern."}),
      number("two","Nach dem zweiten Schritt in L","10.4",{wrong:"Berechne die Lücke nach dem ersten Schritt neu. Ein Fünftel von 12 ist kleiner als ein Fünftel von 15."})],
    hint:"Der Bruchteil bleibt gleich. Die Bezugsgröße ändert sich, sobald du Wasser hinzugibst.",
    solution:"Zur Anfangsmenge kommen 15/5 = 3 Liter. Danach sind noch 12 Liter frei. Die zweite Zugabe ist deshalb 12/5 = 2,4 Liter. Der Bestand erreicht 10,4 Liter und der Restplatz beträgt 9,6 Liter.",
    transfer:"In 13C vergleichst du einzelne Füllschritte mit einer stetig laufenden Regel. Bei einem diskreten Schritt bleibt die alte Lücke bis zur nächsten Rechnung die Bezugsgröße. Im stetigen Modell passt sich die Rate laufend an.",
    picture:(()=>{
      const row=filling(20,.2).law.start(5);
      return unfold({paper:"tide",body:397,develop:5.25,start:["Zugabe =",frac(1,5),"der Lücke"],finish:"5 L  →  8 L  →  10,4 L",foot:132,
        alt:"Das Gefäß enthält fünf von zwanzig Litern. Der freie Platz ist in fünf gleiche Teile geteilt.",
        explain:"Zuerst füllen drei Liter ein Fünftel der Lücke. Im zweiten Gefäß ist ein Fünftel des jetzt noch freien Raums nur 2,4 Liter groß.",
        draw({ctx,p,m,model}){
          const open=model.show?m.range(1.82,2.77):0;
          for(let i=0;i<2;i++){
            if(i&&!open)continue;
            const prev=row.term(i).number(),next=row.term(i+1).number();
            const t=model.show?(i?m.range(3.12,5.12):m.range(.06,1.76)):0;
            group(ctx,{opacity:i?open:1},()=>{
              fractionGap(ctx,p,{capacity:20,previous:prev,parts:5,x:i?553:365-184*open,bottom:342,height:281,w:143,
                progress:t,markers:t===1?[0,prev,next,20]:[0,prev,20],size:22,unitText:"L"});
            });
          }
        }});
    })()
  },
  "13D/11J":{
    source:"m11j02",goal:"Aus einer Bilanz zwei ursprüngliche Bestände rekonstruieren",
    task:"Auf den Wiesen A und B leuchten zusammen 60 Glühwürmchen. Gleichzeitig wechselt ein Viertel aus A nach B und die Hälfte aus B nach A. Danach sind 40 in A. Wie viele waren vor dem Wechsel auf jeder Wiese?",
    fields:[number("a","Anfangs in A",40,{wrong:"Mit x in A und y in B gilt x + y = 60. In A bleiben drei Viertel von x und die Hälfte von y kommt hinzu."}),
      number("b","Anfangs in B",20,{wrong:"Nutze für die zweite Gleichung 3x + 2y = 160. Die Zahl 40 beschreibt die Wiese A nach dem Austausch."})],
    hint:"Ziehe von der Gleichung 3x + 2y = 160 zweimal die Gleichung x + y = 60 ab.",
    solution:"Nach der Elimination bleibt x = 40. Damit ist y = 20. Zehn Tiere fliegen in jede Richtung. Die Anzahl auf jeder Wiese bleibt gleich, obwohl zwanzig Tiere den Platz wechseln.",
    transfer:"In 13D fasst eine Matrix den gesamten Austausch zusammen. Die Verteilung (40 | 20) ändert sich bei der Abbildung nicht. Man nennt sie einen Fixvektor.",
    picture:(()=>{
      const step=exchange(.25,.5).step([40,20]),flight=lightPassage(step,{unit:1});
      let field;
      return unfold({paper:"night",body:400,develop:5.7,start:"x + y = 60      3x + 2y = 160",finish:"40 − 10 + 10 = 40",
        alt:"Auf A sind nach dem Wechsel vierzig Lichter, auf B zwanzig. Die Pfeile markieren einen Wechsel von 25 Prozent aus A und 50 Prozent aus B.",
        explain:"Je zehn Leuchtpunkte queren den Wald in beiden Richtungen. Die Bestände vierzig und zwanzig bleiben erhalten.",
        draw({ctx,p,model,progress}){
          field??=meadowPair();
          const u=model.show?progress:1;
          field(ctx,p,flight,{progress:u,t:0,motion:false,
            title:u===1?"Danach":u?"Unterwegs":"Vor dem Wechsel",bar:u===1,display:["25 %","50 %"]});
        }});
    })()
  },
  "13D/11F":{
    source:"m11f02",goal:"Zwei Bewegungsrichtungen mit festen Gewichten zusammensetzen",
    task:"Von (0 | 0) geht ein Weg dreimal um u = (2 | 1) und anschließend zweimal um v = (1 | −2) weiter. Wo liegt das Ziel?",
    fields:[number("east","x-Koordinate",8,{wrong:"Jeder der drei u-Schritte liefert 2. Dazu kommen zwei v-Schritte mit je 1."}),
      number("north","y-Koordinate",-1,{wrong:"In der zweiten Koordinate liefert u je 1 und v je −2. Achte auf die Richtung."})],
    hint:"Rechne in jeder Koordinate mit denselben Gewichten 3 und 2. Ein verschobener Pfeil behält seine Komponenten.",
    solution:"3u = (6 | 3) und 2v = (2 | −4). Zusammen ergibt das (8 | −1). Die senkrechten Schritte nach unten überwiegen die nach oben um eine Einheit.",
    transfer:"In 13D setzt du u und v als Spalten nebeneinander. Die Eingabe (3 | 2) wählt die Vielfachen dieser beiden Spalten. Genau diese Rechnung steckt in einem Matrix-Vektor-Produkt.",
    picture:arrowRun([2,1],[1,-2],3,2,{paper:"tide",
      alt:"Ein durchgezogener und ein gestrichelter Pfeil beginnen am Ursprung. Sie zeigen die beiden möglichen Einzelschritte.",
      explain:"Drei durchgezogene Pfeile führen nach sechs, drei. Zwei gestrichelte setzen dort an. Der direkte Pfeil endet bei acht, minus eins."})
  },
  "13E/12I":{
    source:"m12i02",goal:"Den Abstand eines Punktes von einer Ebene mit der Normalenlänge prüfen",
    task:"Die Ebene E hat die Gleichung x + 2y + 2z = 9. Gegeben ist der Punkt P(4 | 4 | 3). Wie lang ist der Normalenvektor n = (1 | 2 | 2)? Wie groß ist der kürzeste Abstand von P zu E?",
    fields:[number("norm","Länge von n",3,{wrong:"Addiere 1², 2² und 2² und ziehe die Wurzel."}),
      number("distance","Abstand zu E",3,{wrong:"Der Betrag von 4 + 8 + 6 − 9 ist noch keine Länge. Teile ihn durch die Länge des Normalenvektors."})],
    hint:"Wie weit musst du von P entgegen n gehen, um E zu treffen? Prüfe den Punkt P − n durch Einsetzen.",
    solution:"Die Norm ist √9 = 3. Der Abstand ist |18 − 9| / 3 = 3. Hier reicht genau ein Schritt entgegen n bis F(3 | 2 | 1). Die Probe 3 + 4 + 2 = 9 bestätigt F. Die Lotstrecke ist senkrecht zu jeder Richtung in E.",
    transfer:"In 13E stellst du dir eine Kugel um P vor. Bei Radius 3 berührt sie E in F. Jeder andere Ebenenpunkt hat nach Pythagoras einen größeren Abstand vom Mittelpunkt.",
    picture:(()=>{
      const foot=planeFoot(spacePlane([1,2,2,9]),[4,4,3],{along:[2,-1,0]});
      return unfold({body:392,foot:142,paper:"night",develop:4.3,start:"E    x + 2y + 2z = 9",
        finish:["d =",frac("|18 − 9|",root("1 + 4 + 4")),"= 3"],
        alt:"Der Punkt P liegt außerhalb einer schrägen Gitterebene.",
        explain:"Von P fällt das Lot in Richtung des negativen Normalenvektors. Der Auftreffpunkt F liegt auf der Ebene.",
        draw({ctx,p,m,model,progress}){
          const c=spaceFrame({target:foot.F,center:[376,237],yaw:-.32+.52*progress,pitch:.42,unit:54});
          foot.paint(ctx,p,c,{drop:model.show?m.range(.63,3.98):0,offsets:[[25,-6],[-26,14]],s:[-4.1,4.1],t:[-2.6,2.6]});
        }});
    })()
  },
  "13E/8H":{
    source:"m08h03",goal:"Bei einer Streckung mit einem verschobenen Zentrum vom richtigen Punkt ausgehen",
    task:"A(1 | 1) ist das Zentrum einer Streckung mit Faktor 2/3. Der Punkt M(7 | 4) wird auf S abgebildet. Bestimme die Koordinaten von S.",
    fields:[number("x","x-Koordinate von S",5,{wrong:"Beginne bei x = 1. Von dort bis M sind es sechs Einheiten, von denen du zwei Drittel brauchst."}),
      number("y","y-Koordinate von S",3,{wrong:"Verkleinere den Unterschied 4 − 1. Addiere anschließend die y-Koordinate des Zentrums."})],
    hint:"Markiere die Drittel der Strecke von A nach M. Die Richtung bleibt erhalten, denn der Faktor ist positiv.",
    solution:"Von A aus führt der Schritt (6 | 3) zu M. Zwei Drittel davon sind (4 | 2). Zusammen mit A erhältst du S(5 | 3). Die beiden Teilstrecken AS und SM stehen im Verhältnis 2 zu 1.",
    transfer:"In 13E ist M der Mittelpunkt der Gegenseite eines Dreiecks mit Ecke A. Genau diese Teilung führt zum Schwerpunkt. Der Vektorbeweis erklärt, warum alle drei Seitenhalbierenden denselben Punkt finden.",
    picture:plotStudy({paper:"meadow",x:[0,8],y:[0,5],square:true,view:[75,56,606,277],body:407,foot:119,
      start:["k =",frac(2,3)],finish:"AS : SM = 2 : 1",
      alt:"Von A bei eins, eins führt eine Strecke zu M bei sieben, vier.",
      explain:"Zwei Zwischenmarken teilen die Strecke in drei gleich lange Stücke. Die zweite liegt bei S mit den Koordinaten fünf und drei.",
      draw({ctx,p,progress,done},g){
        const A=g.point(1,1),M=g.point(7,4),S=dilation(A,2/3)(M);
        line(ctx,[A,M],p.ink,3.1);
        if(progress){
          line(ctx,[A,interpolate(A,S,progress)],p.mark,6);
          for(const k of [1/3,2/3])dot(ctx,...dilation(A,k)(M),7,p.glow,p.ink,2);
        }
        for(const [q,n] of [[A,"A"],[M,"M"]]){
          dot(ctx,...q,7,p.other,p.paper,2);
          haloLabel(ctx,p,n,q[0]-17,q[1]-22,{size:27});
        }
        if(done)haloLabel(ctx,p,"S",S[0]-13,S[1]-27,{color:p.mark,size:29});
      }})
  },
  "13F/12J":{
    source:"m12j05",goal:"Die Trefferwahrscheinlichkeit einer vorab festgelegten Prognose bestimmen",
    task:"Fünf Samen keimen unabhängig mit der bekannten Chance 1/2. Vor dem Versuch lautet die Prognose für die Anzahl X der Keimlinge „mindestens ein und höchstens vier Keimlinge“. Mit welcher Wahrscheinlichkeit trifft sie zu? Was ist dabei zufällig?",
    fields:[number("coverage","Trefferwahrscheinlichkeit der Prognose","15/16",{wrong:"Nur zwei der 32 gleich wahrscheinlichen Folgen liegen außerhalb. Ziehe deren Anteil von 1 ab."}),
      choice("unknown","Zufallsgröße",{p:"Die vorgegebene Keimchance p.",x:"Die künftige Anzahl X der Keimlinge.",bounds:"Die Grenzen 1 und 4 der vorab festgelegten Prognose."},"x",
        {wrong:"Welche Größe steht erst nach der Beobachtung fest? Sowohl die Chance als auch die beiden Grenzen sind vorgegeben."})],
    hint:"Nur die Anzahlen null und fünf liegen außerhalb der Prognose.",
    solution:"Für X = 0 und X = 5 gibt es je eine von 32 gleich wahrscheinlichen Folgen. Die übrigen 30 treffen die Prognose. Das ergibt 30/32 = 15/16. Die feste Keimchance 1/2 war hier ein Teil des Modells.",
    transfer:"In 13F kehrst du die Fragestellung um. Aus zufälligen Daten entsteht ein Intervall für einen festen, unbekannten Parameter. Vor der Stichprobe sind jetzt die Grenzen dieses Intervalls zufällig.",
    picture:massWindow(5,.5,1,4,{max:.36,paper:"tide",start:"1 ≤ X ≤ 4",finish:["1 −",frac(2,32),"=",frac(15,16)],
      alt:"Sechs Balken stehen für null bis fünf Keimlinge bei bekannter Keimchance.",
      explain:"Nur die beiden äußeren Balken bleiben außerhalb der Markierung. Das markierte Stück im Einheitsstreifen hat die Länge fünfzehn Sechzehntel."})
  },
  "13F/12K":{
    source:"m12k04",goal:"Ein Messintervall in Einheiten der Standardabweichung angeben",
    task:"Die Länge X ist im Modell normalverteilt mit μ = 20 mm und σ = 4 mm. Welchen z-Werten entsprechen die beiden Grenzen 16 mm und 26 mm? Was passiert beim Standardisieren mit der eingeschlossenen Wahrscheinlichkeit?",
    fields:[number("left","z-Wert zu 16 mm",-1,{wrong:"Ziehe zuerst den Mittelwert ab. Die linke Grenze liegt unter ihm."}),
      number("right","z-Wert zu 26 mm","3/2",{wrong:"Die obere Grenze liegt sechs Millimeter über der Mitte. Durch wie viele Millimeter musst du teilen?"}),
      choice("mass","Wahrscheinlichkeit zwischen den Grenzen",{less:"Sie wird durch vier geteilt.",same:"Sie bleibt gleich.",more:"Sie vervierfacht sich."},"same",
        {wrong:"Die Abstände auf der waagerechten Achse werden durch vier geteilt. Die Dichte erhält dabei den umgekehrten Faktor."})],
    hint:"z = (x − μ) / σ. Vergleiche die Breiten und die Maßstäbe der beiden senkrechten Achsen.",
    solution:"Die Grenzen werden (16 − 20)/4 = −1 und (26 − 20)/4 = 1,5. Jeder Messwert im ersten Intervall entspricht genau einem Wert im zweiten. Die Verteilung wird höher und schmaler, die Wahrscheinlichkeit bleibt dieselbe.",
    transfer:"In 13F bestimmst du zuerst einen Bereich auf der Standardskala. Um eine Angabe in Millimetern zu erhalten, musst du seine Grenzen mit der passenden Streuung zurückübersetzen.",
    picture:standardPair(20,4,[16,26],{unit:"mm",marks:[-3,-2,-1,0,1,1.5,2,3],paper:"linen",
      start:["z =",frac("x − μ","σ")],finish:"16 ≤ X ≤ 26     ⇔     −1 ≤ Z ≤ 1,5",
      alt:"Oben ist das Messintervall von sechzehn bis sechsundzwanzig Millimetern markiert. Unten liegt eine Glocke auf der Standardskala.",
      explain:"Die markierte Fläche oben erhält unten eine gleich große Fläche von minus eins bis eins Komma fünf. Die Dichteachse trägt unten viermal so große Zahlen."})
  },
  "13G/12J":{
    source:"m12j03",goal:"Die Schwankung eines Anteils an der Stichprobengröße messen",
    task:"Unter dem Modell p = 1/2 sind die Versuche unabhängig. Ein Kasten enthält 100 Samen, ein anderer 400. Wie groß ist die Standardabweichung des Anteils H in jedem Kasten? Gib beide Werte als Dezimalzahl oder Bruch an.",
    fields:[number("small","σ von H bei 100 Samen","1/20",{wrong:"Bilde die Wurzel aus 0,25 geteilt durch 100. Gesucht ist die Streuung des Anteils."}),
      number("large","σ von H bei 400 Samen","1/40",{wrong:"Die Zahl der Samen vervierfacht sich. Beachte die Wurzel über dem gesamten Quotienten."})],
    hint:"Wenn X die Trefferzahl ist, gilt H = X/n. Also ist die Standardabweichung von H gleich √(np(1 − p)) geteilt durch n.",
    solution:"Für n = 100 erhältst du √(0,25/100) = 0,05. Für n = 400 ist es 0,025. Derselbe beobachtete Anteil 0,55 liegt damit im ersten Fall eine und im zweiten zwei Standardabweichungen über der Modellmitte.",
    transfer:"In 13G misst du, wie ungewöhnlich ein Ergebnis unter einer bestimmten Annahme ist. Dabei zählt auch der Stichprobenumfang. Für die tatsächliche Entscheidung berechnest du die Wahrscheinlichkeit der festgelegten Extremfälle.",
    picture:unfold({paper:"night",body:313,foot:142,start:["σ(H) =",root(frac("p(1 − p)","n"))],finish:"0,05   und   0,025",
      alt:"Zwei Stichprobenumfänge auf derselben Anteilsskala. Die Modellmitte ist jeweils ein halb.",
      explain:"Die Strecke von einer Standardabweichung links bis einer rechts von der Mitte ist bei vierhundert Samen halb so lang wie bei hundert.",
      draw({ctx,p,progress}){
        const s=scale(.35,.65,{left:201,right:689});
        baseline(ctx,p,s,243,{step:.05,size:23,grid:220});
        for(const [i,n] of [100,400].entries()){
          const y=76+i*105,g=plane([.35,.65],[0,1],[201,y-38,488,76]);
          label(ctx,"n = "+n,31,y,{size:29,color:p.ink,align:"left"});
          dot(ctx,s.x(.5),y,6,p.ink);
          if(progress)spread(ctx,p,g,.5,Math.sqrt(.25/n),{y,opacity:progress,caption:false,ink:i?p.other:p.mark});
        }
      }})
  },
  "13G/11I":{
    source:"m11i01",goal:"Die obere Randwahrscheinlichkeit einschließlich der Grenze berechnen",
    task:"In sechs unabhängigen Würfen einer fairen Münze zählt X die Zahl der Köpfe. Berechne P(X ≥ 5). Wie groß wäre stattdessen P(X > 5)?",
    fields:[number("inclusive","Mindestens fünfmal Kopf","7/64",{wrong:"Berücksichtige sowohl genau fünf als auch sechs Treffer. Wie viele Plätze kann das einzige Ergebnis „Zahl“ bei genau fünf Köpfen einnehmen?"}),
      number("strict","Mehr als fünfmal Kopf","1/64",{wrong:"Streng mehr als fünf verlangt bei sechs Würfen die einzige Folge mit sechs Köpfen."})],
    hint:"Alle 64 Folgen haben die gleiche Wahrscheinlichkeit. Zerlege den oberen Rand in die beiden einzelnen Anzahlen.",
    solution:"Genau fünf Köpfe entstehen in sechs Folgen, denn „Zahl“ kann an jeder der sechs Stellen stehen. Alle sechs Köpfe ergeben eine weitere Folge. Die Wahrscheinlichkeiten sind daher 7/64 und 1/64. Ihr Unterschied ist genau P(X = 5).",
    transfer:"In 13G muss vorab feststehen, ab welcher Trefferzahl ein Ergebnis als auffällig zählt. Ein einziger Balken am Rand kann das Risiko einer falschen Entscheidung deutlich verändern.",
    picture:massWindow(6,.5,5,6,{max:.36,paper:"meadow",start:"X ≥ 5",finish:[frac(6,64),"+",frac(1,64),"=",frac(7,64)],
      alt:"Die Balken stehen für die sieben möglichen Kopfzahlen von null bis sechs.",
      explain:"Die beiden rechten Balken bei fünf und sechs und die zugehörigen Teile des Einheitsstreifens bilden zusammen sieben Vierundsechzigstel."})
  },
  "13H/10J":{
    source:"m10j02",goal:"Den Geltungsbereich einer Aussage über alle Zahlen prüfen",
    task:"Jemand behauptet, x² sei für alle reellen x positiv. Gib ein Gegenbeispiel an. Welche Aussage gilt für alle reellen x und schließt eine reelle Lösung von x² = −1 aus?",
    fields:[number("example","Gegenbeispiel zur strengen Ungleichung",0,{wrong:"Auch die Zahl zwischen den positiven und den negativen Zahlen gehört zu den reellen Zahlen."}),
      choice("bound","Allgemeine Aussage",{positive:"Für alle x gilt x² ≥ 1.",zero:"Für alle x gilt x² ≥ 0.",some:"Es gibt positive x mit x² > 0.",wrong:"Für negative x ist x² negativ."},"zero",
        {wrong:"Die Aussage muss auch für −1/2 und 0 gelten. Um eine Lösung auszuschließen, musst du alle reellen x erfassen."})],
    hint:"Trenne positive, negative und verschwindende Faktoren. Was ergibt das Produkt zweier gleicher negativer Faktoren?",
    solution:"Für x = 0 ist das Quadrat null. Bei x > 0 ist x · x positiv. Für x < 0 gilt x² = (−x)² mit −x > 0. Somit ist x² ≥ 0 für alle reellen x. Die Gerade y = −1 hat mit dieser Parabel keinen Schnittpunkt.",
    transfer:"In 13H erweiterst du den Zahlbereich. Die Gleichung i² = −1 wird möglich. Die vertraute Ordnung der reellen Zahlen lässt sich dann nicht mehr mit allen bisherigen Rechenregeln beibehalten.",
    picture:plotStudy({paper:"tide",x:[-2.25,2.25],y:[-2,5],dx:.5,dy:1,graphs:[x=>x*x],yTitle:"x²",
      start:"x² > 0   für alle reellen x?",finish:"x² ≥ 0 > −1",
      alt:"Die Parabel y gleich x Quadrat hat ihren tiefsten Punkt im Ursprung.",
      explain:"Der Nullpunkt ist markiert. Die gestrichelte Gerade bei minus eins bleibt vollständig unterhalb der Parabel.",
      draw({ctx,p,m,model},g){
        if(!model.show)return;
        dot(ctx,...g.point(0,0),9,p.glow,p.ink,2.5);
        line(ctx,[g.point(g.x0,-1),g.point(g.x0+4.5*m.range(.48,2.86),-1)],p.mark,4,[10,7]);
      }})
  },
  "13H/11A":{
    source:"m11a05",goal:"Eine rationale Annäherung von ihrem Grenzwert unterscheiden",
    task:"Bei jeder weiteren Stelle von √2 behältst du nur die Ziffern bis dahin, ohne aufzurunden. Es gilt 1,414² < 2 < 1,415². Wie breit ist diese letzte Klammer? Muss der Grenzwert der endlichen Dezimalzahlen selbst rational sein?",
    fields:[number("width","Breite der Klammer","1/1000",{wrong:"Ziehe die linke Grenze von der rechten ab. Die letzten Ziffern unterscheiden sich um ein Tausendstel."}),
      choice("limit","Was folgt aus den rationalen Folgengliedern?",{finite:"Der Grenzwert ist die letzte ausgeschriebene Zahl 1,414.",rational:"Der Grenzwert muss rational sein, weil jedes Folgenglied rational ist.",real:"Der Grenzwert kann irrational sein. Hier ist er √2."},"real",
        {wrong:"Jede abgebrochene Dezimalzahl ist ein Bruch. Das allein sagt nichts über die Darstellbarkeit ihres Grenzwerts als Bruch."})],
    hint:"Nach n Nachkommastellen ist der Rest kleiner als 10 hoch −n. Kein endlicher Abbruch erreicht √2 genau.",
    solution:"Die Breite ist 1,415 − 1,414 = 0,001. Nach n Stellen ist der Fehler kleiner als 10 hoch −n und wird beliebig klein. Alle abgeschnittenen Zahlen sind rational, ihr Grenzwert √2 ist irrational. Die sichtbaren Ziffern allein beweisen die Irrationalität nicht.",
    transfer:"In 13H fragst du, welche Lücken ein Zahlbereich lässt. Die rationalen Zahlen reichen für diese Grenzbildung nicht aus. In den reellen Zahlen liegt der gesuchte Wert. Die nächste Erweiterung löst ein anderes Problem, die Gleichung x² = −1.",
    picture:rootScales(2,{paper:"linen",start:["Wo liegt",root(2),"?"],
      finish:["1,414 <",root(2),"< 1,415"],
      alt:"Der Wert der Wurzel aus zwei ist auf zwei Skalen markiert. Ein Zehntel der oberen Skala wird unten zur ganzen Breite.",
      explain:"Zwei weitere Vergrößerungen führen zum Intervall von 1,414 bis 1,415. Die Marke liegt auch dort im Inneren."})
  },
  "13H/10C":{
    source:"m10c02",goal:"Eine Vierteldrehung am Einheitskreis in Koordinaten übersetzen",
    task:"Der Punkt P(3/5 | 4/5) liegt auf dem Einheitskreis. Drehe ihn um den Ursprung um 90° gegen den Uhrzeigersinn. Welche Koordinaten hat P′?",
    fields:[number("x","x-Koordinate von P′","-4/5",{wrong:"Die ursprüngliche Höhe wird zur Strecke nach links. Denke an das Vorzeichen."}),
      number("y","y-Koordinate von P′","3/5",{wrong:"Der ursprüngliche Schritt nach rechts wird nach der Drehung zu einem Schritt nach oben."})],
    hint:"Drehe die beiden Komponenten getrennt. Der Pfeil (1 | 0) geht auf (0 | 1), der Pfeil (0 | 1) auf (−1 | 0).",
    solution:"Die Vierteldrehung schickt (x | y) auf (−y | x). Also ist P′ = (−4/5 | 3/5). Die Länge bleibt 1, denn (−4/5)² + (3/5)² = 1.",
    transfer:"In 13H bekommst du für diese Drehung eine Rechenoperation. Die Multiplikation mit i dreht jeden Zeiger um eine Vierteldrehung. Zweimal angewandt erhältst du eine halbe Drehung und damit das Negative.",
    picture:unfold({paper:"night",body:403,foot:123,develop:3.72,start:["P",parens([frac(3,5),"|",frac(4,5)])],
      finish:["P′",parens([frac("−4",5),"|",frac(3,5)])],
      alt:"Der Radius zum Punkt P zeigt nach rechts oben. Waagerechte und senkrechte Strecken geben seine Komponenten an.",
      explain:"Der Radius dreht sich gegen den Uhrzeigersinn ins zweite Viertel des Kreises. Die alte Höhe zeigt anschließend nach links.",
      draw({ctx,p,progress,done}){
        const c=[380,204],r=155,start=Math.atan2(4,3),end=start+progress*Math.PI/2;
        const A=orbitPoint(c,r,start),B=orbitPoint(c,r,end);
        unitCircle(ctx,p,c,r,end,{sweep:false});
        if(progress){
          line(ctx,[c,A],p.ink,3,[9,8]);
          wedge(ctx,p,A,c,B,{r:65,ink:p.other,fill:.18});
          dot(ctx,...A,7,p.paper,p.ink,2);
        }
        if(done){
          rightMark(ctx,p,A,c,B,{size:31});
          haloLabel(ctx,p,"P′",B[0]-24,B[1]-19,{size:32});
        }
        haloLabel(ctx,p,"P",A[0]+22,A[1]-22,{size:31});
      }})
  },
  "13I/13D":{
    source:"m13d02",goal:"Das Matrixprodukt als gewichtete Summe der Spalten ausführen",
    task:"Eine Matrix hat die erste Spalte (1 | −1) und die zweite Spalte (2 | 1). Sie wirkt auf den Spaltenvektor (2 | 1). Bestimme die beiden Komponenten des Bildes.",
    fields:[number("x","Erste Komponente",4,{wrong:"Multipliziere die erste Zeile (1 | 2) mit den Eingaben 2 und 1 und addiere."}),
      number("y","Zweite Komponente",-1,{wrong:"In der zweiten Zeile wird −1 mit 2 und 1 mit 1 multipliziert. Addiere mit Vorzeichen."})],
    hint:"Nimm zweimal die erste Spalte und einmal die zweite. Beide Spalten haben dieselben beiden Zeilen.",
    solution:"2 · (1 | −1) + 1 · (2 | 1) = (4 | −1). Hier sind die Einträge Verschiebungen mit Vorzeichen. Eine Übergangsmatrix für Anteile hätte dagegen nur nichtnegative Einträge.",
    transfer:"In 13I sind die Spalten die Bilder der beiden Einheitsvektoren. Weil eine lineare Abbildung die Summe und die Faktoren respektiert, legen diese zwei Bilder bereits die ganze Abbildung der Ebene fest.",
    picture:arrowRun([1,-1],[2,1],2,1,{paper:"night",columns:true,
      alt:"Die Spalten der Matrix erscheinen als zwei Pfeile. Die Eingabe ist zwei, eins.",
      explain:"Zweimal der durchgezogene und einmal der gestrichelte Pfeil ergeben die Gesamtverschiebung vier, minus eins."})
  },
  "13I/12G":{
    source:"m12g02",goal:"Mit dem Skalarprodukt einen Summanden gezielt zum Verschwinden bringen",
    task:"Sei u = (1 | 2 | 2) und v = (2 | 1 | −2). Bestimme u · v. Wenn die Vektorgleichung a u + b v = 0 gilt, welchen Wert muss a dann haben?",
    fields:[number("dot","Skalarprodukt von u und v",0,{wrong:"Das letzte Komponentenprodukt hat ein Minuszeichen. Addiere alle drei Produkte."}),
      number("factor","Erzwungener Wert für a",0,{wrong:"Bilde auf beiden Seiten das Skalarprodukt mit u. Dann bleibt a · (u · u) = 0 übrig. u hat eine positive Länge."})],
    hint:"Verteile das Skalarprodukt über die Summe. u · (a u + b v) = a · (u · u) + b · (u · v).",
    solution:"u · v = 2 + 2 − 4 = 0. Das Skalarprodukt mit u liefert 9a + 0b = 0. Also a = 0. Da v vom Nullvektor verschieden ist, folgt aus b v = 0 ebenso b = 0.",
    transfer:"In 13I heißt diese Eigenschaft lineare Unabhängigkeit. Senkrechte, von null verschiedene Vektoren sind unabhängig. Für Unabhängigkeit müssen die Richtungen aber nicht zwingend senkrecht sein.",
    picture:working([["a u + b v = 0","Ausgangspunkt"],["u · v = 0      u · u = 9","Skalarprodukte"],
      ["9a + 0b = 0","mit u multipliziert"],["a = 0      b = 0","v ist ungleich null"]],
      {paper:"linen",height:405,alt:"Eine Linearkombination aus u und v ergibt den Nullvektor.",
        explain:"Das Skalarprodukt mit u entfernt den zweiten Summanden. Neunmal a ist null. Damit müssen beide Faktoren null sein."})
  },
  "13I/11J":{
    source:"m11j05",goal:"Erreichbare Zielwerte und die Zahl der zugehörigen Lösungen trennen",
    task:"Du suchst reelle x und y mit x + 2y = 3 und 2x + 4y = c. Für welches c ist das möglich? Wie viele Lösungen gibt es dann?",
    fields:[number("target","Passender Wert c",6,{wrong:"Beide Koeffizienten der zweiten Zeile sind das Doppelte der ersten. Was muss dann auf der rechten Seite stehen?"}),
      choice("how","Zahl der Lösungen für dieses c",{one:"Eine, weil zwei Gleichungen vorliegen.",none:"Keine, weil beide Zeilen dieselbe Richtung haben.",many:"Unendlich viele, weil eine freie Variable bleibt."},"many",
        {wrong:"Setze das passende c ein. Ziehe von der zweiten Gleichung das Doppelte der ersten ab."})],
    hint:"Nach der Elimination bleibt 0 = c − 6. Prüfe, wann das eine wahre Aussage ist.",
    solution:"Nur c = 6 ist möglich. Dann ist die zweite Zeile eine Folge der ersten. Jede Wahl y = t führt zu einer Lösung x = 3 − 2t. Für jedes andere c liegen zwei verschiedene parallele Geraden vor.",
    transfer:"In 13I beschreibt die Menge der erreichbaren Zielpaare das Bild einer Abbildung. Alle Lösungen für dasselbe Ziel unterscheiden sich um einen Vektor, den die Abbildung auf null schickt.",
    picture:plotStudy({paper:"tide",x:[-3,6],y:[-2,4],graphs:[x=>(3-x)/2],square:true,view:[74,62,607,249],body:391,
      start:"x + 2y = 3      2x + 4y = c",finish:"c = 6     (3 − 2t | t)",
      alt:"Die erste Gerade beschreibt die Punkte mit x plus zweimal y gleich drei.",
      explain:"Eine parallele Gerade nähert sich der ersten. Beim passenden c fallen sie zusammen. Drei der unendlich vielen gemeinsamen Punkte sind markiert.",
      draw({ctx,p,model,progress,done},g){
        if(!model.show)return;
        const c=10-4*progress;
        curve(ctx,g,x=>(c-2*x)/4,p.mark,{width:3.8,dash:[12,12]});
        if(done)for(const y of [0,1,2])dot(ctx,...g.point(3-2*y,y),8,p.glow,p.ink,2.4);
      }})
  },
  "13J/11A":{
    source:"m11a05",goal:"Den ersten Index für eine strenge Fehlerschranke finden",
    task:"Für n = 1, 2, 3, … hat eine Annäherung den Fehler 2/n. Wie klein kann N sein, damit für jedes n ≥ N der Fehler streng kleiner als 0,1 ist?",
    fields:[number("threshold","Kleinster Index N",21,{wrong:"Bei n = 20 ist 2/n genau 0,1. Die Grenze selbst zählt bei einer strengen Ungleichung nicht mit."})],
    hint:"Multipliziere 2/n < 1/10 mit 10n. Dieser Faktor ist für alle zugelassenen n positiv.",
    solution:"Die Ungleichung ist gleichbedeutend mit n > 20. Der erste ganze Index ist 21. Alle späteren Indizes erfüllen sie ebenfalls, weil 2/n für positives n abnimmt. Für die Bedingung ≤ 0,1 hätte bereits 20 gereicht.",
    transfer:"In 13J wird aus einer gewünschten Genauigkeit eine begründete Stoppregel. Eine kleine Abweichung in einem einzigen Versuch genügt noch nicht für die Aussage über alle folgenden Schritte.",
    picture:(()=>{
      const limit=band(0,.1),N=Number(inverseTail(2,.1));
      const camera=plotFlight([[4,28],[0,.56]],[[17,24],[.08,.125]],{dx:[4,2,1],dy:[.1,.05,.02,.01],gapX:34,gapY:34});
      return unfold({paper:"tide",body:367,foot:131,develop:5.72,start:[frac(2,"n"),"< 0,1"],finish:"n > 20     ⇒     N = 21",
        alt:"Die Einzelwerte der Fehlerfolge sinken. Die Aufgabe verlangt einen Fehler streng unter einem Zehntel.",
        explain:"Die vergrößerte Ansicht zeigt einen offenen Punkt am Rand bei zwanzig und den ersten ausgefüllten darunter bei einundzwanzig.",
        draw({ctx,p,m,model,done}){
          const {g,dx,dy}=camera(model.show?m.range(.74,4.95):0);
          limitPlot(ctx,p,g,{value:n=>new Fraction(2,n),band:model.show?limit:null,entry:done?N:null,
            focus:done?N:null,r:6.5,axes:{dx,dy,xTitle:"n",yTitle:"Fehler",size:23}});
        }});
    })()
  },
  "13J/12C":{
    source:"m12c06",goal:"Zwei Newton-Schritte auf eine mögliche Wiederholung prüfen",
    task:"Für f(x) = x³ − 2x + 2 startet das Newton-Verfahren bei 0. Welche Werte folgen in den ersten beiden Schritten? Was folgt daraus bei exakter Rechnung?",
    fields:[number("one","Erster Folgewert",1,{wrong:"f(0) = 2 und f′(0) = −2. Ziehe den Quotienten vom Startwert ab."}),
      number("two","Zweiter Folgewert",0,{wrong:"Bei x = 1 sind sowohl f als auch f′ gleich 1. Ziehe 1/1 von 1 ab."}),
      choice("next","Weiterer Verlauf",{close:"Das Verfahren nähert sich der Nullstelle zwischen 0 und 1.",loop:"Die beiden Werte wechseln sich unbegrenzt ab.",stop:"Das Verfahren bricht wegen einer waagerechten Tangente ab."},"loop",
        {wrong:"Ist ein Wert erneut erreicht, liefert dieselbe Rechenregel von dort exakt denselben nächsten Schritt."})],
    hint:"Verwende x neu = x − f(x)/f′(x) mit f′(x) = 3x² − 2. Die beiden benötigten Tangenten haben verschiedene Steigungen.",
    solution:"Aus 0 wird 0 − 2/(−2) = 1. Aus 1 wird 1 − 1/1 = 0. Weder 0 noch 1 ist eine Nullstelle. Jede weitere Zweierfolge führt wieder zum gleichen Ausgangspunkt.",
    transfer:"In 13J vergleichst du schnelle Verfahren mit abgesicherten Einschließungen. Eine jeweils vorhandene Tangente garantiert noch keine Konvergenz. Auch die Wahl des Startwerts zählt.",
    picture:(()=>{
      const f=schoolPolynomial("x^3-2*x+2"),step=newton(f),one=step(0),two=step(one.next);
      return plotStudy({paper:"night",x:[-1,2],y:[-1,4],dx:.5,dy:1,yTitle:"f(x)",graphs:[f.value],
        develop:6.8,start:"f(x) = x³ − 2x + 2",finish:"0  →  1  →  0  →  1  →  …",
        alt:"An der Kurve ist der erste Berührpunkt bei x gleich null markiert.",
        explain:"Die erste Tangente trifft die Achse bei eins, die nächste bei null. Die Konstruktion schließt sich zu einem Kreis von Rechenschritten.",
        draw({ctx,p,m,model},g){
          for(const [i,s] of [one,two].entries()){
            const t=i*3.21;
            if(i&&(!model.show||m.t<t))continue;
            const on=Number(model.show);
            newtonTrace(ctx,p,g,f,s,{ink:i?p.mark:p.ink,tangent:on*m.range(t+.12,t+1),
              walk:on*m.range(t+1,t+2.06),back:on*m.range(t+2.08,t+3.15)});
          }
        }});
    })()
  },
  "13J/13A":{
    source:"m13a04",goal:"Aus dem lokalen Fehler einen ganzen Gültigkeitsbereich ableiten",
    task:"Bei x = 2 hat f(x) = 2x² + 1 die Tangente L(x) = 8x − 7. Wie groß darf der Abstand d von 2 höchstens sein, damit für alle x mit |x − 2| ≤ d der Höhenfehler höchstens 0,02 beträgt?",
    fields:[number("radius","Größter Abstand d","1/10",{wrong:"Fasse f(x) − L(x) als 2(x − 2)² zusammen. Die Bedingung an das Quadrat ist noch keine Bedingung an den Abstand selbst."})],
    hint:"Setze x = 2 + h. Welche konstanten und linearen Summanden heben sich beim Subtrahieren weg?",
    solution:"f(x) − L(x) = 2x² − 8x + 8 = 2(x − 2)². Daher ist 2d² ≤ 0,02 genau dann erfüllt, wenn 0 ≤ d ≤ 0,1. Die beiden Randpunkte 1,9 und 2,1 schöpfen die Toleranz aus.",
    transfer:"In 13J brauchst du verlässliche Fehlerschranken. Hier liefert der quadratische Rest die Schranke direkt. Für eine kompliziertere Funktion benötigst du oft eine Abschätzung auf einem ganzen Intervall.",
    picture:plotStudy({paper:"meadow",x:[1.8,2.2],y:[0,.08],dx:.05,dy:.02,yTitle:"Fehler   f(x) − L(x)",graphs:[x=>2*(x-2)**2],
      start:"f(x) − L(x) ≤ 0,02",finish:"1,9 ≤ x ≤ 2,1",
      alt:"Die Fehlerkurve berührt die Nulllinie bei zwei und steigt nach beiden Seiten an.",
      explain:"Die horizontale Grenze bei 0,02 trifft die Fehlerkurve bei 1,9 und 2,1. Der gesamte Bereich dazwischen erfüllt die Bedingung.",
      draw({ctx,p,model,progress},g){
        line(ctx,[g.point(1.8,.02),g.point(2.2,.02)],p.mark,3.8,[9,8]);
        if(!model.show)return;
        const h=progress*.1;
        box(ctx,g.x(2-h),g.y(.02),2*g.sx*h,g.sy*.02,p.mark+"2b");
        for(const x of [2-h,2+h])dot(ctx,...g.point(x,2*h*h),8,p.glow,p.ink,2.4);
      }})
  },
  "13K/12J":{
    source:"m12j04",goal:"Bei fehlenden Beobachtungen Schätzung und gesicherte Grenzen unterscheiden",
    task:"Von 100 Saatplätzen wurden 80 erfasst. Auf 64 davon ist etwas gekeimt. Für die übrigen 20 fehlen alle Daten. Gib den Anteil unter den erfassten Plätzen und den kleinsten und größten möglichen Anteil im ganzen Beet an. Trage jeweils die Prozentzahl ein.",
    fields:[number("known","Bei den Erfassten in %",80,{wrong:"Hier zählen nur die 80 tatsächlich erfassten Plätze als Grundgesamtheit für die Rechnung."}),
      number("least","Im ganzen Beet mindestens in %",64,{wrong:"Nimm für die untere Grenze an, dass auf keinem der fehlenden Plätze etwas gekeimt ist. Beziehe auf alle 100."}),
      number("most","Im ganzen Beet höchstens in %",84,{wrong:"Im günstigsten Fall kommen alle 20 fehlenden Plätze zu den bekannten 64 hinzu."})],
    hint:"Trenne zwei Bezugsgrößen. Für den ersten Anteil teilst du durch 80, für die beiden Grenzen durch 100.",
    solution:"Unter den Erfassten sind es 64/80 = 80 %. Im Beet können es 64 bis 84 von 100 sein. Beide Grenzen sind erreichbar. Der Bereich ist eine logische Folge der vollständigen und der fehlenden Angaben, ohne eine Annahme über zufällige Auswahl.",
    transfer:"In 13K prüfst du ein Gutachten auf blinde Flecken. Wenn gerade dunkle oder schwer erreichbare Stellen fehlen, kann eine Hochrechnung verzerrt sein. Die beiden Extremfälle legen offen, wie stark die Antwort von den fehlenden Angaben abhängt.",
    picture:missingPlants(Array.from({length:80},(_,i)=>Number(i%5!==4)),{start:"Erfasst    64 von 80 gekeimt",finish:"64 % ≤ Anteil ≤ 84 %",
      alt:"Zwei Darstellungen desselben Beets. Acht Spalten mit zusammen 64 Keimlingen sind identisch. Zwei weitere Spalten sind verdeckt.",
      explain:"Im linken Gedankenversuch ist auf den letzten zwanzig Plätzen nichts gekeimt, im rechten auf allen. Die bekannten Plätze bleiben gleich."})
  },
  "13K/12L":{
    source:"m12l02",goal:"Zwei Verläufe an denselben Messwerten prüfen und ihre Bilanzen vergleichen",
    task:"Am Anfang und nach zwei Minuten misst man jeweils 1 L/min Zufluss. Modell A setzt r(t) = 1 an. Modell B verwendet r(t) = 1 + 3t(2 − t). Wie viel Wasser liefern die beiden Modelle in diesen zwei Minuten? Welchen Schluss lassen die beiden Messungen zu?",
    fields:[number("a","Zufluss nach Modell A in L",2,{wrong:"Die konstante Rate wird mit der Dauer multipliziert."}),
      number("b","Zufluss nach Modell B in L",6,{wrong:"Die Rate ist 1 + 6t − 3t². Verwende die Stammfunktion t + 3t² − t³."}),
      choice("claim","Aussagekraft",{one:"Nur A passt, weil beide Messwerte gleich sind.",two:"Beide passen, aber die Gesamtmenge ist durch die zwei Messwerte allein nicht bestimmt.",higher:"Nur B passt, weil die mittlere Rate größer sein muss als die Randwerte."},"two",
        {wrong:"Setze bei beiden Modellen die Zeitpunkte 0 und 2 ein. Welche Messung gibt Auskunft über das Innere des Intervalls?"})],
    hint:"Vergleiche erst die beiden Enden, dann die Integrale. Eine zusätzliche Messung in der Mitte könnte die Modelle unterscheiden.",
    solution:"A liefert 1 · 2 = 2 Liter. Für B ergibt die Stammfunktion bei 2 den Wert 2 + 12 − 8 = 6, bei 0 den Wert 0. Beide treffen dieselben Randmessungen. Bei Minute 1 würden sie 1 und 4 L/min voraussagen.",
    transfer:"In 13K legst du offen, welche Annahme eine Lücke zwischen Messungen schließt. Im Gutachten gehören Beobachtung, Annahme und die daraus abgeleitete Bilanz in getrennte Aussagen.",
    picture:plotStudy({paper:"tide",x:[0,2],y:[0,5],dx:.5,dy:1,xTitle:"min",yTitle:"L/min",dots:[[0,1],[2,1]],
      start:"r(0) = r(2) = 1",finish:"A    2 L       B    2 L + 4 L",develop:4.83,
      alt:"Zwei Messpunkte liegen auf derselben Höhe. Der Verlauf dazwischen ist offen.",
      explain:"Ein waagerechter Verlauf und ein Bogen verbinden dieselben Messpunkte. Die zusätzliche Fläche unter dem Bogen entspricht vier Litern.",
      draw({ctx,p,m,model},g){
        if(!model.show)return;
        const u=m.range(.08,1.56),v=m.range(1.76,4.27),f=x=>1+3*x*(2-x);
        if(u){
          signedRegion(ctx,p,g,()=>1,0,2*u);
          line(ctx,[g.point(0,1),g.point(2*u,1)],p.other,4.8);
        }
        if(v){
          const a=Array.from({length:101},(_,i)=>{const x=2*v*i/100;return g.point(x,f(x));});
          ctx.beginPath();ctx.moveTo(...g.point(0,1));
          for(const q of a)ctx.lineTo(...q);
          ctx.lineTo(...g.point(2*v,1));ctx.closePath();ctx.fillStyle=p.mark+"51";ctx.fill();
          line(ctx,a,p.mark,4.7,[11,7]);
        }
      }})
  },
  "13K/13A":{
    source:"m13a02",goal:"Vor der Umkehrung einer Messformel den zulässigen Bereich festlegen",
    task:"Eine Höhenmessung liefert das dimensionslose Signal S(h) = (h − 3)² für 0 ≤ h ≤ 6, h als Zahl in Metern. Die Anzeige steht auf 4. Welche beiden Höhen passen? Welche bleibt übrig, wenn der Messort sicher über 3 m liegt?",
    fields:[number("low","Kleinere Höhe in m",1,{wrong:"Für den linken Ast gilt h − 3 = −2. Die Höhe selbst ist trotzdem positiv."}),
      number("high","Größere Höhe in m",5,{wrong:"Für den rechten Ast gilt h − 3 = 2."}),
      number("after","Mit Zusatzwissen in m",5,{wrong:"Nur eine der beiden Höhen ist größer als 3."})],
    hint:"Beide Zahlen, die quadriert 4 ergeben, liefern einen möglichen Abstand mit Vorzeichen. Prüfe danach die Grenzen für h.",
    solution:"h − 3 = ±2 liefert h = 1 und h = 5. Beide liegen im erlaubten Bereich. Die Zusatzinformation h > 3 lässt nur 5 m zu. Auf dem rechten Ast steigt die Funktion streng und die Umkehrung ist dort eindeutig.",
    transfer:"In 13K fragst du, welche Information aus den Messdaten selbst stammt. Die Wahl des rechten Astes muss hier aus einer zusätzlichen Beobachtung oder einer begründeten Einschränkung kommen.",
    picture:plotStudy({x:[0,6],y:[0,10],dx:1,dy:2,xTitle:"h",yTitle:"S(h)",paper:"meadow",graphs:[h=>(h-3)**2],
      start:"(h − 3)² = 4",finish:"h > 3     ⇒     h = 5",develop:4.2,
      alt:"Das Signal sinkt bis zur Höhe drei auf null und steigt dann wieder an.",
      explain:"Die Linie beim Messwert vier trifft die Kurve bei eins und fünf. Die Einschränkung auf den rechten Ast markiert fünf.",
      draw({ctx,p,m,model},g){
        if(!model.show)return;
        testLine(ctx,p,g,4,[1,5],{ink:p.ink});
        const u=m.range(1.65,4.06);
        if(u){
          curve(ctx,g,h=>(h-3)**2,p.mark,{start:3,end:3+3*u,width:6});
          if(u===1)dot(ctx,...g.point(5,4),13,p.glow,p.ink,3.8);
        }
      }})
  },
  "13L/13K":{
    source:"m13k05",goal:"Den höchsten mit zwei Beobachtungen vereinbaren Pegel begründen",
    task:"Der Wasserstand liegt anfangs bei 1 m und nach 4 h bei 2 m. In jedem Zeitabschnitt beträgt die absolute Änderung höchstens 0,5 m je Stunde mal Abschnittsdauer. Wie hoch kann der Pegel zwischendurch höchstens steigen? Wann lässt sich diese Höhe erreichen?",
    fields:[number("high","Höchstmöglicher Pegel in m","5/2",{wrong:"Vom Anfang aus gilt h ≤ 1 + 0,5t. Vom Ende aus gilt zugleich h ≤ 2 + 0,5(4 − t). Die kleinere Schranke entscheidet."}),
      number("when","Zeit nach Beginn in h",3,{wrong:"Setze die beiden oberen Grenzen gleich. Auf der einen Seite steigt die zulässige Höhe, auf der anderen fällt sie."})],
    hint:"Vorwärts und rückwärts rechnen. Am Schnittpunkt der zwei oberen Begrenzungen steht am meisten Spielraum nach oben zur Verfügung.",
    solution:"Aus 1 + 0,5t = 2 + 0,5(4 − t) folgt t = 3 und damit h = 2,5 m. Dieser Wert ist erreichbar. Drei Stunden mit 0,5 m/h steigen und dann eine Stunde mit derselben Geschwindigkeit fallen erfüllt beide Messungen und die Änderungsgrenze.",
    transfer:"In 13L prüfst du eine Kapazität gegen ungünstige zulässige Verläufe. Ein oberer Wert allein kann zu großzügig sein. Ein konkreter Verlauf, der ihn erreicht, zeigt hier die Schärfe der Grenze.",
    picture:(()=>{
      const E=levelEnvelope([{t:0,value:1},{t:4,value:2}],.5),board=envelopePlot(E,[0,3.5],{dx:1,dy:.5});
      return unfold({paper:"tide",body:403,develop:5.48,start:"h(0) = 1 m       h(4) = 2 m",finish:"1 + 0,5 · 3 = 2,5",
        alt:"Zwei Punkte geben den Pegel nach null und vier Stunden an. Dazwischen liegt eine Messlücke.",
        explain:"Die Schranken beider Messungen überlagern sich. Die obere Grenze des gemeinsamen Bereichs erreicht nach drei Stunden zweieinhalb Meter.",
        draw({ctx,p,m,model,done}){
          const k=Number(model.show);
          board.paint(ctx,p,{fans:[k*m.range(.12,1.98),k*m.range(1.48,3.37)],intersection:k*m.range(3.38,4.6),
            top:k*m.range(4.65,5.25),time:done?3:null});
        }});
    })()
  },
  "13L/9G":{
    source:"m09g09",goal:"Aus einer Grundfläche und einer Wassermenge den Pegelanstieg bestimmen",
    task:"Ein quaderförmiges Becken ist innen 40 cm lang, 30 cm breit und 20 cm hoch. Das Wasser steht 4 cm hoch. Jetzt kommen 3,6 Liter dazu. Um wie viel steigt der Spiegel und wie hoch steht er danach?",
    fields:[number("rise","Anstieg in cm",3,{wrong:"3,6 Liter sind 3600 Kubikzentimeter. Teile diese Menge durch die Grundfläche in Quadratzentimetern."}),
      number("level","Neue Höhe in cm",7,{wrong:"Zur bisherigen Höhe von 4 cm kommt nur der berechnete Anstieg hinzu."})],
    hint:"Eine Schicht von 1 cm Höhe hat das Volumen 40 · 30 · 1 Kubikzentimeter. Wie viele dieser Schichten passen in 3,6 Liter?",
    solution:"Die Grundfläche ist 1200 cm². Ein Zentimeter Höhe entspricht 1,2 Litern. 3,6 Liter heben den Spiegel um 3 cm auf 7 cm. Die Kapazitätsgrenze von 20 cm bleibt unangetastet.",
    transfer:"In 13L wird die erforderliche Bauhöhe aus einer bilanzierten Wassermenge berechnet. Das einfache Teilen durch die Grundfläche funktioniert hier, weil die waagerechten Querschnitte überall gleich groß sind.",
    picture:(()=>{
      const tank=cuboidTank(40,30),change=tank.level(3.6).number();
      return unfold({paper:"linen",body:392,foot:134,develop:3.72,start:"Start    4 cm       Zufluss    3,6 L",finish:["Δh =",frac("3600 cm³","1200 cm²"),"= 3 cm"],
        alt:"Das durchsichtige Becken mit Grundseiten vierzig und dreißig Zentimeter ist vier Zentimeter hoch gefüllt.",
        explain:"Die Ausgangslinie bleibt als Marke bei vier Zentimetern stehen. Der Spiegel steigt um drei Zentimeter bis sieben.",
        draw({ctx,p,progress,done}){
          const ticks=Array.from({length:21},(_,i)=>[i*9.5,(i%4===0&&(i!==8||!done))||i===7&&done?i:null]);
          trough(ctx,p,{x:156,y:312,scale:9.5,length:40,depth:30,height:20,ticks,level:4+change*progress,mark:4});
        }});
    })()
  },
  "13L/12L":{
    source:"m12l04",goal:"Die Unsicherheit des Anfangsbestands und der Rate in dieselbe Einheit bringen",
    task:"Ein Speicher enthält laut Messung anfangs 4 L, mit höchstens 0,2 L Abweichung. Für fünf Minuten meldet ein Sensor r(t) = 1,5 + 0,2t in L/min, t in Minuten. Der wahre Zufluss weicht zu jeder Zeit um höchstens 0,1 L/min ab. Es gibt keinen Abfluss und genügend Platz. Bestimme den berechneten Endbestand sowie die kleinste und größte mögliche tatsächliche Menge.",
    fields:[number("value","Endbestand laut Rechnung in L",14,{wrong:"Integriere die gemeldete Rate von 0 bis 5 und addiere 4 L."}),
      number("low","Kleinste Menge in L","13.3",{wrong:"Rechne mit 3,8 L am Anfang und ziehe von der gemeldeten Rate durchgehend 0,1 L/min ab."}),
      number("high","Größte Menge in L","14.7",{wrong:"Zur Anfangsabweichung 0,2 L kann fünf Minuten lang der maximale positive Ratenfehler hinzukommen."})],
    hint:"Die angezeigte Mengenänderung ist das Integral der Rate. Für die ungünstigsten Fälle dürfen beide Abweichungen dasselbe Vorzeichen haben.",
    solution:"Die gemeldete Änderung ist 1,5 · 5 + 0,1 · 5² = 10 Liter. Der Endbestand laut Messung ist 14 Liter. Die mögliche Abweichung wächst bis auf 0,2 + 5 · 0,1 = 0,7 Liter. Die beiden Grenzen 13,3 und 14,7 Liter sind durch gleichgerichtete Abweichungen erreichbar.",
    transfer:"In 13L soll der Entwurf die angegebenen Toleranzen aushalten. Eine sichere Grenze unter Annahmen hat eine andere Bedeutung als ein wahrscheinlicher Wert aus einer Stichprobe.",
    picture:plotStudy({paper:"night",x:[0,5],y:[0,16],dx:1,dy:4,xTitle:"min",yTitle:"Bestand in L",graphs:[t=>4+1.5*t+.1*t*t],
      develop:4.7,start:"r(t) = 1,5 + 0,2t",finish:"13,3 L ≤ V(5) ≤ 14,7 L",
      alt:"Eine mittlere Bestandskurve beginnt bei vier Litern. Die angezeigte Rate nimmt mit der Zeit zu.",
      explain:"Um die mittlere Kurve wächst ein Bereich. Die maximalen Abweichungen steigen von 0,2 Litern am Anfang auf 0,7 Liter nach fünf Minuten.",
      draw({ctx,p,progress},g){
        if(!progress)return;
        const x=5*progress,f=t=>4+1.5*t+.1*t*t;
        for(const sign of [-1,1]){
          const edge=t=>f(t)+sign*(.2+.1*t);
          curve(ctx,g,edge,p.mark,{width:3.5,dash:[8,5],end:x});
          dot(ctx,...g.point(x,edge(x)),6,p.glow,p.ink,1.8);
        }
        line(ctx,[g.point(x,f(x)-.2-.1*x),g.point(x,f(x)+.2+.1*x)],p.mark,2.5);
      }})
  },
  "13L/10I":{
    source:"m10i03",goal:"Den Ertrag mit derselben Niederschlagsmenge vergleichen",
    task:"Vor einem Umbau fielen bei drei Schauern 4, 6 und 8 Liter auf dasselbe Dach. Im Fass kamen 3, 4,5 und 6 Liter an. Danach fielen 6, 8 und 10 Liter und im Fass kamen 4,5, 6 und 7,5 Liter an. Welcher Anteil des Regenwassers kam jeweils insgesamt an? Was belegen die Messungen über den Umbau?",
    fields:[number("before","Anteil vorher als Bruch","3/4",{wrong:"Teile die insgesamt aufgefangenen 13,5 Liter durch alle 18 Liter auf dem Dach."}),
      number("after","Anteil nachher als Bruch","3/4",{wrong:"Teile die 18 Liter im Fass durch die 24 Liter auf dem Dach."}),
      choice("claim","Begründeter Schluss",{better:"Der größere mittlere Ertrag beweist eine bessere Rinne.",same:"Die Anteile sind gleich. Die größere Menge lässt sich hier schon durch mehr Regen erklären.",never:"Die Rinne kann auch bei jedem künftigen Starkregen keinen Unterschied machen."},"same",
        {wrong:"Vergleiche bei den gemeinsamen Regenmengen von 6 und 8 Litern. Welche Bedingungen wurden gar nicht beobachtet?"})],
    hint:"Ein größerer Zähler allein entscheidet den Bruch nicht. Vergleiche zusätzlich die Messpaare mit gleicher Menge auf dem Dach.",
    solution:"Vorher sind es 13,5/18, nachher 18/24, beides 3/4. Bei 6 und bei 8 Litern auf dem Dach stimmen die jeweiligen Erträge sogar direkt überein. Das belegt keine Verbesserung. Über andere Regenstärken oder veränderten Wind sagt der Vergleich wenig.",
    transfer:"In 13L begründest du, was sich vom untersuchten Dach auf das Tal übertragen lässt. Prüfe dabei die Bezugsgröße, den Messbereich und mögliche weitere Ursachen, bevor du eine bauliche Änderung empfiehlst.",
    picture:plotStudy({paper:"meadow",x:[0,12],y:[0,9],dx:2,dy:1,xTitle:"auf dem Dach in L",yTitle:"im Fass in L",
      start:"Vorher    ●         Nachher    ○",finish:["Anteil vorher = Anteil nachher =",frac(3,4)],
      alt:"Drei Punkte vor und drei Ringe nach dem Umbau. Bei sechs und acht Litern auf dem Dach liegen Punkt und Ring übereinander.",
      explain:"Die Gerade mit Steigung drei Viertel geht durch alle sechs Messpaare. Sie stellt eine mögliche proportionale Beziehung dar.",
      draw({ctx,p,progress},g){
        if(progress)line(ctx,[g.point(0,0),g.point(12*progress,9*progress)],p.ink,3.4,[11,8]);
        for(const x of [4,6,8])dot(ctx,...g.point(x,.75*x),7,p.other,p.paper,1.7);
        for(const x of [6,8,10])dot(ctx,...g.point(x,.75*x),13,null,p.mark,3.6);
      }})
  }
};
