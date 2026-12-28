import { number,choice,term } from "../../../shared/math/tasks/answer.js";
import { frac,pow,parens,root } from "../../../shared/math/view/notation.js";
import { working } from "../../../shared/math/scenes/working.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { readAxes,plotStudy } from "../../../shared/math/scenes/read-axes.js";
import { dot,line,label,group,box } from "../../../shared/math/view/draw.js";
import { zoomPlot } from "../../../shared/math/scenes/zoom-plot.js";
import { band,inverseTail } from "../../../shared/math/models/limits.js";
import { Fraction } from "../../../shared/math/core/numbers.js";
import { limitPlot } from "../../../shared/math/view/limits.js";
import { hyperbola,guides } from "../../../shared/math/view/reciprocal.js";
import { reciprocal } from "../../../shared/math/models/reciprocal.js";
import { secant } from "../../../shared/math/models/rates.js";
import { secantView,slopeLine } from "../../../shared/math/view/rates.js";
import { seam } from "../../../shared/math/models/seam.js";
import { seamGraph } from "../../../shared/math/view/seam.js";
import { unitCircle,wavePlot,waveWindow } from "../../../shared/math/view/wave.js";
import { wave } from "../../../shared/math/models/wave.js";
import { plane } from "../../../shared/math/models/plane.js";
import { curve } from "../../../shared/math/view/plot.js";
import { chart } from "../../../shared/math/view/chart.js";
import { schoolPolynomial } from "../../../shared/math/models/polynomial.js";
import { derivative } from "../../../shared/math/models/derivative.js";
import { directedStep } from "../../../shared/math/scenes/directed-step.js";
import { seedCases } from "../../../shared/math/scenes/seed-cases.js";
import { book } from "../../../shared/math/view/book.js";
import { fourFields } from "../../../shared/math/view/contingency.js";
import { contingency } from "../../../shared/math/models/contingency.js";
import { successGroup } from "../../../shared/math/models/bernoulli.js";
import { arrayMath,col } from "../../../shared/math/view/array-math.js";
import { pairPlot } from "../../../shared/math/view/system.js";
import { fixedBar } from "../../../shared/math/view/fixed-bar.js";
import { glazedParts } from "../../../shared/math/scenes/glazed-parts.js";

export const eleven={
  "11A/10J":{
    source:"m10j02",goal:"Den Geltungsbereich von „ab dann immer“ prüfen",
    task:"Eine Folge beginnt bei n = 1 und wechselt für immer zwischen 0 und 2. Die ungeraden Plätze tragen 0. Jemand behauptet, ab einem geeigneten Index N seien alle Werte kleiner als 1. Was widerlegt diese Behauptung?",
    fields:[choice("logic","Wähle die tragfähige Begründung.",{first:"Der zweite Wert ist 2. Ein früher Fehler genügt unabhängig von N.",after:"Für jedes vorgeschlagene N gibt es eine gerade Zahl n ≥ N. Dort steht 2.",some:"Es gibt unendlich viele N, an denen 0 steht."},"after",
      {wrong:"Ein einzelner früher Wert lässt sich durch einen größeren Startindex umgehen. Was geschieht nach jedem neu vorgeschlagenen Start?"})],
    hint:"Wähle für gerades N den Index N selbst. Welcher Nachbar hilft bei ungeradem N?",
    solution:"Ist N gerade, liegt der Gegenfall bei N. Ist N ungerade, liegt er bei N + 1. Also gibt es zu jedem N ein n ≥ N mit Wert 2. Damit scheitert jeder mögliche Startindex.",
    transfer:"In 11A soll eine Folge ab einem Index in einer vorgegebenen Umgebung bleiben. Beliebig viele passende Glieder reichen dafür nicht aus. Entscheidend ist, ob der ganze Rest der Folge hineinpasst.",
    picture:plotStudy({x:[0,12],y:[-.5,2.5],xTitle:"n",yTitle:"Folgenwert",paper:"dusk",body:355,develop:4,
      start:"Ab N immer unter 1?",finish:"N = 9    →    a₁₀ = 2",
      alt:"Zwölf einzelne Punkte wechseln zwischen den Höhen null und zwei. Eine gestrichelte Linie markiert eins.",
      explain:"Die Markierung wandert nach rechts. Auch ab Index neun liegt der nächste gerade Index mit Wert zwei oberhalb der Grenze.",
      axes({ctx,p,progress},g,axes){
        const N=progress===0?0:Math.min(9,3+Math.floor(progress*7));
        const firstEven=N+N%2;
        line(ctx,[g.point(0,1),g.point(12,1)],p.mark,3,[7,6]);
        limitPlot(ctx,p,g,{from:1,value:n=>n%2?0:2,focus:N?firstEven:null,entry:N||null,axes});
      }})
  },
  "11A/10F":{
    source:"m10f02",goal:"Einen möglichen Grenzwert erkennen und begründen",
    task:"Ein Speicher enthält zu Beginn 2 Liter. Jede Runde bleibt die Hälfte des vorhandenen Wassers übrig, danach kommen 5 Liter hinzu. Welcher Inhalt bleibt bei einer weiteren Runde unverändert? Erreicht der Speicher diesen Wert in endlich vielen Runden?",
    fields:[number("fixed","Unveränderter Inhalt in Litern",10,{wrong:"Setze den gleichen Inhalt vor und nach einer Runde an. Was muss seine Hälfte sein?"}),
      choice("arrive","Wird dieser Wert erreicht?",{yes:"Ja, nach drei Runden, weil die Werte ganzzahlig bleiben.",gap:"Nein, der positive Abstand zu diesem Wert halbiert sich in jeder Runde.",away:"Nein, der Abstand zum festen Wert wächst in jeder Runde."},"gap",
        {wrong:"Betrachte den Abstand nach den ersten Schritten 2, 6 und 8."})],
    hint:"Bezeichne den festen Wert mit G. Löse G = G/2 + 5. Ziehe von G den jeweiligen Inhalt ab.",
    solution:"G = G/2 + 5 liefert G = 10. Die Lücke sinkt von 8 über 4 und 2 auf 1 Liter. Allgemein ist 10 − (x/2 + 5) = (10 − x)/2. Nach jeder endlichen Zahl von Runden ist die Lücke noch positiv.",
    transfer:"In 11A formulierst du präzise, wann die Lücke beliebig klein wird. Ein Grenzwert kann dabei unerreicht bleiben. Die Fixpunktgleichung allein beweist noch keine Annäherung.",
    picture:zoomPlot([[-.4,7.5],[0,12]],[[3.5,7.5],[9.42,10.08]],{dy:[2,1,.5,.25,.125],xTitle:"Runde",yTitle:"Inhalt in L",paper:"tide",
      start:"a₀ = 2       aₙ₊₁ = aₙ / 2 + 5",finish:["10 − aₙ =",frac(8,pow(2,"n"))],
      alt:"Die ersten vier Inhalte des Speichers sind zwei, sechs, acht und neun Liter.",
      explain:"Die Skala wird feiner. Auch der siebte Punkt nach dem Start liegt um ein Sechzehntel Liter unter zehn.",
      draw({ctx,p,m,model},g){
        if(model.show)group(ctx,{opacity:m.range(.1,.8)},()=>line(ctx,[g.point(g.x0,10),g.point(g.x1,10)],p.mark,3,[9,7]));
        for(let n=0;n<=7;n++){
          const v=10-8/2**n,x=g.x(n),y=g.y(v),opacity=n<4?1:model.show?m.stagger(n-4,.86,2.77,.32):0;
          group(ctx,{opacity},()=>{
            if(model.show)group(ctx,{opacity:m.range(.1,.8)},()=>line(ctx,[[x,y],[x,g.y(10)]],p.ink,2.3));
            dot(ctx,x,y,7,p.other,p.paper,2.6);
          });
        }
      }})
  },
  "11B/10E":{
    source:"m10e02",goal:"Die beiden Seiten einer ausgeschlossenen Stelle lesen",
    task:"Für x ≠ 0 sei f(x) = 1/x. Bestimme f(−0,1) und f(0,1). Welche Aussage beschreibt das Verhalten für noch kleinere positive Abstände zu null?",
    fields:[number("left","Wert links bei −0,1",-10,{wrong:"Der Kehrwert eines negativen Zehntels ist negativ. Sein Produkt mit −0,1 muss 1 sein."}),
      number("right","Wert rechts bei 0,1",10,{wrong:"Wie viele Zehntel passen in 1?"}),
      choice("trend","Bei weiterer Annäherung",{zero:"Beide Werte rücken gegen null.",up:"Beide Werte werden größer und positiv.",apart:"Die Beträge wachsen auf beiden Seiten, links bleiben die Werte negativ."},"apart",
        {wrong:"Wiederhole den Vergleich mit −0,01 und 0,01."})],
    hint:"Schreibe die beiden Eingaben als −1/10 und 1/10. Tausche beim Kehrwert Zähler und Nenner.",
    solution:"Es gilt f(−0,1) = −10 und f(0,1) = 10. Beim Zehnteln des Abstands verzehnfacht sich der Betrag des Funktionswerts. Die beiden Vorzeichen unterscheiden sich dauerhaft.",
    transfer:"In 11B untersuchst du beide Seiten einer Stelle getrennt. Hier gibt es keinen gemeinsamen endlichen Grenzwert. Das Eintragen einer einzigen Höhe bei x = 0 könnte den Graphen dort nicht stetig machen.",
    picture:plotStudy({x:[-.3,.3],y:[-12,12],dx:.1,dy:5,foot:110,start:["f(x) =",frac(1,"x")],finish:"f(−0,1) = −10      f(0,1) = 10",
      alt:"Die Hyperbel hat einen negativen Ast links und einen positiven rechts der Nullstelle des Nenners.",
      explain:"Zwei Marken laufen bis zu den Eingaben minus und plus ein Zehntel. Dabei erreichen sie die Höhen minus und plus zehn.",
      draw({ctx,p,progress},g){
        const f=reciprocal(1);
        guides(ctx,p,g,0,0,{color:p.ink});
        hyperbola(ctx,p,g,f);
        for(const sign of [-1,1]){
          const x=sign*(3-2*progress)/10,y=f.at(x);
          const v=g.point(x,y);
          line(ctx,[g.point(x,0),v,g.point(0,y)],p.mark,2.8,[6,6]);
          dot(ctx,...v,8,p.glow,p.ink,2.5);
        }
      }})
  },
  "11B/11A":{
    source:"m11a05",goal:"Zwei Folgen mit derselben Grenze vergleichen",
    task:"Die Folgen aₙ = 2 − 4/n und bₙ = 2 + 4/n sind für positive ganze n definiert. Welchen gemeinsamen Grenzwert haben sie? Ab welchem kleinsten Index N liegen beide für alle n ≥ N weniger als 0,5 davon entfernt?",
    fields:[number("limit","Gemeinsamer Grenzwert",2,{wrong:"Der Bruch 4/n wird beliebig klein. Welche Zahl bleibt in beiden Formeln übrig?"}),
      number("start","Kleinster Startindex N",9,{wrong:v=>v==="8"?"Bei n = 8 liegt der Abstand genau auf der Grenze. Er muss kleiner sein.":"Löse 4/n < 0,5 für positive n. Nimm die kleinste zulässige ganze Zahl."})],
    hint:"Beide Abstände sind 4/n. Prüfe, wann sie genau 0,5 sind. Ist diese Grenze eingeschlossen?",
    solution:"Beide Folgen streben gegen 2. Für beide gilt 4/n < 0,5 genau dann, wenn n > 8 ist. Der erste passende Index ist also 9. Danach werden die Abstände immer kleiner.",
    transfer:"Nimm diese Folgen als Eingaben einer Funktion. Sie nähern sich derselben Stelle einmal von links und einmal von rechts. Verschiedene Grenzwerte der Ausgaben würden schon ausreichen, um einen gemeinsamen Grenzwert auszuschließen.",
    picture:zoomPlot([[0,12.5],[-2.5,6.5]],[[6.5,12.5],[1.36,2.64]],{dy:[2,1,.5,.25],xTitle:"n",yTitle:"aₙ und bₙ",paper:"meadow",
      start:"Abstand zu 2",finish:[frac(4,8),"= 0,5    |    ",frac(4,9),"< 0,5"],
      alt:"Je zwei Punkte sind gleich weit von der gemeinsamen Höhe zwei entfernt.",
      explain:"Der vergrößerte Ausschnitt zeigt die Punkte bei acht genau auf den Rändern des offenen Bands. Ab neun liegen beide innen.",
      draw({ctx,p,m,model,phase},g){
        const window=band(2,.5),N=Number(inverseTail(4,window.r));
        const hi=g.y(window.high.number()),lo=g.y(window.low.number());
        const left=g.x(g.x0),right=g.x(g.x1);
        if(model.show)group(ctx,{opacity:m.range(.15,.83)},()=>{
          box(ctx,left,hi,right-left,lo-hi,p.other+"28");
          for(const y of [hi,lo])line(ctx,[[left,y],[right,y]],p.ink,2,[7,6]);
        });
        if(phase===1)group(ctx,{opacity:m.range(4.05,4.65)},()=>line(ctx,[g.point(N,g.y0),g.point(N,g.y1)],p.mark,2.8,[7,5]));
        for(let n=1;n<=12;n++)for(const s of [-1,1]){
          const a=window.a.add(new Fraction(s*4,n)),ink=s===1?p.mark:p.other;
          dot(ctx,...g.point(n,a.number()),6,model.show&&window.side(a)?p.paper:ink,ink,2.4);
        }
      }})
  },
  "11C/10K":{
    source:"m10k02",goal:"Den Differenzenquotienten mit einem Zeitfenster verbinden",
    task:"Auf einem geraden Steg gibt s(t) = t² + 1 die Position eines Wagens in Metern an, t die Zeit in Sekunden. Bestimme die mittlere Geschwindigkeit von t = 1 bis t = 3. Wie groß ist sie von t = 1 bis t = 2?",
    fields:[number("long","Über zwei Sekunden in m/s",4,{wrong:"Am Anfang steht der Wagen bei 2 m. Ziehe diese Position von s(3) ab und teile durch die verstrichene Zeit."}),
      number("short","Über die erste dieser Sekunden in m/s",3,{wrong:"Nun liegt die zweite Position bei s(2) = 5 m. Der Start bleibt bei s(1) = 2 m."})],
    hint:"Zeichne zwei Steigungsdreiecke mit demselben Anfangspunkt. Welchen Unterschied macht die rechte Grenze?",
    solution:"s(1) = 2, s(2) = 5 und s(3) = 10. Das lange Fenster liefert (10 − 2)/(3 − 1) = 4 m/s. Das kürzere liefert (5 − 2)/(2 − 1) = 3 m/s.",
    transfer:"In 11C lässt du das zweite Ende immer näher an t = 1 rücken. Dabei ändern sich Zeitspanne und Wegstrecke zusammen. Du suchst den Grenzwert ihres Verhältnisses.",
    picture:plotStudy({x:[0,3.5],y:[0,12],dx:.5,dy:2,graphs:[t=>t*t+1],xTitle:"t in s",yTitle:"s(t) in m",paper:"tide",
      start:"s(t) = t² + 1",finish:"4 m/s       →       3 m/s",develop:3.8,
      alt:"Eine gekrümmte Wegkurve mit dem Anfangspunkt bei einer Sekunde und dem zweiten Punkt bei drei Sekunden.",
      explain:"Die Sekante über zwei Sekunden hat die Steigung vier. Beim Verkürzen des Fensters auf eine Sekunde wird die Sekantensteigung drei.",
      draw({ctx,p,m,model},g){
        const f=t=>t*t+1,t=model.show?m.range(.98,3.4):0;
        const rate=secant(f,1,3-t);
        if(t)slopeLine(ctx,p,g,[1,2],4,{width:2.6,ink:p.ink,dash:[8,7]});
        secantView(ctx,p,g,rate,{through:model.show?m.range(.1,.9):0,triangle:model.show,guides:true});
      }})
  },
  "11C/11B":{
    source:"m11b02",goal:"Einen fehlenden Wert stetig ergänzen",
    task:"Für h ≠ 0 ist q(h) = ((3 + h)² − 9)/h. Welchen Wert müsstest du bei h = 0 ergänzen, damit die so erweiterte Funktion stetig ist?",
    fields:[number("fill","Ergänzung bei h = 0",6,{wrong:"Bei h = 0 entsteht im ursprünglichen Term 0/0. Vereinfache für h ≠ 0 und prüfe dann die Nachbarwerte."})],
    hint:"Multipliziere (3 + h)² aus. Nach dem Abziehen von 9 steckt in beiden übrigen Summanden ein h.",
    solution:"Für h ≠ 0 gilt q(h) = (6h + h²)/h = 6 + h. Von links und rechts nähern sich die Werte der 6. Erst mit der zusätzlichen Festlegung q(0) = 6 ist die Lücke stetig geschlossen.",
    transfer:"Der Zähler ist der Zuwachs des Quadrats von 3 auf 3 + h. Das Verhältnis zum Schritt h ist für jeden Schritt ungleich null eine Sekantensteigung. Sein Grenzwert wird in 11C zur Steigung an der Stelle 3.",
    picture:plotStudy({x:[-2,2],y:[3,9],xTitle:"h",yTitle:"q(h)",foot:128,paper:"meadow",
      start:["q(h) =",frac([pow(parens("3 + h"),2),"− 9"],"h")],finish:"q(0) = 6   ergänzt",
      alt:"Der Quotient ist für h gleich null noch nicht definiert. Ein Kreis markiert die Lücke in der Geraden.",
      explain:"Zwei Punkte nähern sich auf der Geraden der Höhe sechs. Erst danach wird der fehlende Punkt bei null eingesetzt.",
      draw({ctx,p,progress,done},g){
        const rule=h=>6+h;
        const joint=seam(0,{left:rule,right:rule,at:done?6:undefined});
        seamGraph(ctx,p,g,joint,{guides:true,ink:p.other,other:p.other,r:10});
        if(!done)for(const h of [-1,1].map(s=>s*(1.7-1.54*progress)))
          dot(ctx,...g.point(h,rule(h)),7,p.glow,p.ink,2.4);
      }})
  },
  "11D/11C":{
    source:"m11c02",goal:"Eine lokale Steigung aus beiden Richtungen bestimmen",
    task:"Für f(x) = x² ist die Sekantensteigung zwischen −1 und −1 + h gesucht. Vereinfache den Quotienten (f(−1 + h) − f(−1))/h für h ≠ 0 zu einem Polynom in h. Gegen welche Zahl geht er für h → 0?",
    fields:[term("slope","Steigung als Term in h","h","h-2",{wrong:"Beim Quadrieren von −1 + h hat der gemischte Term ein negatives Vorzeichen. Ziehe danach noch f(−1) ab."}),
      number("at","Ableitung an der Stelle −1",-2,{wrong:"Lass h erst nach dem Kürzen gegen null gehen. Der Graph fällt bei x = −1."})],
    hint:"Der Zähler ist (−1 + h)² − 1. Klammere h aus.",
    solution:"Aus (−1 + h)² − 1 entsteht h² − 2h. Für h ≠ 0 darfst du durch h teilen und erhältst h − 2. Von beiden Seiten ist der Grenzwert −2. Damit ist f′(−1) = −2.",
    transfer:"Bis hierhin hast du eine einzelne Stelle festgehalten. Ersetzt du −1 durch eine beliebige Stelle x, ergibt dieselbe Rechnung 2x + h und damit die ganze Ableitungsfunktion f′(x) = 2x.",
    picture:plotStudy({x:[-3,1],y:[-2,6],dx:.5,dy:2,graphs:[x=>x*x],develop:4.7,paper:"linen",
      start:"x = −1       f(x) = x²",finish:"f′(−1) = −2",
      alt:"Der markierte Punkt auf der Parabel liegt bei minus eins und hat die Höhe eins.",
      explain:"Zwei Sekanten mit gleich großen Schritten nach links und rechts nähern sich der fallenden Tangente mit Steigung minus zwei.",
      draw({ctx,p,progress,done},g){
        line(ctx,[g.point(-3,0),g.point(1,0)],p.ink,2);
        if(done)slopeLine(ctx,p,g,[-1,1],-2);
        else if(progress)for(const sign of [-1,1]){
          const h=sign*(1.32-progress*1.32);
          slopeLine(ctx,p,g,[-1,1],h-2,{ink:sign<0?p.mark:p.ink,progress:Math.min(1,progress*7),dash:sign<0?[9,5]:[]});
          dot(ctx,...g.point(-1+h,(-1+h)**2),6,p.paper,p.ink,2.5);
        }
        dot(ctx,...g.point(-1,1),9,p.glow,p.ink,2.4);
      }})
  },
  "11D/10C":{
    source:"m10c02",goal:"Höhe und waagerechte Koordinate am Kreis zuordnen",
    task:"Der Radius eines Einheitskreises beginnt rechts und dreht sich gegen den Uhrzeigersinn um 3π/2 im Bogenmaß. Welche Werte haben Sinus und Kosinus dieses Winkels?",
    fields:[number("sin","Sinus",-1,{wrong:"Der Sinus ist die vorzeichenbehaftete Höhenkoordinate. Nach drei Vierteldrehungen liegt der Punkt unten."}),
      number("cos","Kosinus",0,{wrong:"Der Kosinus ist die waagerechte Koordinate. Liegt der Endpunkt auf der senkrechten Achse?"})],
    hint:"Eine Vierteldrehung entspricht π/2. Gehe vom rechten Punkt erst nach oben und dann weiter.",
    solution:"Nach oben, nach links, nach unten. Der Endpunkt hat die Koordinaten (0 | −1). Daher ist sin(3π/2) = −1 und cos(3π/2) = 0.",
    transfer:"Unten kehrt die Höhe ihre Bewegungsrichtung um. Ihre momentane Änderung ist dort null, genau wie die waagerechte Koordinate. In 11D untersuchst du, warum im Bogenmaß der Kosinus an jeder Stelle die Ableitung des Sinus ist.",
    picture:unfold({paper:"night",body:359,foot:110,develop:4.2,start:["Winkel",frac("3π",2)],finish:"(cos x | sin x) = (0 | −1)",
      alt:"Der Kreispunkt startet rechts auf der waagerechten Achse. Daneben ist Platz für die Spur seiner Höhe.",
      explain:"Die Kreishöhe und der Sinusgraph laufen gleichzeitig in ihren tiefsten Punkt. Der Kreispunkt steht senkrecht unter der Mitte.",
      draw({ctx,p,progress}){
        const angle=progress*1.5*Math.PI;
        const g=plane([0,2*Math.PI],[-1.2,1.2],[394,39,314,264]);
        const P=unitCircle(ctx,p,[167,171],110,angle);
        if(progress){
          line(ctx,[[P[0]+10,P[1]],[337,P[1]]],p.ink,2,[7,6]);
          line(ctx,[[g.x(0),P[1]],g.point(angle,Math.sin(angle))],p.ink,2,[7,6]);
        }
        waveWindow(ctx,p,g,{yTitle:"sin x",size:21});
        wavePlot(ctx,p,g,wave(),{to:angle,marks:[angle]});
      }})
  },
  "11E/11D":{
    source:"m11d02",goal:"Den Höhenverlauf vom Steigungsverlauf trennen",
    task:"Das Profil eines Hügels wird für 0 ≤ x ≤ 4 durch h(x) = 2 + 4x − x² beschrieben. Gib h′(x) an. Bei welchem x liegt die Tangente waagerecht?",
    fields:[term("slope","Ableitungsfunktion in x","x","4-2x",{wrong:"Die Konstante 2 fällt beim Ableiten weg. Beachte das Minuszeichen vor der quadratischen Potenz."}),
      number("level","x der waagerechten Tangente",2,{wrong:"Löse h′(x) = 0. Gesucht ist der Ort, an dem die Steigung verschwindet."})],
    hint:"Leite die drei Summanden einzeln ab. Welche Höhe hat der Graph der Ableitung bei einer waagerechten Tangente?",
    solution:"Die Ableitungen lauten 0, 4 und −2x. Aus 4 − 2x = 0 folgt x = 2. Die Höhe dort beträgt 6. Dass die Steigung null ist, bedeutet also keineswegs, dass die Höhe null ist.",
    transfer:"In 11E prüfst du das Vorzeichen von h′ links und rechts der Stelle. Hier wechselt es von positiv zu negativ. Erst das erklärt den Wechsel vom Anstieg zum Abstieg.",
    picture:(()=>{
      const f=schoolPolynomial("2+4x−x²"),s=derivative(f);
      return plotStudy({x:[0,4],y:[-4,8],dx:.5,dy:2,graphs:[f.value],yTitle:"Höhe h",paper:"meadow",
        start:"h(x) = 2 + 4x − x²",finish:"h′(2) = 0        h(2) = 6",develop:4,
        alt:"Ein Parabelbogen mit der Höhe zwei an beiden Enden.",
        explain:"Die Tangente wird flacher. Senkrecht unter der höchsten Stelle des Bogens erreicht der gestrichelte Ableitungsgraph die Nulllinie.",
        draw({ctx,p,progress},g){
          line(ctx,[g.point(0,0),g.point(4,0)],p.ink,2.4);
          if(!progress)return;
          const x=2*progress;
          curve(ctx,g,s.value,p.mark,{width:4,dash:[11,6],end:Math.min(4,progress*6)});
          line(ctx,[g.point(x,f.value(x)),g.point(x,s.value(x))],p.ink,2.8,[6,6]);
          slopeLine(ctx,p,g,[x,f.value(x)],s.value(x),{ink:p.ink,progress:Math.min(1,progress*3)});
          for(const [v,fill] of [[s.value(x),p.mark],[f.value(x),p.other]])dot(ctx,...g.point(x,v),8,fill,p.paper,2.7);
          if(progress>.73)label(ctx,"h′",g.x(3.43),g.y(-1.3),{size:26,color:p.mark,halo:p.paper});
        }});
    })()
  },
  "11E/10D":{
    source:"m10d04",goal:"Nullstellen auf einen Wechsel des Vorzeichens prüfen",
    task:"Bei welchen Nullstellen von g(x) = (x + 1)(x − 2)² wechselt g das Vorzeichen? Wähle die richtige Begründung.",
    fields:[choice("sign","Vorzeichenwechsel",{both:"An beiden Stellen. Jede Nullstelle trennt positive von negativen Werten.",one:"Nur bei −1. Der quadratische Faktor bleibt auf beiden Seiten von 2 positiv.",square:"Nur bei 2. Das Quadrat wechselt das Vorzeichen zweimal."},"one",
      {wrong:"Untersuche die beiden Faktoren links und rechts jeder Nullstelle getrennt."})],
    hint:"Welche Vorzeichen kann das Quadrat (x − 2)² annehmen? Welcher Faktor kann negativ sein?",
    solution:"Abseits der Nullstellen ist (x − 2)² positiv. Das Vorzeichen hängt dann nur von x + 1 ab. Bei −1 wechselt es von negativ zu positiv. Bei 2 ist g links und rechts positiv.",
    transfer:"Wenn g die Ableitung einer anderen Funktion ist, findet diese bei −1 ein lokales Minimum. Bei 2 wird ihre Tangente zwar waagerecht, doch die Funktion steigt weiter. In 11E begründest du beides über die Vorzeichen.",
    picture:plotStudy({x:[-2,3],y:[-6,6],dy:2,graphs:[x=>(x+1)*(x-2)**2],yTitle:"g(x)",paper:"linen",
      start:"g(x) = (x + 1)(x − 2)²",finish:"Bei −1   − → +        Bei 2   + → +",
      alt:"Der Graph schneidet die Nulllinie bei minus eins und berührt sie bei zwei.",
      explain:"Die Markierungen beiderseits von minus eins liegen auf verschiedenen Seiten der Nulllinie. Die Markierungen um zwei liegen beide oberhalb.",
      draw({ctx,p,progress,done},g){
        line(ctx,[g.point(-2,0),g.point(3,0)],p.ink,2.4);
        for(const [a,d] of [[-1,.37],[2,.68]])for(const sign of [-1,1]){
          const x=a+sign*d*progress,y=(x+1)*(x-2)**2;
          dot(ctx,...g.point(x,y),7,p.glow,p.ink,2.3);
          if(done)label(ctx,y<0?"−":"+",g.x(x),g.y(y)-26,{size:31,weight:600,color:p.ink,halo:p.paper});
        }
      }})
  },
  "11F/9A":{
    source:"m09a06",goal:"Den Abstand aus den Koordinatenunterschieden berechnen",
    task:"Auf einer ebenen Karte liegen zwei Nester bei A(−2 | 1) und B(4 | 9). Eine Einheit entspricht einem Meter. Wie lang ist die direkte Verbindung?",
    fields:[number("distance","Luftlinie in m",10,{wrong:"Rechne für die waagerechte Entfernung 4 − (−2). Verwende beide Abstände als Katheten."})],
    hint:"Gehe von A erst waagerecht bis unter B, dann senkrecht zu B. Wo liegt der rechte Winkel?",
    solution:"Waagerecht liegen 6 m zwischen den Nestern, senkrecht auf der Karte 8 m. Das Quadrat der direkten Entfernung beträgt 6² + 8² = 100 m². Die Länge ist die positive Wurzel, also 10 m.",
    transfer:"In 11F bleibt diese Strecke die Verbindung auf der Bodenkarte. Kommt ein Höhenunterschied hinzu, wird die Bodenstrecke zur Kathete eines zweiten rechtwinkligen Dreiecks.",
    picture:plotStudy({x:[-3,5],y:[0,10],view:[68,53,622,250],body:377,square:true,paper:"meadow",
      start:"A(−2 | 1)       B(4 | 9)",finish:[root("6² + 8²"),"= 10"],xTitle:"x in m",yTitle:"y in m",
      alt:"Zwei Nester im Koordinatensystem. Die Achsen haben denselben Maßstab.",
      explain:"Die waagerechte Strecke sechs und die senkrechte acht bilden die Katheten. Die Diagonale ist zehn Meter lang.",
      draw({ctx,p,progress},g){
        const A=g.point(-2,1),B=g.point(4,9),C=g.point(4,1);
        line(ctx,[A,B],p.other,4.6);
        if(progress){
          line(ctx,[A,g.point(-2+6*Math.min(1,2*progress),1)],p.mark,4);
          if(progress>.5)line(ctx,[C,g.point(4,1+8*(2*progress-1))],p.mark,4);
          if(progress===1)line(ctx,[g.point(3.5,1),g.point(3.5,1.5),g.point(4,1.5)],p.mark,2.4);
        }
        for(const [q,name] of [[A,"A"],[B,"B"]]){
          dot(ctx,...q,7,p.glow,p.ink,2.6);
          label(ctx,name,q[0]-(name==="A"?4:13),q[1]-22,{size:23,color:p.ink,halo:p.paper});
        }
      }})
  },
  "11F/8D":{
    source:"m08d02",goal:"Ein Zahlenpaar auf zwei Bedingungen prüfen",
    task:"Wo schneiden sich die beiden Geraden y = 2x + 1 und y = 9 − 2x? Gib das Zahlenpaar in der Reihenfolge x, dann y an.",
    fields:[number("x","Erste Koordinate x",2,{wrong:"Setze beide Ausdrücke für y gleich. Die beiden x-Terme kommen auf dieselbe Seite."}),
      number("y","Zweite Koordinate y",5,{wrong:"Setze die erste Koordinate in eine der Geradengleichungen ein. Prüfe die zweite Gleichung separat."})],
    hint:"Am selben Ort stimmen beide Koordinaten überein. Aus 2x + 1 = 9 − 2x folgt 4x = 8.",
    solution:"Bei x = 2 ergibt die erste Gerade 4 + 1 = 5, die zweite 9 − 4 = 5. Der Punkt (2 | 5) erfüllt beide Bedingungen. Das vertauschte Paar (5 | 2) erfüllt keine davon.",
    transfer:"Im Raum brauchst du zusätzlich eine dritte Koordinate. Selbst wenn zwei Flugbahnen in der Draufsicht denselben Punkt erreichen, können die Höhen dort verschieden sein.",
    picture:readAxes({x:[0,4],y:[0,10],dx:.5,point:[2,5],graphs:[x=>2*x+1,x=>9-2*x],paper:"linen",
      start:"2x + 1 = 9 − 2x",finish:"(2 | 5)",
      alt:"Eine steigende und eine fallende Gerade im selben Koordinatensystem.",
      explain:"Die Hilfslinien verbinden den Schnittpunkt mit der Zwei auf der waagerechten und der Fünf auf der senkrechten Skala."})
  },
  "11G/11F":{
    source:"m11f02",goal:"Aus zwei Orten den gerichteten Schritt gewinnen",
    task:"Ein Leuchtkäfer fliegt von A(4 | 1 | 2) nach B(2 | 5 | 5). Welcher Verschiebungsvektor führt von A nach B? Gib die drei Komponenten mit Vorzeichen an.",
    fields:[number("x","Schritt in x",-2,{wrong:"In x geht es von 4 zurück auf 2. Ziehe die Startkoordinate von der Zielkoordinate ab."}),
      number("y","Schritt in y",4,{wrong:"Um wie viel musst du die 1 verändern, um bei 5 anzukommen?"}),
      number("z","Schritt in z",3,{wrong:"Der Käfer startet auf Höhe 2. Nur die zusätzliche Höhe gehört zum Schritt."})],
    hint:"Addiere deinen Schritt probeweise zum Startpunkt. Stimmen alle drei Koordinaten mit B überein?",
    solution:"Ziel minus Start ergibt (2 − 4 | 5 − 1 | 5 − 2) = (−2 | 4 | 3). Die Gegenrichtung hätte in allen drei Komponenten die umgekehrten Vorzeichen.",
    transfer:"In 11G hältst du den Startpunkt fest und multiplizierst diesen Schritt mit einer Zahl t. Für 0 ≤ t ≤ 1 beschreibst du die Strecke, für alle reellen t die zugehörige Gerade.",
    picture:directedStep([4,1,2],[2,5,5],{start:"A(4 | 1 | 2)     B(2 | 5 | 5)",finish:"B − A = (−2 | 4 | 3)",
      alt:"Zwei Punkte A und B über einem räumlichen Gitter.",
      explain:"Die Pfeile führen zuerst vier Einheiten in y-Richtung, dann zwei in negativer x-Richtung und drei nach oben. Der direkte Pfeil endet am selben Ziel B."})
  },
  "11H/10H":{
    source:"m10h02",goal:"Die Wahrscheinlichkeiten einer Zählgröße vervollständigen",
    task:"X zählt die gekeimten Samen in einem Topf mit zwei Plätzen. P(X = 0) = 0,1 und P(X = 2) = 0,35. Mit welcher Wahrscheinlichkeit keimt genau einer? Wie groß ist die Chance auf mindestens einen Keimling?",
    fields:[number("one","Chance auf genau einen","11/20",{wrong:"Null, einer oder zwei sind alle möglichen Anzahlen. Zusammen müssen die drei Wahrscheinlichkeiten 1 ergeben."}),
      number("some","Chance auf mindestens einen","9/10",{wrong:"Mindestens einer schließt den Fall mit zwei Keimlingen ein. Nur der Fall null ist ausgeschlossen."})],
    hint:"Ergänze die drei Spalten zu 1. Addiere für die zweite Frage die beiden passenden Spalten.",
    solution:"Für genau einen bleiben 1 − 0,1 − 0,35 = 0,55. Für mindestens einen ergeben sich 0,55 + 0,35 = 0,9. Die Gegenprobe ist 1 − P(X = 0) = 0,9.",
    transfer:"In 11H fragst du, wann sich eine ganze Verteilung aus einer einzelnen Trefferchance und der Zahl der Versuche ableiten lässt. Hier sind die Anteile vorgegeben. Eine Unabhängigkeitsannahme brauchst du zum Ergänzen nicht.",
    picture:unfold({paper:"linen",body:232,start:"Alle möglichen Anzahlen",finish:"0,55 + 0,35 = 0,9",
      alt:"Zur Zahl der Keimlinge null, eins oder zwei gehören die Wahrscheinlichkeiten ein Zehntel, eine Lücke und fünfunddreißig Hundertstel.",
      explain:"Die Mitte wird mit 0,55 ergänzt. Die letzten beiden Einträge zusammen umfassen alle Fälle mit mindestens einem Keimling.",
      draw({ctx,p,progress}){
        book(ctx,p,[["x",0,1,2],["P(X = x)","0,1",progress>.34?"0,55":null,"0,35"]],{y:32,h:86,size:37,weights:[1.5,1,1,1],
          active:(i,j)=>i===1&&(j===2||j===3&&progress>.7)});
      }})
  },
  "11H/10G":{
    source:"m10g05",goal:"Gleiche Einzelchancen von Unabhängigkeit unterscheiden",
    task:"In einem Modell für ein Samenpaar keimt links mit Wahrscheinlichkeit 0,8 ein Samen und rechts ebenfalls mit Wahrscheinlichkeit 0,8. Die Wahrscheinlichkeit, dass beide keimen, ist 0,68. Sind die beiden Ereignisse unabhängig?",
    fields:[choice("independent","Prüfe mit den Modellzahlen.",{same:"Ja, die Einzelwahrscheinlichkeiten sind gleich.",product:"Nein, das Produkt der Einzelwahrscheinlichkeiten ist 0,64 und weicht von 0,68 ab.",sum:"Nein, unabhängige Ereignisse müssen zusammen die Wahrscheinlichkeit 1 haben."},"product",
      {wrong:"Vergleiche P(links und rechts) mit P(links) · P(rechts). Gleiche Einzelchancen legen den gemeinsamen Anteil noch nicht fest."})],
    hint:"Im Modell lassen sich die Chancen in Hundertsteln schreiben. 80 von 100 liegen links, 80 von 100 rechts, 68 von 100 in beiden Gruppen.",
    solution:"Bei Unabhängigkeit müssten beide mit Wahrscheinlichkeit 0,8 · 0,8 = 0,64 keimen. Hier beträgt die Chance auf rechts unter der Bedingung links sogar 68/80 = 0,85 statt 0,8.",
    transfer:"Für eine Bernoulli-Kette verlangt 11H gleichbleibende Trefferchancen und unabhängige Versuche. Gemeinsame Umstände wie das Austrocknen einer Schale können diese Annahme unplausibel machen.",
    picture:unfold({paper:"meadow",body:309,foot:103,start:"Modell in Hundertsteln",finish:"0,8 · 0,8 = 0,64 ≠ 0,68",
      alt:"Modellanteile in Hundertsteln. Die Zeilen unterscheiden links gekeimt oder nicht, die Spalten rechts gekeimt oder nicht.",
      explain:"In der Zeile für links gekeimt liegen achtzig Hundertstel, davon achtundsechzig in der Zelle für beide.",
      draw({ctx,p,progress}){
        fourFields(ctx,p,contingency(100,80,80,68),{rows:["links ja","links nein"],columns:["rechts ja","rechts nein"],
          y:23,h:66,size:30,row:progress>.38&&progress<.95?0:undefined,numerator:progress>.25?[0,0]:undefined});
      }})
  },
  "11H/9J":{
    source:"m09j04",goal:"Die Plätze der Treffer ohne Doppelzählung auswählen",
    task:"Vier nummerierte Plätze einer Schale sind von links nach rechts angeordnet. Auf genau zwei Plätzen sind Keimlinge zu sehen. Wie viele verschiedene Belegungen sind möglich, wenn nur die Positionen zählen?",
    fields:[number("cases","Anzahl der Belegungen",6,{wrong:v=>v==="12"?"Die Wahl erst links und dann rechts ergibt dieselbe fertige Belegung wie die umgekehrte Wahl.":"Es gibt vier Möglichkeiten für den ersten ausgewählten Platz und drei für den zweiten. Wie oft zählst du jede fertige Anordnung?"})],
    hint:"Beginne mit allen Paaren, die Platz 1 enthalten. Setze mit den noch fehlenden Paaren fort.",
    solution:"Es gibt die Paare 12, 13, 14, 23, 24 und 34. Das sind 4 · 3 / 2 = 6. Zum Beispiel bezeichnen 13 und 31 die gleichen beiden Plätze.",
    transfer:"Jede Belegung ist ein eigener Pfad durch vier Versuche. Haben die Versuche dieselbe Trefferchance und sind sie unabhängig, tragen alle sechs Pfade gleich viel zur Chance auf genau zwei Treffer bei.",
    picture:seedCases(4,2,{start:"Zwei von vier Plätzen",finish:[frac("4 · 3",2),"= 6"],
      alt:"Ein Beispiel zeigt vier Plätze mit Keimlingen auf den letzten beiden.",
      explain:"Sechs Schalen zeigen alle Möglichkeiten mit genau zwei Keimlingen. Die Plätze sind stets von links nach rechts nummeriert."})
  },
  "11I/11H":{
    source:"m11h04",goal:"Die Masse eines ganzen Balkens aus seinen Pfaden bilden",
    task:"Drei Samen keimen im Modell unabhängig, jeder mit Wahrscheinlichkeit 0,8. Wie groß ist die Wahrscheinlichkeit, dass nur der letzte keimt? Wie groß ist die Wahrscheinlichkeit für genau einen Keimling an beliebiger Stelle?",
    fields:[number("single","Nur der letzte keimt",successGroup(3,.8,1).path,{wrong:"Zum einen Erfolg gehören auch zwei Misserfolge. Der angegebene Pfad hat die Reihenfolge nein, nein, ja."}),
      number("all","Genau ein Keimling",successGroup(3,.8,1).mass,{wrong:"In wie vielen disjunkten Mustern kann der eine Erfolg stehen? Jedes hat dieselbe Wahrscheinlichkeit."})],
    hint:"Die Chance für einen Misserfolg beträgt 0,2. Multipliziere erst entlang eines festgelegten Wegs.",
    solution:"Für den Weg nein, nein, ja erhältst du 0,2 · 0,2 · 0,8 = 0,032. Der Erfolg kann stattdessen an erster oder zweiter Stelle liegen. Zusammen ergeben die drei Wege 3 · 0,032 = 0,096.",
    transfer:"In 11I steckt die Summe dieser drei Pfadwahrscheinlichkeiten in einem einzigen Balken bei 1. Für ein ganzes Intervall addierst du anschließend die Massen mehrerer Balken.",
    picture:seedCases(3,1,{start:"Nur der letzte keimt",finish:"3 · 0,032 = 0,096",seed:242,paper:"tide",
      alt:"Eine Schale mit drei besetzten Plätzen. Nur am dritten Platz ist der Samen gekeimt.",
      explain:"Zum ersten Muster kommen zwei weitere mit derselben Wahrscheinlichkeit. Jedes enthält nur einen Keimling."})
  },
  "11I/10B":{
    source:"m10b05",goal:"Eine strenge Grenze für einen ganzzahligen Exponenten prüfen",
    task:"Die Restchance nach n Versuchen lautet im Modell 0,8ⁿ. Für welche kleinste positive ganze Zahl n ist sie kleiner als 0,1?",
    fields:[number("count","Kleinste Anzahl der Versuche",11,{wrong:v=>v==="10"?"Bei zehn Versuchen bleibt 0,8¹⁰ ≈ 0,1074. Das ist noch über der Grenze.":"Löse erst 0,8ⁿ = 0,1. Da der Faktor unter 1 liegt, nimmt der Wert mit wachsendem n ab."})],
    hint:"Der Schnitt liegt bei ln(0,1)/ln(0,8). Prüfe die ganzen Zahlen knapp unterhalb und oberhalb.",
    solution:"Die Gleichung liefert n = ln(0,1)/ln(0,8) ≈ 10,319. Die Potenz fällt. Bei 10 ist sie etwa 0,1074 und bei 11 etwa 0,0859. Damit ist 11 die kleinste passende Versuchszahl.",
    transfer:"Bei unabhängigen Versuchen mit Trefferchance 0,2 bedeutet 0,8ⁿ, dass alle Versuche scheitern. Die Gegenchance auf mindestens einen Treffer ist also erstmals bei 11 Versuchen größer als 90 %.",
    picture:zoomPlot([[.5,12.5],[0,.9]],[[8.5,12.5],[.04,.15]],{dy:[.2,.1,.05,.025],xTitle:"n",yTitle:"Restchance",paper:"dusk",
      start:[pow("0,8","n"),"< 0,1"],finish:"0,8¹⁰ > 0,1 > 0,8¹¹",
      alt:"Die diskreten Potenzen von 0,8 nehmen ab. Eine gestrichelte Linie markiert 0,1.",
      explain:"Die feinere Skala zeigt den Punkt bei zehn oberhalb der Grenze und den Punkt bei elf darunter.",
      draw({ctx,p,phase},g){
        line(ctx,[g.point(g.x0,.1),g.point(g.x1,.1)],p.ink,2.3,[7,6]);
        for(let i=1;i<=12;i++){
          const [x,y]=g.point(i,.8**i);
          if(phase===1&&i===11)dot(ctx,x,y,14,null,p.mark,2.5);
          dot(ctx,x,y,7,p.other,p.paper,2.3);
        }
      }})
  },
  "11J/11F":{
    source:"m11f05",goal:"Die drei Bedingungen einer Vektorgleichung lesen",
    task:"Gegeben sind u = (1 | 2 | −1) und v = (2 | 0 | 1). Bestimme die drei Komponenten von 2u − v. Achte auf das Vorzeichen der letzten Komponente.",
    fields:[number("x","Erste Komponente",0,{wrong:"Rechne in der ersten Zeile 2 · 1 − 2."}),
      number("y","Zweite Komponente",4,{wrong:"Die zweite Komponente von v ist null. Verdopple die zweite Komponente von u."}),
      number("z","Dritte Komponente",-3,{wrong:"Verdopple zuerst −1. Ziehe danach noch die positive 1 ab."})],
    hint:"Verdopple jede einzelne Komponente von u. Ziehe von jedem Ergebnis die passende Komponente von v ab.",
    solution:"2u = (2 | 4 | −2). Beim Abziehen von v entstehen 2 − 2 = 0, 4 − 0 = 4 und −2 − 1 = −3. Der Zielvektor ist also (0 | 4 | −3).",
    transfer:"In 11J drehst du die Frage um. Für au + bv = (0 | 4 | −3) suchst du zwei Zahlen a und b, die alle drei Zeilen gleichzeitig erfüllen. Eine einzelne passende Zeile genügt dafür nicht.",
    picture:unfold({paper:"tide",body:278,develop:3.3,start:"2u − v",finish:"(0 | 4 | −3)",
      alt:"Zwei Spaltenvektoren mit einem Faktor zwei vor der ersten Spalte und einem Minuszeichen zwischen beiden.",
      explain:"Die erste Spalte wird verdoppelt. Die Differenzen der zusammengehörigen Zeilen ergeben null, vier und minus drei.",
      draw({ctx,p,progress}){
        const left=progress<.36?["2",col([1,2,"−1"])]:[col([2,4,"−2"],{ink:p.other})];
        const diff=progress<.72?[]:["=",col([0,4,"−3"],{ink:p.mark})];
        arrayMath(ctx,p,[...left,"−",col([2,0,1]),...diff],380,140,{size:60,width:656,height:226});
      }})
  },
  "11J/8D":{
    source:"m08d05",goal:"Eine zweite Bedingung auf neue Information prüfen",
    task:"Über den reellen Zahlen gelten zugleich x + 2y = 7 und 2x + 4y = 14. Wie viele Paare erfüllen beide Gleichungen?",
    fields:[choice("count","Begründe die Zahl der Lösungen.",{one:"Genau eines, weil es zwei Gleichungen und zwei Unbekannte gibt.",every:"Alle Zahlenpaare, weil beim Subtrahieren 0 = 0 bleibt.",line:"Unendlich viele auf einer Geraden. Die zweite Zeile ist das Doppelte der ersten.",none:"Keines, weil die Zahlen rechts verschieden sind."},"line",
      {wrong:"Teile die zweite Zeile auf beiden Seiten durch 2. Prüfe, welche Bedingung für x und y bestehen bleibt."})],
    hint:"Probiere die Paare (7 | 0), (5 | 1) und (0 | 0) in beiden Gleichungen aus.",
    solution:"Beide Zeilen stellen dieselbe Bedingung. Für jedes reelle y kannst du x = 7 − 2y wählen. Beim Subtrahieren ergibt sich 0 = 0, aber die erste Zeile gilt weiterhin.",
    transfer:"In 11J unterscheidest du beim Gaußverfahren eine leere neue Information von einem Widerspruch. Eine Zeile 0 = 1 würde die gesamte Lösung ausschließen.",
    picture:plotStudy({x:[-1,8],y:[-1,5],paper:"linen",start:"x + 2y = 7       2x + 4y = 14",finish:"x = 7 − 2y",
      alt:"Die erste Gleichung beschreibt eine fallende Gerade.",
      explain:"Die zweite, gestrichelte Gerade liegt deckungsgleich auf der ersten. Zwei gemeinsame Punkte sind markiert.",
      draw({ctx,p,progress,done},g){
        pairPlot(ctx,p,g,[1,2,7],[2,4,14],{progress});
        if(done)for(const q of [[7,0],[5,1]])dot(ctx,...g.point(...q),8,p.glow,p.ink,2.4);
      }})
  },
  "11K/11A":{
    source:"m11a05",goal:"Den Abstand zweier Näherungen kontrollieren",
    task:"Zwei Näherungen unterscheiden sich bei n gleich breiten Streifen um genau 4/n Flächeneinheiten. Wie viele Streifen musst du mindestens nehmen, damit der Unterschied kleiner als 0,2 ist?",
    fields:[number("n","Kleinste Streifenzahl",21,{wrong:v=>v==="20"?"Bei 20 ist der Unterschied genau 0,2. Was verlangt das strenge Kleinerzeichen?":"Multipliziere 4/n < 0,2 mit der positiven Zahl n. Suche die erste ganze Zahl oberhalb der Grenze."})],
    hint:"Vergleiche zwanzig und einundzwanzig Streifen. Bei welchem Wert ist die Grenze gerade erreicht?",
    solution:"4/n < 0,2 ist für positives n gleichbedeutend mit n > 20. Bei 20 Streifen liegt der Unterschied noch genau auf der Grenze. Ab 21 Streifen ist er dauerhaft kleiner.",
    transfer:"In 11K liegen die gesuchten Flächen zwischen unteren und oberen Rechtecksummen. Beim Graphen y = x von 0 bis 2 sind die Lücken n Quadrate mit Seite 2/n. Zusammen ergeben sie genau 4/n.",
    picture:unfold({paper:"meadow",body:330,foot:111,develop:4,start:"Lücke bei n Streifen",finish:["21 ·",pow(parens(frac(2,21)),2),"=",frac(4,21),"< 0,2"],
      alt:"Ein Quadrat mit Seite zwei ist diagonal geteilt. Bei vier Streifen liegen vier kleine Quadrate auf der Diagonalen.",
      explain:"Bei einundzwanzig Streifen bilden einundzwanzig kleine Quadrate die Lücke. Jedes hat die Seitenlänge zwei Einundzwanzigstel.",
      draw({ctx,p,progress}){
        const n=4+Math.floor(progress*17),g=plane([0,2],[0,2],[78,40,584,223],true);
        chart(ctx,p,g,{dx:1,dy:1,size:24});
        for(let i=0;i<n;i++){
          const a=2*i/n,b=2*(i+1)/n;
          fixedBar(ctx,g.x(a),g.x(b),g.y(0),g.y(a),p.other,{opacity:.19,outline:1.3,cap:2});
          fixedBar(ctx,g.x(a),g.x(b),g.y(a),g.y(b),p.mark,{opacity:.48,outline:1.4,cap:1.6});
        }
        line(ctx,[g.point(0,0),g.point(2,2)],p.ink,2.5);
        label(ctx,"n = "+n,604,145,{size:34,color:p.mark});
      }})
  },
  "11K/10K":{
    source:"m10k02",goal:"Aus einer mittleren Rate die Änderung zurückgewinnen",
    task:"Der Wasserstand sinkt von 09:00 bis 10:30 Uhr mit einer mittleren Rate von −4 cm pro Stunde. Wie groß ist die Änderung in Zentimetern mit Vorzeichen? Der genaue Verlauf ist unbekannt.",
    fields:[number("change","Änderung in cm",-6,{wrong:v=>v==="6"?"Die Höhe nimmt ab. Welches Vorzeichen hat die Änderung?":"Rechne neunzig Minuten in Stunden um und multipliziere die Dauer mit der mittleren Rate."})],
    hint:"Die mittlere Rate ist die Änderung geteilt durch die Dauer. Stelle nach der Änderung um.",
    solution:"90 Minuten sind 1,5 Stunden. Die Änderung beträgt −4 cm/h · 1,5 h = −6 cm. Diese Aussage über die beiden Randwerte gilt auch, wenn der Stand zeitweise langsamer sank oder zwischendurch stieg.",
    transfer:"In 11K verknüpfst du eine Rate und eine Zeitspanne mit einem Rechteck. Eine Rate unter null liefert einen negativen Beitrag zur Änderung. Der geometrische Flächeninhalt bleibt positiv.",
    picture:working([["90 min = 1,5 h","Dauer"],[["−4 ·",frac("cm","h"),"· 1,5 h"],"Rate mal Dauer"],["−6 cm","Änderung"]],{
      height:380,alt:"Der Zeitraum zwischen neun Uhr und halb elf umfasst eineinhalb Stunden.",
      explain:"Die Stunden kürzen sich. Aus der negativen Rate und der positiven Zeit wird eine Änderung von minus sechs Zentimetern.",paper:"dusk"})
  },
  "11K/V6":{
    source:"mv06",goal:"Die beiden Seitenlängen vor dem Multiplizieren einordnen",
    task:"Ein rechteckiges Saatbeet ist 60 cm lang und 25 cm breit. Welchen Flächeninhalt hat es in Quadratmetern?",
    fields:[number("area","Flächeninhalt in m²","3/20",{wrong:v=>v==="15"?"Ein Quadratmeter enthält hundert mal hundert Quadratzentimeter. Wandle beide Längen um.":"Schreibe 60 cm und 25 cm jeweils als Anteil eines Meters."})],
    hint:"Du kannst 0,60 m mit 0,25 m multiplizieren oder das Ergebnis in cm² anschließend durch 10 000 teilen.",
    solution:"0,60 m · 0,25 m = 0,15 m². Die Probe in Zentimetern ergibt 60 · 25 = 1 500 cm². Das entspricht 1 500/10 000 m².",
    transfer:"In einem Diagramm können die beiden Seiten ganz verschiedene Einheiten tragen. In 11K liest du auf der einen Achse die Zeit, auf der anderen einen Zufluss pro Zeit. Das Produkt beschreibt dann eine Menge.",
    picture:glazedParts([60],[25],{widths:["60 cm"],heights:["25 cm"],areas:[["0,15 m²"]],start:"In Quadratmetern",finish:"0,60 m · 0,25 m = 0,15 m²",seed:242,
      alt:"Die lange Seite des Rechtecks ist sechzig Zentimeter lang und die kurze fünfundzwanzig.",
      explain:"Die beiden Seiten haben im selben Längenmaß die Werte null Komma sechs und null Komma fünfundzwanzig."})
  },
  "11L/11K":{
    source:"m11k05",goal:"Den Bestand von der gesamten Änderung unterscheiden",
    task:"Ein Becken fasst 20 Liter und enthält anfangs 7 Liter. Zwei Minuten lang fließen 3 Liter pro Minute hinein. Danach laufen drei Minuten lang 2 Liter pro Minute heraus. Wie groß ist die Bilanz über die fünf Minuten und wie viel Wasser ist am Ende im Becken?",
    fields:[number("net","Änderung in Litern",0,{wrong:"Rechne mit Vorzeichen. Dem Zufluss von sechs Litern steht ein Abfluss gegenüber."}),
      number("end","Endbestand in Litern",7,{wrong:"Addiere zum Anfangsbestand die Bilanz beider Zeitfenster. Bei einer Bilanz von null bleibt der Anfangsbestand erhalten."})],
    hint:"Multipliziere in jedem Zeitfenster die Rate mit der Dauer. Kontrolliere auch den Bestand am Umschaltpunkt.",
    solution:"Zuerst kommen 3 · 2 = 6 Liter hinzu. Das ergibt 13 Liter, also keinen Überlauf. Danach gehen 2 · 3 = 6 Liter verloren. Die Bilanz ist null und der Endbestand beträgt wieder 7 Liter.",
    transfer:"In 11L wechselst du zwischen dem Pegel und seiner Änderungsrate. Die Rate bestimmt die Differenzen. Ohne einen bekannten Anfangsstand fehlen dir die absoluten Höhen.",
    picture:plotStudy({x:[0,5],y:[-3,4],xTitle:"Zeit in min",yTitle:"Rate in L/min",paper:"tide",
      start:"Am Anfang 7 L",finish:"7 L + 6 L − 6 L = 7 L",
      alt:"Die Rate liegt in den ersten zwei Minuten bei plus drei, dann drei Minuten lang bei minus zwei Litern je Minute.",
      explain:"Die beiden Flächenstücke haben den gleichen Flächeninhalt, aber entgegengesetzte Vorzeichen.",
      draw({ctx,p,progress,done},g){
        line(ctx,[g.point(0,0),g.point(5,0)],p.ink,2.4);
        for(const [a,b,v] of [[0,2,3],[2,5,-2]]){
          const ink=v>0?p.other:p.mark;
          line(ctx,[g.point(a,v),g.point(b,v)],ink,5);
          const t=Math.max(0,Math.min(1,(progress*5-a)/(b-a)));
          if(t)fixedBar(ctx,g.x(a),g.x(a+t*(b-a)),g.y(0),g.y(v),ink,{opacity:.29});
          if(done)label(ctx,(v>0?"+":"−")+"6 L",...g.point((a+b)/2,v/2),{size:32,color:ink,halo:p.paper});
        }
      }})
  },
  "11L/11E":{
    source:"m11e02",goal:"Den Höchststand aus dem Vorzeichen der Rate erschließen",
    task:"Eine Höhenfunktion h ist auf dem gesamten Messintervall von 0 bis 6 Stunden stetig. Im Inneren gilt h′(t) = 8 − 2t. Wann ist der höchste Stand erreicht und warum?",
    fields:[number("time","Zeit in Stunden",4,{wrong:"Bestimme zuerst die Nullstelle von 8 − 2t und prüfe beide Seiten."}),
      choice("why","Begründung",{high:"Dort ist die Änderungsrate so groß wie möglich.",turn:"Vorher steigt die Höhe, danach fällt sie. Das erfasst das ganze Intervall.",zero:"Jede Nullstelle einer Ableitung ist eine Hochstelle."},"turn",
        {wrong:"Vergleiche das Vorzeichen von h′ auf beiden Seiten der gefundenen Stelle. Welche Richtung hat die Bewegung jeweils?"})],
    hint:"h′ ist vor seiner Nullstelle positiv und danach negativ. Ein hoher Pegel und ein großer Zuwachs sind verschiedene Aussagen.",
    solution:"Bei t = 4 ist h′ gleich null. Bis dahin steigt h streng an, danach fällt h streng. Wegen der Stetigkeit an den Rändern gilt der Vergleich auf dem ganzen abgeschlossenen Intervall. Somit ist der Stand nach vier Stunden am höchsten.",
    transfer:"Der Zeitpunkt steht fest, obwohl du die Höhe noch gar nicht kennst. In der Jahresaufgabe bestimmst du, welche Aussagen sich aus einer Rate allein ergeben und wo du einen gemessenen Pegel brauchst.",
    picture:plotStudy({x:[0,6],y:[-4,8],dy:2,xTitle:"t in h",yTitle:"h′(t)",paper:"linen",start:"h′(t) = 8 − 2t",finish:"h steigt       |       h fällt",
      alt:"Die Änderungsrate ist als fallende Gerade gezeichnet und schneidet die Nulllinie bei vier.",
      explain:"Bis zum Zeitpunkt vier ist die Änderungsrate im Inneren positiv, unmittelbar danach negativ. Die Höhenfunktion wechselt dort vom Steigen zum Fallen.",
      draw({ctx,p,progress},g){
        line(ctx,[g.point(0,0),g.point(6,0)],p.ink,2);
        line(ctx,[g.point(0,8),g.point(6,-4)],p.other,4.7);
        if(!progress)return;
        for(const [t,h,mark] of [[2,4,"+"],[5,-2,"−"]]){
          const color=h>0?p.other:p.mark;
          line(ctx,[g.point(4,0),g.point(4+progress*(t>4?2:-4),progress*(h>0?8:-4))],color,5.6);
          label(ctx,mark,...g.point(t,h+(h>0?2:1.04)),{size:31,color,halo:p.paper});
        }
        dot(ctx,...g.point(4,0),8,p.glow,p.ink,2);
      }})
  },
  "11L/10L":{
    source:"m10l02",goal:"Eine neue Beobachtung zur Modellprüfung nutzen",
    task:"An zwei aufeinanderfolgenden Tagen werden 12 und 18 cm² Blattfläche gemessen. Regel A addiert täglich denselben Betrag, Regel B multipliziert mit demselben Faktor. Die Kontrollmessung am nächsten Tag liegt zwischen 26,5 und 27,1 cm². Welche Vorhersagen liefern A und B?",
    fields:[number("add","Regel A in cm²",24,{wrong:"Wie viele Quadratzentimeter kamen vom ersten zum zweiten Tag hinzu? Wiederhole diesen Zuwachs."}),
      number("times","Regel B in cm²",27,{wrong:"Dividiere die zweite Beobachtung durch die erste und multipliziere 18 mit dem erhaltenen Faktor."}),
      choice("which","Schluss aus der Kontrolle",{both:"Beide Regeln passen auch zur neuen Beobachtung.",b:"Nur Regel B ist mit der Kontrolle vereinbar. Ihr langfristiger Verlauf bleibt zu prüfen.",proved:"Regel B beschreibt das Blattwachstum für alle Zeiten exakt."},"b",
        {wrong:"Prüfe, welche Vorhersage im Intervall liegt und wie viele künftige Tage die Kontrolle tatsächlich erfasst."})],
    hint:"Die beiden Regeln beginnen bei 12 und stimmen bei 18 noch überein. Vergleiche einen täglichen Zuwachs von 6 mit einem täglichen Faktor von 1,5.",
    solution:"A liefert 18 + 6 = 24 cm², B dagegen 18 · 1,5 = 27 cm². Nur 27 liegt im Kontrollintervall. Die Kontrolle grenzt die Auswahl ein, sie beweist keine unbegrenzte Gültigkeit.",
    transfer:"Auch bei Verlauf und Änderungsrate können mehrere Regeln dieselben Messpunkte treffen. In 11L legst du offen, auf welchem Zeitraum und unter welchen Annahmen deine Folgerungen gelten.",
    picture:unfold({paper:"dusk",body:271,start:"Kontrolle von 26,5 bis 27,1 cm²",finish:"26,5 ≤ 27 ≤ 27,1",
      alt:"Zwei Zeilen für die Regeln A und B enthalten dieselben ersten beiden Beobachtungen zwölf und achtzehn.",
      explain:"In der dritten Spalte stehen vierundzwanzig und siebenundzwanzig. Nur die zweite Zahl fällt in das Kontrollintervall.",
      draw({ctx,p,progress,done}){
        book(ctx,p,[["Regel","Tag 1","Tag 2","Tag 3"],["A   + 6",12,18,progress>.3?24:null],
          ["B   · 1,5",12,18,progress>.73?27:null]],{y:23,h:74,size:35,active:(i,j)=>done&&i===2&&j===3});
      }})
  }
};
