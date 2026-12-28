import { number,choice,multi,term } from "../../../shared/math/tasks/answer.js";
import { frac,pow,parens,root,sub,notation } from "../../../shared/math/view/notation.js";
import { working } from "../../../shared/math/scenes/working.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { readAxes,plotStudy } from "../../../shared/math/scenes/read-axes.js";
import { dot,line,label,group,box } from "../../../shared/math/view/draw.js";
import { curve,shade } from "../../../shared/math/view/plot.js";
import { reflectGraph } from "../../../shared/math/view/inverse.js";
import { slopeLine } from "../../../shared/math/view/rates.js";
import { fixedBar } from "../../../shared/math/view/fixed-bar.js";
import { book } from "../../../shared/math/view/book.js";
import { glazedParts } from "../../../shared/math/scenes/glazed-parts.js";
import { chain } from "../../../shared/math/view/sequence.js";
import { plane } from "../../../shared/math/models/plane.js";
import { schoolPolynomial } from "../../../shared/math/models/polynomial.js";
import { accumulation } from "../../../shared/math/models/primitive.js";
import { enclosure } from "../../../shared/math/view/enclosure.js";
import { signedRegion,accumulationPanels } from "../../../shared/math/view/accumulation.js";
import { integralLine,integral,evaluateAt } from "../../../shared/math/view/integral.js";
import { seamGraph } from "../../../shared/math/view/seam.js";
import { seam } from "../../../shared/math/models/seam.js";
import { hingeLength } from "../../../shared/math/scenes/hinge-length.js";
import { rightRope } from "../../../shared/math/scenes/right-rope.js";
import { origin,move3,spaceFrame } from "../../../shared/math/models/space-frame.js";
import { float3,crossProduct } from "../../../shared/math/models/triple.js";
import { planeGrid,vector3,spot3 } from "../../../shared/math/view/space.js";
import { normalPatch } from "../../../shared/math/view/normal-patch.js";
import { interceptFrame } from "../../../shared/math/view/intercepts.js";
import { binomialLaw } from "../../../shared/math/models/bernoulli.js";
import { massView } from "../../../shared/math/view/cumulative.js";
import { spread } from "../../../shared/math/view/spread.js";
import { verge,windows } from "../../../shared/math/scenes/verge.js";
import { quadraticStock } from "../../../shared/math/models/quadratic-stock.js";
import { stockPanels } from "../../../shared/math/view/stock-pair.js";
import { scale,baseline,swarm } from "../../../shared/math/view/boxplot.js";

export const twelve={
  "12A/10B":{
    source:"m10b02",goal:"Den Logarithmus als gesuchten Exponenten lesen",
    task:"Ein Signal wird bei jedem Schritt auf ein Drittel abgeschwächt. Nach drei Schritten bleibt 1/27 des Anfangswerts. Welchen Wert hat der Logarithmus von 1/27 zur Basis 3?",
    fields:[number("log","Gesuchter Exponent",-3,{wrong:v=>v==="3"?"3³ ergibt 27. Du brauchst den Kehrwert davon.":"Schreibe 1/27 als Potenz mit der Basis 3. Beachte den Unterschied zwischen 3 und 1/3."})],
    hint:"Zum Verkleinern durch drei gehört bei der Basis 3 der Exponent −1.",
    solution:"Ein Drittel hoch drei ist 3⁻³. Damit ist der gesuchte Logarithmus −3. Zur Basis 1/3 hätte derselbe Wert den Logarithmus +3. Deshalb gehört die Basis immer zur Frage.",
    transfer:"In 12A begegnet dir eine besondere Basis e. Das Zeichen ln behält dieselbe Bedeutung als Exponentensuche, jetzt mit der festgelegten Basis e.",
    picture:working([[[sub("log",3),parens(frac(1,27)),"= ?"],"Exponent gesucht"],
      [[pow(3,"?"),"=",frac(1,27)],"gleiche Frage"],
      [[pow(3,"−3"),"=",frac(1,pow(3,3)),"=",frac(1,27)],"Kehrwert"]],{height:440,paper:"night",
      alt:"Gesucht ist der Logarithmus eines Siebenundzwanzigstels zur Basis drei.",
      explain:"Die Gleichung wird in Potenzschreibweise gelesen. Drei hoch minus drei ist ein Siebenundzwanzigstel."})
  },
  "12A/11D":{
    source:"m11d02",goal:"Funktionswert und Ableitung an derselben Stelle vergleichen",
    task:"Für welche reellen Zahlen x haben f(x) = x² und die Ableitung f′(x) denselben Wert? Wähle alle passenden Stellen aus.",
    fields:[multi("same","Stellen mit f(x) = f′(x)",{minus:"x = −2",zero:"x = 0",one:"x = 1",two:"x = 2"},["zero","two"],
      {wrong:"Vergleiche x² mit 2x. Wenn du direkt durch x teilst, kann eine Lösung verloren gehen."})],
    hint:"Bringe x² − 2x = 0 in eine Produktform.",
    solution:"Aus x² = 2x folgt x(x − 2) = 0. Die Lösungen sind 0 und 2. Dort stimmen jeweils Höhe und Steigung überein. Bei −2 ist der Funktionswert 4 und die Steigung −4.",
    transfer:"In 12A suchst du eine positive Funktion, bei der die Übereinstimmung an jeder Stelle gilt. Mit dem Anfangswert 1 führt diese Bedingung zur natürlichen Exponentialfunktion.",
    picture:plotStudy({x:[-2.5,3],y:[-4,9],dx:1,dy:2,yTitle:"f und f′",graphs:[x=>x*x],paper:"meadow",
      start:"f(x) = x²       f′(x) = ?",finish:"x(x − 2) = 0",
      alt:"Im Koordinatensystem ist die Parabel y gleich x Quadrat zu sehen.",
      explain:"Die Ableitungsgerade schneidet die Parabel im Ursprung und beim Punkt zwei, vier.",
      draw({ctx,p,progress,done},g){
        if(progress)curve(ctx,g,x=>2*x,p.mark,{width:5,dash:[11,6],end:-2.5+5.5*progress});
        if(done)for(const x of [0,2])dot(ctx,...g.point(x,x*x),9,p.glow,p.ink,2.4);
      }})
  },
  "12A/11A":{
    source:"m11a02",goal:"Immer kleinere Beiträge und ihre wachsende Anzahl unterscheiden",
    task:"Du teilst einen Meter in n gleich lange Stücke. Die Länge jedes Stücks ist 1/n Meter. Welche Grenzwerte haben bei wachsendem n die Einzellänge und die Länge aller n Stücke zusammen, jeweils in Metern?",
    fields:[number("piece","Grenzwert der Einzellänge",0,{wrong:"Für jede noch so kleine positive Länge kannst du die Stücke durch weiteres Unterteilen kürzer machen."}),
      number("all","Grenzwert der Gesamtlänge",1,{wrong:"Wie viele Stücke der Länge 1/n gibt es bei genau dieser Unterteilung? Multipliziere vor dem Grenzübergang."})],
    hint:"Vergleiche vier Viertel mit acht Achteln und sechzehn Sechzehnteln.",
    solution:"Die Einzellänge 1/n strebt gegen 0. Die Gesamtlänge n · (1/n) ist für jedes positive ganze n genau 1. Sie hat also den Grenzwert 1.",
    transfer:"Beim Ausdruck (1 + 1/n)ⁿ rückt jeder Faktor an 1 heran. Gleichzeitig wächst die Anzahl der Faktoren. Den Grenzwert dieses Produkts kennst du deshalb noch nicht. In 12A untersuchst du dieses Zusammenspiel.",
    picture:unfold({paper:"linen",body:287,foot:113,develop:3.3,start:"1 m in gleichen Stücken",finish:["n ·",frac(1,"n"),"= 1"],
      alt:"Ein Meterstab ist in vier gleich lange Stücke unterteilt.",
      explain:"Vier, acht und sechzehn Stücke füllen jeweils denselben Meter. Die Länge eines einzelnen hervorgehobenen Stücks halbiert sich von Reihe zu Reihe.",
      draw({ctx,p,m,model}){
        for(const [i,n] of [4,8,16].entries()){
          const y=53+88*i,w=536/n;
          group(ctx,{opacity:!i?1:model.show?m.stagger(i-1,1.34,.32,.82):0},()=>{
            for(let j=0;j<n;j++){
              const x=65+j*w;
              box(ctx,x,y-23,w,46,j?p.soft:p.glow,0);
              line(ctx,[[x,y-23],[x,y+23]],p.ink,2.5);
            }
            line(ctx,[[65,y-23],[601,y-23],[601,y+23],[65,y+23]],p.ink,2.5);
            label(ctx,"n = "+n,675,y,{size:31,color:p.ink});
          });
        }
      }})
  },
  "12A/10E":{
    source:"m10e04",goal:"Bei der Umkehrung Eingabe und Ausgabe vertauschen",
    task:"Die Funktion f(x) = 2ˣ hat den Graphenpunkt (2 | 4). Welcher Punkt gehört dadurch sicher zum Graphen der Umkehrfunktion? Welcher Wert ist dort keine erlaubte Eingabe?",
    fields:[choice("point","Zum gegebenen Punkt gehört",{a:"(−2 | −4)",b:"(4 | 2)",c:"(2 | 1/4)"},"b",
      {wrong:"Die alte Ausgabe wird zur neuen Eingabe. In welcher Reihenfolge stehen die beiden Zahlen dann?"}),
      choice("domain","Verbotene Eingabe",{one:"1",zero:"0",part:"1/2"},"zero",
        {wrong:"Eine erlaubte Eingabe der Umkehrfunktion muss als Ausgabe von 2ˣ vorkommen."})],
    hint:"Prüfe 2⁰ und 2⁻¹. Unterscheide zwischen beliebig nahe an null und tatsächlich null.",
    solution:"Aus f(2) = 4 folgt f⁻¹(4) = 2. Der Punkt heißt (4 | 2). Die Ausgaben von 2ˣ sind stets positiv. Die Zahlen 1 und 1/2 entstehen bei 0 und −1, die Zahl 0 wird nie erreicht.",
    transfer:"Auch bei der Basis e ist der Wertebereich die Menge der positiven reellen Zahlen. Sie wird beim Umkehren zum Definitionsbereich von ln.",
    picture:plotStudy({x:[-1,5],y:[-1,5],square:true,view:[85,51,590,254],body:380,paper:"tide",
      start:"f(2) = 4",finish:[pow("f","−1"),"(4) = 2"],develop:3.8,
      alt:"Eine Marke sitzt auf dem Punkt zwei, vier. Die Diagonale y gleich x ist gestrichelt.",
      explain:"Der Graph wird um die Diagonale geklappt. Der markierte Punkt endet mit vertauschten Koordinaten bei vier, zwei.",
      draw({ctx,p,progress},g){
        const path=Array.from({length:260},(_,i)=>{const x=-1+(1+Math.log2(5))*i/259;return g.point(x,2**x);});
        reflectGraph(ctx,p,g,path,[2,4],{phase:progress,halo:false});
      }})
  },
  "12B/12A":{
    source:"m12a05",goal:"Den erlaubten Bereich einer Ableitung mitdenken",
    task:"Wie groß ist die Steigung von f(x) = ln x an der Stelle 1/4? Darfst du die Ableitung dieser reellen Funktion auch bei −1/4 auswerten?",
    fields:[number("slope","Steigung bei 1/4",4,{wrong:"Bilde den Kehrwert eines Viertels. Beachte den Unterschied zwischen Funktionswert und Steigung."}),
      choice("negative","Bei −1/4",{yes:"Ja, der Kehrwert existiert und ergibt −4.",no:"Nein, der reelle Logarithmus selbst ist dort nicht definiert.",zero:"Nein, der Kehrwert ist dort null."},"no",
        {wrong:"Eine Ableitung an einer Stelle setzt voraus, dass die ursprüngliche Funktion dort einen Wert besitzt."})],
    hint:"Die Regel (ln x)′ = 1/x gilt für x > 0.",
    solution:"Der Kehrwert von 1/4 ist 4. Bei −1/4 lässt sich zwar der Ausdruck 1/x berechnen, aber f ist dort gar nicht definiert. Deshalb gibt es an dieser Stelle auch keine Ableitung von f.",
    transfer:"In 12B begegnet dir der Logarithmus mit einem inneren Ausdruck. Dann muss dieser ganze Ausdruck positiv sein. Das entscheidet mit darüber, wo eine abgeleitete Formel gelten kann.",
    picture:plotStudy({x:[0,1.5],y:[-3,1],dx:.25,graphs:[{f:Math.log,style:{start:.025}}],yTitle:"ln x",paper:"linen",foot:118,
      start:["x =",frac(1,4)],finish:[sub("m","T"),"=",pow(parens(frac(1,4)),"−1"),"= 4"],
      alt:"Der Logarithmusgraph ist rechts der senkrechten Achse gezeichnet. Der markierte Punkt hat die erste Koordinate ein Viertel.",
      explain:"Die Tangente am Punkt hat die Steigung vier. Bei negativen Argumenten gibt es keinen Graphen dieser Funktion.",
      draw({ctx,p,progress},g){
        line(ctx,[g.point(0,0),g.point(1.5,0)],p.ink,2.4);
        const point=[.25,Math.log(.25)];
        if(progress)slopeLine(ctx,p,g,point,4,{progress});
        dot(ctx,...g.point(...point),8,p.glow,p.ink,2.4);
      }})
  },
  "12B/11D":{
    source:"m11d03",goal:"Ein Produkt vor dem Ableiten ausmultiplizieren",
    task:"Ein Beet hat die Seitenlängen x + 3 und x + 2 in Metern, x > 0. Die Flächenzahl ist A(x) = (x + 3)(x + 2). Gib A′(x) als Term in x an.",
    fields:[term("rate","Änderungsrate A′(x)","x","2x+5",{wrong:"Beim Ausmultiplizieren entstehen neben x² und 6 zwei rechteckige Streifen. Welche linearen Terme gehören dazu?"})],
    hint:"Schreibe die Funktion zunächst als Summe von Potenzen und leite jeden Summanden einzeln ab.",
    solution:"Aus x² + 3x + 2x + 6 wird x² + 5x + 6. Die Ableitung ist 2x + 5. Ein bloßes Multiplizieren der beiden Einzelableitungen hätte 1 geliefert.",
    transfer:"Die zwei Seiten wachsen gleichzeitig. Ihre momentanen Beiträge zur Flächenänderung sind x + 2 und x + 3. In 12B erklärst du, warum sich bei einem Produkt zwei Beiträge addieren.",
    picture:glazedParts([4,3],[4,2],{widths:["x","3"],heights:["x","2"],areas:[["x²","3x"],["2x","6"]],seed:332,
      start:"A(x) = (x + 3)(x + 2)",finish:"A′(x) = 2x + 3 + 2",
      alt:"Ein Rechteck ist in zwei Spalten der Breiten x und drei und zwei Zeilen der Höhen x und zwei unterteilt.",
      explain:"Ein Quadrat, zwei Streifen und eine feste Ecke stehen für die vier Summanden der Fläche."})
  },
  "12B/10E":{
    source:"m10e04",goal:"Die Reihenfolge zweier Zuordnungen beachten",
    task:"Zwei Rechenschritte stehen zur Wahl. S zieht 3 ab, W zieht die nichtnegative Quadratwurzel. Beginne jeweils mit 4. Was erhältst du zuerst mit S und danach W? Was erhältst du in umgekehrter Reihenfolge?",
    fields:[number("rootlast","Erst S, dann W",1,{wrong:"Ziehe zuerst von 4 die 3 ab. Aus dem Zwischenergebnis ziehst du die Wurzel."}),
      number("subtractlast","Erst W, dann S",-1,{wrong:"Ziehe die Wurzel direkt aus 4. Erst vom Ergebnis ziehst du 3 ab."})],
    hint:"Schreibe nach jedem Durchgang den Zwischenwert auf. Die Wurzel wird nur aus dem an dieser Stelle angekommenen Wert gezogen.",
    solution:"Erst S führt über 4 − 3 = 1 zu √1 = 1. Erst W führt über √4 = 2 zu 2 − 3 = −1. Die Ausgabe des ersten Schritts wird jeweils die Eingabe des zweiten.",
    transfer:"W(S(x)) ist nur für x ≥ 3 reell, S(W(x)) schon für x ≥ 0. Wenn sich die Schritte ändern, hat das Folgen für den Definitionsbereich und später für die Kettenregel.",
    picture:unfold({paper:"tide",body:307,develop:3.6,start:"S(x) = x − 3       W(x) = √x",finish:"W(S(4)) = 1       S(W(4)) = −1",
      alt:"Zwei Wege starten bei vier. Der obere führt über S und W, der untere über W und S.",
      explain:"Oben stehen die Werte vier, eins, eins. Unten vier, zwei, minus eins.",
      draw({ctx,p,model,m}){
        for(const [j,values] of [[4,1,1],[4,2,-1]].entries()){
          const names=j?["Start","W","S"]:["Start","S","W"];
          chain(ctx,p,values,{y:61+j*147,r:36,caption:i=>names[i],link:i=>names[i]==="W"?"Wurzel":"− 3",
            show:i=>i===0?1:model.show?m.stagger(i-1,.88,.15+j*1.72,.59):0,unknown:"?"});
        }
      }})
  },
  "12C/12B":{
    source:"m12b04",goal:"Die innere Ableitung in einem Produkt berücksichtigen",
    task:"Für x ≥ 0 ist f(x) = x · e⁻²ˣ. Welche Formel gibt die Ableitung im Inneren an und bei welchem x ist die Tangente waagerecht?",
    fields:[choice("derivative","Formel für f′(x)",{one:"(1 − 2x) · e⁻²ˣ",two:"(1 + x) · e⁻²ˣ",three:"−2 · e⁻²ˣ"},"one",
      {wrong:"Die Produktregel gibt zwei Summanden. Beim Ableiten des Exponentialfaktors entsteht zusätzlich der Faktor −2."}),
      number("root","x der waagerechten Tangente","1/2",{wrong:"Die Exponentialfunktion ist überall positiv. Welcher andere Faktor kann in der Ableitung null werden?"})],
    hint:"Die Ableitung von e⁻²ˣ lautet −2 · e⁻²ˣ. Klammere nach der Produktregel den gemeinsamen Exponentialfaktor aus.",
    solution:"f′(x) = e⁻²ˣ − 2x · e⁻²ˣ = (1 − 2x) · e⁻²ˣ. Nur der erste Faktor kann null werden. Das geschieht bei x = 1/2. Das Vorzeichen wechselt von positiv zu negativ.",
    transfer:"Ersetzt du die 2 im Exponenten durch eine positive Zahl a, verschiebt sich die Hochstelle zu 1/a. In 12C gewinnst du aus einer beobachteten Hochstelle also einen Modellparameter zurück.",
    picture:plotStudy({x:[0,2],y:[0,.25],dx:.25,dy:.05,yTitle:"f(x)",graphs:[x=>x*Math.exp(-2*x)],paper:"meadow",
      start:["f(x) = x ·",pow("e","−2x")],finish:["f′(x) =",parens("1 − 2x"),"·",pow("e","−2x")],
      alt:"Ein Graph beginnt bei null, steigt an und fällt dann wieder.",
      explain:"Beim Punkt mit erster Koordinate ein halb wird die Tangente waagerecht.",
      draw({ctx,p,progress},g){
        if(!progress)return;
        const x=1.5-progress,v=x*Math.exp(-2*x);
        slopeLine(ctx,p,g,[x,v],(1-2*x)*Math.exp(-2*x),{progress:Math.min(1,5*progress)});
        dot(ctx,...g.point(x,v),8,p.glow,p.ink,2.4);
      }})
  },
  "12C/11J":{
    source:"m11j02",goal:"Aus drei Bedingungen drei Unbekannte bestimmen",
    task:"Eine Kurve h(x) = ax² + bx + c verläuft durch (0 | 2), (1 | 5) und (2 | 6). Aus den Punkten folgen c = 2, a + b + c = 5 und 4a + 2b + c = 6. Welche Zahlen sind a, b und c?",
    fields:[number("a","Koeffizient a",-1,{wrong:"Nach Einsetzen von c gilt a + b = 3 und 4a + 2b = 4. Ziehe zweimal die erste Gleichung von der zweiten ab."}),
      number("b","Koeffizient b",4,{wrong:"Nutze a + b = 3. Wenn a negativ ist, kann b größer als 3 sein."}),
      number("c","Koeffizient c",2,{wrong:"Setze x = 0 ein. Dann bleibt nur der konstante Term."})],
    hint:"Setze den Wert von c zuerst in die beiden anderen Zeilen ein. Eliminiere anschließend b.",
    solution:"Es bleiben a + b = 3 und 4a + 2b = 4. Nach Abziehen des Doppelten der ersten Zeile folgt 2a = −2. Damit sind a = −1, b = 4 und c = 2. Die Probe bei x = 2 ergibt −4 + 8 + 2 = 6.",
    transfer:"Hier waren die Gleichungen schon gegeben. In 12C übersetzt du selbst mathematische Spuren in Zeilen. Auch eine gemessene Steigung oder eine waagerechte Tangente kann eine Bedingung für die Koeffizienten liefern.",
    picture:plotStudy({x:[0,4],y:[0,7],dots:[[0,2],[1,5],[2,6]],paper:"tide",yTitle:"Höhe h",
      start:"h(x) = ax² + bx + c",finish:"h(x) = −x² + 4x + 2",
      alt:"Drei einzelne Punkte sind vorgegeben. An den Stellen null, eins und zwei haben sie die Höhen zwei, fünf und sechs.",
      explain:"Die bestimmte Parabel läuft genau durch alle drei Punkte und erreicht bei zwei ihre größte Höhe.",
      draw({ctx,p,progress},g){
        if(progress)curve(ctx,g,x=>2+4*x-x*x,p.mark,{width:4.7,end:4*progress});
      }})
  },
  "12C/11E":{
    source:"m11e03",goal:"Beim Optimieren auch die Ränder prüfen",
    task:"Eine Größe wird durch f(x) = x³ − 3x auf dem abgeschlossenen Intervall von 0 bis 2 beschrieben. Wo liegt das globale Minimum und wo das globale Maximum? Gib jeweils die Stelle x an.",
    fields:[number("min","Stelle des Minimums",1,{wrong:"Löse 3x² − 3 = 0 und prüfe, welche Lösung im erlaubten Intervall liegt. Vergleiche dann die Funktionswerte."}),
      number("max","Stelle des Maximums",2,{wrong:"Ein größter Wert kann am Rand liegen. Prüfe deshalb f(0) und f(2) zusätzlich zur inneren Stelle."})],
    hint:"Die einzige innere Stelle mit waagerechter Tangente ist x = 1. Lege eine Liste mit beiden Rändern und dieser Stelle an.",
    solution:"f(0) = 0, f(1) = −2 und f(2) = 2. Also liegt das Minimum bei 1 und das Maximum bei 2. Die Ableitung bei 2 ist positiv, aber weiter rechts endet der zulässige Bereich.",
    transfer:"Bei einer Nebenbedingung in 12C ergibt sich das zulässige Intervall aus der Situation. Seine Ränder können echte Möglichkeiten sein oder bereits eine nicht mehr erlaubte Bauform darstellen.",
    picture:plotStudy({x:[0,2],y:[-3,3],dx:.25,yTitle:"f(x)",graphs:[x=>x**3-3*x],paper:"linen",
      start:"0 ≤ x ≤ 2",finish:"f(1) = −2        f(2) = 2",
      alt:"Der Graph fällt vom linken Rand aus und steigt nach seiner Tiefstelle bis zum rechten Rand.",
      explain:"Die Markierungen vergleichen die Werte null am linken Rand, minus zwei innen und zwei am rechten Rand.",
      draw({ctx,p,m,model},g){
        line(ctx,[g.point(0,0),g.point(2,0)],p.ink,2);
        if(model.show)for(const x of [0,1,2])group(ctx,{opacity:m.stagger(x,.94,.18,.64)},()=>{
          dot(ctx,...g.point(x,x**3-3*x),9,p.glow,p.ink,2.4);
        });
      }})
  },
  "12D/11K":{
    source:"m11k03",goal:"Die gesuchte Menge zwischen zwei sicheren Schranken halten",
    task:"Von t = 0 bis t = 2 Minuten fließt Wasser mit der Rate r(t) = 1 + t² in Litern pro Minute. Teile die Zeit in zwei Abschnitte von je einer Minute. Welche Menge liefert die untere Treppe, welche die obere?",
    fields:[number("lower","Untersumme in Litern",3,{wrong:"Auf jedem der zwei Abschnitte ist die Rate links am kleinsten. Nimm die Werte bei 0 und 1."}),
      number("upper","Obersumme in Litern",7,{wrong:"Für die obere Treppe brauchst du auf jedem Abschnitt das Maximum. Welche beiden Raten gehören zu den rechten Enden?"})],
    hint:"Die Rate steigt von 1 über 2 auf 5 Liter pro Minute. Jede Rechteckbreite ist eine Minute.",
    solution:"Die untere Treppe liefert 1 · 1 + 2 · 1 = 3 Liter, die obere 2 · 1 + 5 · 1 = 7 Liter. Der wirkliche Zufluss liegt dazwischen. Die Endpunkte funktionieren hier wegen der durchgehend steigenden Rate.",
    transfer:"In 12D verfeinerst du die Teilung. Die Lücke zwischen Unter- und Obersumme lässt sich bei dieser stetigen Rate beliebig klein machen. So wird die bis dahin unbekannte Menge eindeutig bestimmt.",
    picture:(()=>{
      const f=schoolPolynomial("1+x²");
      const boards=[83,453].map(x=>enclosure(f,[0],plane([0,2],[0,6],[x,58,242,198]),{dx:1,dy:2,xTitle:"min",yTitle:"L/min"}));
      const {lower,upper}=boards[0].divide(2).s;
      return unfold({paper:"tide",body:319,develop:3.3,start:"Zwei Abschnitte zu je 1 min",
        finish:String(lower.total)+" L ≤ Menge ≤ "+String(upper.total)+" L",
        alt:"Zwei gleiche Graphen zeigen den Anstieg der Rate in den beiden Minuten.",
        explain:"Die linke Treppe berührt die Kurve jeweils am linken Rand, die rechte am rechten Rand. Die Summen sind drei und sieben Liter.",
        draw({ctx,p,m,model}){
          for(let i=0;i<2;i++){
            const opacity=model.show?m.stagger(i,1.3,.16,1.02):0;
            boards[i].paint(ctx,p,2,{lower:i?0:opacity,upper:i?opacity:0});
          }
        }});
    })()
  },
  "12D/11B":{
    source:"m11b02",goal:"Eine einzelne Abweichung von einem Sprung unterscheiden",
    task:"Eine Funktion hat für alle x ≠ 1 den Wert x + 1. Bei x = 1 wurde stattdessen der Wert 3 eingetragen. Ist sie dort stetig? Wie ließe sich die Abweichung beheben?",
    fields:[choice("point","Aussage an der Stelle 1",{same:"Sie ist stetig, weil sie überall einen Wert hat.",gap:"Sie ist unstetig. Eine Änderung von f(1) auf 2 genügt.",jump:"Sie hat einen Sprung. Die beiden Seiten haben unterschiedliche Grenzwerte."},"gap",
      {wrong:"Vergleiche den Grenzwert der benachbarten Werte von links und von rechts mit dem eingetragenen Funktionswert."})],
    hint:"Für Annäherungen von beiden Seiten verwendest du die Gerade y = x + 1.",
    solution:"Beide einseitigen Grenzwerte sind 2. Der eingetragene Punkt auf Höhe 3 weicht davon ab. Mit f(1) = 2 verläuft die Funktion an der Stelle stetig.",
    transfer:"In 12D ist Stetigkeit eine hinreichende Voraussetzung dafür, dass sich Ober- und Untersummen beliebig gut annähern. Sie ist nicht notwendig. Hier kannst du die Breite der vom Ausreißer betroffenen Rechtecke beliebig verkleinern.",
    picture:plotStudy({x:[0,2],y:[0,4],dx:.5,xTitle:"x",yTitle:"f(x)",paper:"linen",
      start:"f(1) = 3",finish:"Stetig mit f(1) = 2",
      alt:"Auf der Geraden fehlt der Punkt bei eins, zwei. Darüber steht ein ausgefüllter Punkt bei eins, drei.",
      explain:"Die Nachbarwerte bleiben unverändert. Der abweichende Punkt wird durch den Punkt mit der Höhe zwei ersetzt.",
      draw({ctx,p,progress,done},g){
        const f=x=>x+1;
        seamGraph(ctx,p,g,seam(1,{left:f,right:f,at:done?2:3}),{guides:true,ink:p.other,other:p.other,r:9});
        if(progress&&!done)for(const d of [-1,1]){
          const x=1+d*(.9-.81*progress);
          dot(ctx,...g.point(x,f(x)),6,p.glow,p.ink,2.4);
        }
      }})
  },
  "12E/12D":{
    source:"m12d08",goal:"Bilanz und geometrische Fläche getrennt berechnen",
    task:"Der Graph von f(x) = x − 1 liegt auf [0,4] teilweise unterhalb der x-Achse. Berechne das bestimmte Integral von 0 bis 4 und den gesamten geometrischen Flächeninhalt zwischen Graph und x-Achse.",
    fields:[number("net","Integral von 0 bis 4",4,{wrong:"Das kleine Dreieck unterhalb der Achse liefert im Integral einen negativen Beitrag."}),
      number("area","Geometrischer Flächeninhalt",5,{wrong:"Addiere beide Dreiecksflächen als positive Zahlen. Die Grundseiten haben die Längen 1 und 3."})],
    hint:"Teile das Intervall an der Nullstelle x = 1. Beide Dreiecke haben gleich lange Katheten, aber verschiedene Größen.",
    solution:"Das linke Dreieck hat die Fläche 1/2, das rechte 9/2. Das Integral ergibt −1/2 + 9/2 = 4. Die gesamte Fläche ist dagegen 1/2 + 9/2 = 5.",
    transfer:"In 12E bewegt sich die obere Integrationsgrenze. Während die Grenze nach rechts durch den negativen Bereich wandert, nimmt die Bilanz ab. Genau das soll die Ableitung der Integralfunktion erklären.",
    picture:plotStudy({x:[0,4],y:[-1.6,3.5],dx:.5,yTitle:"f(x)",paper:"meadow",foot:145,formula:integralLine,
      start:[integral(0,4,parens("x − 1"))],finish:["−",frac(1,2),"+",frac(9,2),"= 4       A = 5"],
      alt:"Eine ansteigende Gerade beginnt bei minus eins, schneidet die Achse bei eins und endet bei der Höhe drei.",
      explain:"Unterhalb der Achse erscheint ein kleines Dreieck, darüber ein größeres. Die Bilanz zieht das kleine Dreieck ab.",
      draw({ctx,p,progress},g){
        const f=x=>x-1;
        signedRegion(ctx,p,g,f,0,4*progress,{zeros:[1]});
        curve(ctx,g,f,p.ink,{width:4.7});
        line(ctx,[g.point(0,0),g.point(4,0)],p.ink,2.4);
        if(progress)line(ctx,[g.point(4*progress,0),g.point(4*progress,f(4*progress))],p.ink,2.5);
      }})
  },
  "12E/12B":{
    source:"m12b04",goal:"Einen Faktor durch Ableiten überprüfen",
    task:"Für welche Zahl a hat F(x) = a · e³ˣ die Ableitung f(x) = e³ˣ? Zeige durch deine zweite Auswahl, warum dieselbe Zahl auch bei F(x) + 8 funktioniert.",
    fields:[number("factor","Vorfaktor a","1/3",{wrong:"Beim Ableiten der Exponentialfunktion mit innerer Funktion 3x entsteht ein zusätzlicher Faktor 3."}),
      choice("shift","Warum ändert die 8 nichts?",{fixed:"Die Ableitung jeder konstanten Funktion ist null.",exp:"Eine Addition außerhalb der Exponentialfunktion verändert niemals die Höhe.",zero:"e³ˣ verschwindet bei x = 0."},"fixed",
        {wrong:"Unterscheide die Höhe der Kurve von ihrer lokalen Steigung."})],
    hint:"Schreibe die Ableitung als 3a · e³ˣ. Der gewünschte Gesamtfaktor ist 1.",
    solution:"Nach der Kettenregel gilt F′(x) = 3a · e³ˣ. Daher muss 3a = 1 gelten und a = 1/3 sein. Die 8 verschiebt alle Höhen gleich weit. Jede Differenz zweier Höhen bleibt gleich.",
    transfer:"In 12E heißen Funktionen mit derselben Ableitung f Stammfunktionen von f. Auf einem Intervall unterscheiden sie sich höchstens um eine Konstante. Ein einzelner Funktionswert kann diese Konstante festlegen.",
    picture:working([[["F(x) = a ·",pow("e","3x"),"+ 8"],"Ansatz"],
      [["F′(x) = a ·",pow("e","3x"),"· 3"],"Kettenregel"],
      [["3a = 1    ⇒    a =",frac(1,3)],"Faktor bestimmen"]],{height:400,paper:"night",
      alt:"Eine Exponentialfunktion mit innerer Funktion drei x, Vorfaktor a und einer addierten Konstanten acht.",
      explain:"Beim Ableiten entfällt die Acht. Das Dreifache des Vorfaktors muss eins sein."})
  },
  "12F/12E":{
    source:"m12e04",goal:"Die aktuelle Rate von der angesammelten Menge unterscheiden",
    task:"F(x) ist das Integral von 3 − t von t = 1 bis t = x. Welchen Wert hat F am Start bei x = 1? Welche Steigungen F′(2) und F′(4) hat die Integralfunktion?",
    fields:[number("start","F(1)",0,{wrong:"Bei identischen Grenzen hat der Streifen die Breite null."}),
      number("early","F′(2)",1,{wrong:"Der Hauptsatz liefert die Höhe des Integranden an der oberen Grenze. Setze dort 2 ein."}),
      number("late","F′(4)",-1,{wrong:"Die aktuelle Höhe des Integranden liegt bei 4 unter der Nulllinie. Die vorher angesammelte Menge ändert die Steigung nicht."})],
    hint:"Bei gleichem Anfang und Ende wird nichts gesammelt. Für die Steigung brauchst du dagegen nur f(x) = 3 − x.",
    solution:"F(1) = 0. Weil der Integrand stetig ist, gilt F′(x) = 3 − x. Die Steigungen sind also 1 und −1. Bei x = 4 ist die Bilanz noch positiv, obwohl sie dort bereits abnimmt.",
    transfer:"In 12F verwendest du dieselbe Beziehung rückwärts. Du suchst zu einer vorgegebenen Rate eine Funktion, deren Ableitung genau diese Rate ist, und bildest die Differenz der Randwerte.",
    picture:(()=>{
      const pair=accumulation(schoolPolynomial("3-x"),1);
      const panels=accumulationPanels(pair,{range:[1,5],rateRange:[-2,3],amountRange:[-3,3],zeros:[3],view:[98,45,589,298]});
      return unfold({paper:"tide",body:386,foot:142,develop:5.7,formula:integralLine,
        start:["F(x) =",integral(1,"x",parens("3 − t"),"t")],finish:["F(1) = 0    F′(2) = 1    F′(4) = −1"],
        alt:"Oben ist die Rate drei minus t eingetragen. Unten beginnt die Integralfunktion an der Stelle eins bei null.",
        explain:"Die obere Höhe bestimmt unten die Tangentensteigung. Nach drei fällt die untere Kurve trotz positiver bisheriger Bilanz.",
        draw({ctx,p,m,model}){
          const x=model.show?1+m.range(.1,1.5)+2*m.range(2.46,5.25):1;
          panels.paint(ctx,p,x,{top:"Rate   f(t) = 3 − t",bottom:"Bilanz   F(x)",tangent:Number(model.show),full:false});
        }});
    })()
  },
  "12G/11F":{
    source:"m11f04",goal:"Den räumlichen Weg aus zwei rechtwinkligen Dreiecken aufbauen",
    task:"Ein Falke fliegt geradlinig 2 m nach Osten, 3 m nach Süden und 6 m nach oben, alles zugleich. Sein Verschiebungsvektor ist (2 | −3 | 6) in Metern. Wie groß ist das Quadrat der waagerechten Strecke d? Wie lang ist der gesamte Flug?",
    fields:[number("shadow","d² in m²",13,{wrong:"Zum Schatten gehören nur die beiden waagerechten Komponenten. Quadriere auch die negative Zahl als Ganzes."}),
      number("length","Flugstrecke in m",7,{wrong:"Verwende d² direkt als einen Summanden. Addiere das Quadrat der Höhe und ziehe erst dann die Wurzel."})],
    hint:"Schau zuerst von oben. Drehe dann die Blickrichtung so, dass du den Schatten und den Höhenunterschied gemeinsam von der Seite siehst.",
    solution:"Der Schatten hat d² = 2² + (−3)² = 13 in Quadratmetern. Er bildet die Grundseite des zweiten Dreiecks. Die Flugstrecke ist √(13 + 36) m = 7 m. Die Summe 2 + 3 + 6 würde zu drei nacheinander geflogenen Teilstrecken gehören.",
    transfer:"In 12G multiplizierst du die Komponenten eines Vektors mit sich selbst und addierst. Dieses Skalarprodukt liefert das Längenquadrat. Mit zwei verschiedenen Vektoren kannst du auch fragen, wie viel in eine bestimmte Richtung zeigt.",
    picture:hingeLength([2,-3,6],{unitLabel:"1 m",start:"d² = 2² + (−3)²",finish:[root("13 + 6²"),"m = 7 m"],
      alt:"Der Flug von oben. Der waagerechte Weg d ist die Hypotenuse zu zwei und drei Metern.",
      explain:"Kamera und Meterleiste wechseln den Maßstab. Dieselbe Strecke d wird zur Grundseite. Mit sechs Metern Höhe ergibt sich die Flugstrecke sieben Meter."})
  },
  "12G/9B":{
    source:"m09b02",goal:"Die Ankathete als gerichteten Anteil einer Länge vorbereiten",
    task:"Ein 15 m langes straffes Seil läuft schräg vom Boden zu einer Baumkrone. Für den spitzen Winkel α zwischen Seil und waagerechtem Boden gilt cos α = 3/5. Wie lang ist der Schatten des Seils bei senkrechtem Licht?",
    fields:[number("base","Waagerechte Strecke in m",9,{wrong:"Die 15 m liegen gegenüber dem rechten Winkel. Der Kosinus ist der Quotient aus Ankathete und Hypotenuse."})],
    hint:"Schreibe cos α = b / 15 mit allen Längen in Metern. Löse nach der waagerechten Strecke b auf.",
    solution:"b = 15 m · 3/5 = 9 m. Der Schatten ist kürzer als das Seil. Die 12 m des anderen Schenkels wären die Höhe über dem Boden.",
    transfer:"In 12G tritt zur Länge des Schattens eine Richtung. Ein spitzer Winkel zur gewählten Achsenrichtung liefert einen positiven Anteil. Bei einem stumpfen Winkel zeigt der Anteil zurück.",
    picture:rightRope(9,12,{unknown:"base",unit:"m",angle:"α",paper:"meadow",measure:{height:""},
      start:["cos α =",frac(3,5)],finish:["15 m ·",frac(3,5),"= 9 m"],
      alt:"Das fünfzehn Meter lange Seil bildet die Hypotenuse. Der gesuchte Schatten liegt am Winkel Alpha.",
      explain:"Die Ankathete wird von links nach rechts nachgezeichnet. Sie ist neun Meter lang."})
  },
  "12H/12G":{
    source:"m12g04",goal:"Eine gemeinsame Senkrechte rechnerisch prüfen",
    task:"Zwei Streben zeigen in die Richtungen u = (1 | 0 | −1) und v = (0 | 1 | −1). Welche Vektoren geben eine Richtung an, die auf beiden Streben senkrecht steht? Wähle alle passenden aus.",
    fields:[multi("normal","Mögliche Richtungsvektoren",{one:"(1 | 1 | 1)",first:"(1 | 0 | 1)",other:"(−2 | −2 | −2)",zero:"(0 | 0 | 0)"},
      ["one","other"],{wrong:"Beide Skalarprodukte müssen null sein. Beachte auch, dass ein Richtungsvektor eine positive Länge braucht."})],
    hint:"Mit n = (a | b | c) erhältst du n · u = a − c und n · v = b − c. Es gibt mehr als einen zulässigen Vektor.",
    solution:"Aus a = c und b = c folgen drei gleiche Komponenten. Jedes von null verschiedene Vielfache von (1 | 1 | 1) passt. (1 | 0 | 1) steht nur auf u senkrecht. Der Nullvektor selbst gibt keine Richtung an.",
    transfer:"In 12H spannen zwei unabhängige Richtungen eine Ebene auf. Die gemeinsame Senkrechte fasst ihre Orientierung in einem Normalenvektor zusammen. Ein zusätzlicher Punkt legt die Lage fest.",
    picture:(()=>{
      const u=[1,0,-1],v=[0,1,-1],n=float3(crossProduct(u,v));
      return unfold({paper:"night",body:427,develop:3.7,start:"u = (1 | 0 | −1)    v = (0 | 1 | −1)",finish:"n = u × v = (1 | 1 | 1)",
        alt:"Zwei Pfeile u und v spannen ein schräges Gitter auf.",
        explain:"Der Pfeil n wächst aus dem gemeinsamen Anfangspunkt. Zwei rechte Winkel markieren die Senkrechten zu u und zu v.",
        draw({ctx,p,m,model,progress}){
          const c=spaceFrame({target:origin,center:[380,202],unit:98,yaw:-Math.PI/4+.2*(1-progress),pitch:.16+.32*progress});
          normalPatch(ctx,p,c,origin,u,v,n,{normal:model.show?m.range(.62,2.77):0,mark:.31,offsets:[[26,4],[-26,4],[25,-4]]});
        }});
    })()
  },
  "12H/11G":{
    source:"m11g02",goal:"Einen Geradenparameter an allen drei Koordinaten prüfen",
    task:"Eine Sonde bewegt sich nach g(t) = (1 | 1 | 1) + t · (2 | 1 | 2). Bei welchem t stimmt die x-Koordinate mit P(5 | 3 | 3) überein? Wie hoch ist die Sonde dann über der Ebene z = 0?",
    fields:[number("time","Parameter t",2,{wrong:"Löse für die erste Koordinate 1 + 2t = 5."}),
      number("height","Höhe der Sonde",5,{wrong:"Setze dasselbe t in die dritte Koordinate von g ein. P ist nur ein Vergleichspunkt."})],
    hint:"Ein einziger Parameterwert legt alle drei Koordinaten fest. Vergleiche erst danach mit P.",
    solution:"t = 2 ergibt g(2) = (5 | 3 | 5). Die ersten beiden Koordinaten stimmen, doch die Sonde ist zwei Einheiten höher als P. Die Übereinstimmung in der Draufsicht reicht für einen räumlichen Treffer nicht aus.",
    transfer:"In 12H bekommen zwei Richtungen je einen Parameter. Für eine Punktprobe muss dasselbe Parameterpaar wieder alle drei Koordinaten gleichzeitig liefern.",
    picture:unfold({paper:"tide",body:370,develop:3.9,start:"A(1 | 1 | 1)      P(5 | 3 | 3)",finish:"g(2) = (5 | 3 | 5)",
      alt:"Die Fluglinie steigt von A an. P ist als Vergleichspunkt markiert.",
      explain:"Die Sonde endet über dem Punkt P. Der senkrechte Abstand von der Sonde zu P ist zwei.",
      draw({ctx,p,m,model,progress}){
        const A=[1,1,1],P=[5,3,3],at=t=>move3(A,[2,1,2],t);
        const c=spaceFrame({view:[70,36,620,291],yaw:.86-.48*progress,pitch:.43-.19*progress,box:[[0,6],[0,4],[0,6]]});
        planeGrid(ctx,p,c,2);
        line(ctx,[at(-.5),at(2.5)].map(c.project),p.ink,3,[10,7]);
        if(model.show){
          const t=2*m.range(.12,2.45),b=at(t);
          if(t>0)vector3(ctx,p,c,A,b,{ink:p.mark,width:5});
          if(t===2)line(ctx,[b,move3(b,[0,0,-2],m.range(2.52,3.8))].map(c.project),p.other,4,[8,6]);
          if(t>.12)spot3(ctx,p,c,b,{ink:p.mark,offset:[-35,-14],name:t===2?"g(2)":""});
        }
        spot3(ctx,p,c,A,{name:"A",ink:p.ink,offset:[-23,-9]});
        spot3(ctx,p,c,P,{name:"P",ink:p.other,offset:[23,7]});
      }})
  },
  "12H/11J":{
    source:"m11j05",goal:"Abhängige Bedingungen erkennen und die Lösungen beschreiben",
    task:"Drei Vorgaben gelten für reelle x, y und z. Es ist x + y = 3, y + z = 4 und x + 2y + z = 7. Welche Beschreibung erfasst alle Lösungen?",
    fields:[choice("set","Lösungsmenge",{one:"Nur (2 | 1 | 3)",none:"Keine, weil y doppelt vorkommt",free:"(3 − t | t | 4 − t) für jedes reelle t",more:"(s | 3 − s | t) für beliebige reelle s und t"},"free",
      {wrong:"Addiere die ersten beiden Zeilen. Prüfe, wie viele unabhängige Bedingungen übrig bleiben."})],
    hint:"Wähle y = t. Welche Werte erzwingen die ersten beiden Gleichungen dann für x und z?",
    solution:"Die dritte Zeile ist die Summe der beiden ersten. Zu jedem reellen t passt genau das Tripel (3 − t | t | 4 − t). Der Einzelpunkt (2 | 1 | 3) ist nur die Lösung für t = 1.",
    transfer:"In 12H siehst du jede dieser Bedingungen als Ebene. Zwei schneiden sich in einer Geraden. Die dritte enthält hier die ganze Gerade, weil ihre Gleichung eine Summe der ersten beiden ist.",
    picture:working([["x + 2y + z = 7","dritte Zeile"],["(x + y) + (y + z) = 3 + 4","Summe der ersten beiden"],
      ["x = 3 − t      z = 4 − t","y = t frei wählen"],["(3 − t | t | 4 − t)","alle Lösungen"]],
      {alt:"Die dritte Bedingung lautet x plus zweimal y plus z gleich sieben.",
        explain:"Die Summe der ersten beiden Zeilen ergibt genau die dritte. Mit y gleich t ergeben sich alle Lösungen.",height:431,size:39})
  },
  "12I/12H":{
    source:"m12h04",goal:"Punktprobe und Normalenrichtung einer Ebene verbinden",
    task:"Ein Dachstück liegt in der Ebene E mit x + 2y + z = 4. In welcher Höhe z liegt E über x = 1 und y = 1? Welcher der Vektoren steht senkrecht auf der Dachfläche?",
    fields:[number("height","Höhe z",1,{wrong:"Ziehe den x-Anteil und den doppelten y-Anteil von 4 ab."}),
      choice("direction","Normale",{a:"(1 | 1 | 1)",b:"(1 | 2 | 1)",c:"(0 | 0 | 1)",d:"(2 | −1 | 0)"},"b",
        {wrong:"Die drei Koeffizienten links gehören zu einer gemeinsamen Richtung. Eine lotrechte Stütze kann auf einem schrägen Dach schief stehen."})],
    hint:"Schreibe die linke Seite als Skalarprodukt eines festen Vektors mit (x | y | z).",
    solution:"Einsetzen ergibt 1 + 2 + z = 4, also z = 1. Für jede Verschiebung innerhalb der Ebene ändert sich die linke Seite um null. Diese Verschiebung steht damit senkrecht auf n = (1 | 2 | 1).",
    transfer:"In 12I suchst du von einem Punkt aus die kürzeste Verbindung zur Ebene. Sie verläuft in einer Normalenrichtung. Die Höhe über dem Boden ist bei einem schrägen Dach eine andere Messung.",
    picture:unfold({body:401,develop:4,start:"x + 2y + z = 4",finish:"P(1 | 1 | 1)     n = (1 | 2 | 1)",paper:"meadow",
      alt:"Ein dreieckiger Ausschnitt der Ebene verbindet die drei Achsenabschnitte vier, zwei und vier.",
      explain:"Eine senkrecht nach oben geführte Strecke trifft in P auf das Dach. Von dort steigt die Normale schräg nach rechts.",
      draw({ctx,p,m,model}){
        const {c,paint}=interceptFrame({center:[333,255],limit:4,unit:43});
        paint(ctx,p,[4,2,4],{show:false});
        const A=[1,1,0],P=[1,1,1],N=[2,3,2];
        spot3(ctx,p,c,A,{ink:p.ink,r:5});
        if(!model.show)return;
        const t=m.range(0,1.55),u=m.range(1.72,3.86);
        line(ctx,[A,move3(A,[0,0,1],t)].map(c.project),p.other,5);
        if(u>0)vector3(ctx,p,c,P,N,{ink:p.mark,width:6,t:u});
        if(t===1){
          const [x,y]=c.project(P);
          line(ctx,[[x-93,y-23],[x,y]],p.ink,1.8);
          spot3(ctx,p,c,P,{ink:p.ink,name:"P",offset:[-111,-26]});
        }
        if(u===1)label(ctx,"n",...move3(c.project(N),[20,-9]),{size:27,color:p.mark,weight:600});
      }})
  },
  "12J/11I":{
    source:"m11i03",goal:"Den Schwerpunkt und die Breite einer Trefferzahl bestimmen",
    task:"Von 16 Samen keimt jeder unabhängig mit Wahrscheinlichkeit 1/2. X ist die Anzahl der Keimlinge. Welchen Erwartungswert und welche Standardabweichung hat X?",
    fields:[number("mean","Erwartungswert von X",8,{wrong:"Multipliziere die Zahl der Versuche mit der einzelnen Trefferwahrscheinlichkeit."}),
      number("spread","Standardabweichung von X",2,{wrong:"n · p · (1 − p) ist die Varianz. Für die Standardabweichung fehlt noch ein Schritt."})],
    hint:"Jeder Samen zählt als 0 oder 1. Seine Varianz ist 1/2 · 1/2. Bei Unabhängigkeit addieren sich die Varianzen.",
    solution:"Der Erwartungswert ist 16 · 1/2 = 8. Die Varianz ist 16 · 1/2 · 1/2 = 4, also σ = √4 = 2. Sechs bis zehn Keimlinge liegen höchstens eine Standardabweichung vom Mittel entfernt. Andere Anzahlen bleiben möglich.",
    transfer:"In 12J berichtest du den Anteil X/16. Die Mitte und die Standardabweichung teilst du dann beide durch 16. Die Streuung des Anteils ist hier 2/16 = 1/8.",
    picture:(()=>{
      const law=binomialLaw(16,.5),bars=massView(law,{max:.24,view:[113,72,568,207]});
      return unfold({body:340,paper:"meadow",develop:3.3,start:["n = 16     p =",frac(1,2)],finish:["μ = 8       σ =",root(4),"= 2"],
        alt:"Siebzehn Balken stehen für die möglichen Trefferzahlen von null bis sechzehn.",
        explain:"Der Mittelpunkt liegt bei acht. Die Strecke reicht je eine Standardabweichung nach links bis sechs und nach rechts bis zehn.",
        draw({ctx,p,progress}){
          bars.paint(ctx,p,{strip:0,total:false,step:.05,dx:2,accent:p.other});
          if(progress)spread(ctx,p,bars.grid,law.mean.number(),law.sd,{opacity:progress,caption:false,y:82});
        }});
    })()
  },
  "12J/10I":{
    source:"m10i01",goal:"Die räumliche Auswahl von der Zahl der Wiederholungen trennen",
    task:"Vier gleich große Quadrate bilden eine Wiesenprobe. Eine Kamera zählt fehlerfrei immer nur die Blüten in A und B am Weg. Welche Änderung lässt den Mittelwert aller vier Quadrate an diesem Tag zuverlässig bestimmen?",
    fields:[choice("design","Messplan für diesen Tag",{repeat:"Die gleichen beiden Quadrate hundertmal fotografieren.",all:"Am selben Tag auch C und D vollständig zählen und die vier Anzahlen mitteln.",double:"Die Summe aus A und B verdoppeln und durch vier teilen."},"all",
      {wrong:"Mehrere fehlerfreie Fotos desselben Ausschnitts liefern keine zusätzliche Information über die übrige Fläche."})],
    hint:"Die vier Quadrate haben gleiche Fläche und zählen gleich stark. Welche davon fehlen in den bisherigen Aufnahmen?",
    solution:"A und B liefern im Mittel (8 + 9)/2 = 8,5 Blüten. Mit C und D sind es (8 + 9 + 2 + 1)/4 = 5. Der erste Mittelwert ist für die beiden Randfelder richtig. Die Auswahl verschiebt aber das Ergebnis für die gesamte Probe.",
    transfer:"In 12J trennst du Zufallsschwankungen von systematischer Verzerrung. Das Auslosen von Flächen kann jeden Standort einbeziehen. Ein größeres Bildarchiv derselben zwei Standorte leistet das hier nicht.",
    picture:(()=>{
      let field;
      const sum=windows.reduce((s,q)=>s+q.count,0);
      return unfold({body:400,develop:3.3,paper:"night",start:"A und B am Weg",finish:[frac(sum,4),"= 5   Blüten je Quadrat"],
        alt:"Vier gleich große Wiesenquadrate. A und B grenzen an den Weg. C und D liegen weiter innen.",
        explain:"Im oberen Paar stehen acht und neun Blüten, im unteren zwei und eine. Alle vier Quadrate erhalten dasselbe Gewicht.",
        draw({ctx,m,progress}){
          field??=verge();
          field(ctx,{grid:1,titles:1,chosen:progress<.45?[0,1]:[0,1,2,3],numbers:progress>.8});
          if(progress<.45)box(ctx,207,217,346,172,"#0e291e88");
          else if(progress<.81)box(ctx,207,217,346,172,"rgba(14,41,30,"+(.533*(1-m.range(1.55,2.4)))+")");
        }});
    })()
  },
  "12K/12D":{
    source:"m12d02",goal:"Eine Teilfläche über einem Intervall richtig gewichten",
    task:"Der Graph von f(x) = x/2 bildet auf dem Intervall von 0 bis 2 mit der Grundlinie und dem rechten Rand ein Dreieck. Wie groß ist die Fläche von 0 bis 1? Welchen Anteil an der gesamten Dreiecksfläche hat sie?",
    fields:[number("area","Fläche von 0 bis 1","1/4",{wrong:"Die Grundseite ist 1, die Höhe am rechten Rand dieses Teils ist 1/2. Verwende die Dreiecksformel."}),
      number("part","Anteil als Bruch","1/4",{wrong:"Die gesamte Fläche hat Grundseite 2 und Höhe 1. Teile die kleine Fläche durch die gesamte."})],
    hint:"Halbiert man bei ähnlichen Dreiecken die Grundseite, halbiert sich zugleich die zugehörige Höhe.",
    solution:"Die Gesamtfläche beträgt 2 · 1 / 2 = 1. Das kleine Dreieck hat Fläche 1 · 0,5 / 2 = 1/4. Die erste Hälfte der Grundseite trägt hier nur ein Viertel der Fläche.",
    transfer:"In 12K steht eine Gesamtfläche von 1 für alle Möglichkeiten. Die Wahrscheinlichkeit eines Intervalls liest du als begrenzte Fläche. Länge allein genügt nur bei einer gleichmäßigen Verteilung mit konstanter Dichte.",
    picture:plotStudy({paper:"tide",x:[0,2],y:[0,1.1],dx:.5,dy:.25,graphs:[x=>x/2],yTitle:"f(x)",foot:127,
      start:["f(x) =",frac("x",2)],finish:["A =",frac(1,2),"· 1 ·",frac(1,2),"=",frac(1,4)],
      alt:"Die Gerade steigt von null auf eins. Die gesamte Dreiecksfläche ist leicht gefärbt.",
      explain:"Die erste Hälfte der Grundseite reicht nur bis zur halben Höhe. Ein Viertel der Gesamtfläche wird hervorgehoben.",
      draw({ctx,p,progress},g){
        signedRegion(ctx,p,g,x=>x/2,0,2,{opacity:.19});
        if(progress){
          signedRegion(ctx,p,g,x=>x/2,0,progress,{positive:p.mark,opacity:.58});
          line(ctx,[g.point(progress,0),g.point(progress,progress/2)],p.ink,3.8);
        }
        line(ctx,[g.point(2,0),g.point(2,1)],p.ink,3);
      }})
  },
  "12K/12A":{
    source:"m12a02",goal:"Das Maximum einer Exponentialfunktion aus dem Exponenten lesen",
    task:"Die Höhe einer Kurve ist f(x) = e hoch (−(x − 1)²). Bei welcher reellen Zahl x ist die Höhe am größten? Wie groß ist dieser Maximalwert?",
    fields:[number("where","Stelle des Maximums",1,{wrong:"Der Exponent ist das Negative eines Quadrats. Wann wird dieses Quadrat am kleinsten?"}),
      number("value","Maximalwert",1,{wrong:"Der höchste mögliche Exponent ist null. Bestimme den Wert der Potenz zu diesem Exponenten."})],
    hint:"Die Funktion t ↦ eᵗ steigt streng. Es genügt deshalb, den größten möglichen Wert von t = −(x − 1)² zu suchen.",
    solution:"Das Quadrat ist immer mindestens null. Genau für x = 1 ist es null. Folglich ist der höchste Exponent 0 und die maximale Höhe e⁰ = 1. Gleiche Abstände von 1 ergeben dieselbe Höhe.",
    transfer:"In 12K bestimmt ein negativer quadratischer Exponent die Glockenform. Für eine Dichte muss außerdem die gesamte Fläche 1 betragen. Eine Gipfelhöhe von 1 garantiert das nicht.",
    picture:plotStudy({paper:"night",x:[-2,4],y:[0,1.2],dx:1,dy:.25,yTitle:"f(x)",graphs:[x=>Math.exp(-((x-1)**2))],foot:123,
      start:["f(x) =",pow("e",["−",pow(parens("x − 1"),2)])],finish:["f(1) =",pow("e",0),"= 1"],
      alt:"Der Graph ist eine einzelne symmetrische Kuppe über der x-Achse.",
      explain:"Zwei Punkte in gleichem Abstand vom Gipfel laufen auf gleicher Höhe zur Stelle eins, an der die Höhe eins erreicht wird.",
      draw({ctx,p,model,progress},g){
        if(!model.show)return;
        const d=1.56*(1-progress),y=Math.exp(-d*d);
        line(ctx,[g.point(1-d,y),g.point(1+d,y)],p.mark,3,[7,6]);
        for(const x of [1-d,1+d])dot(ctx,...g.point(x,y),8,p.mark,p.paper,2.1);
      }})
  },
  "12K/11I":{
    source:"m11i01",goal:"Zwischen einem Einzelwert und einem Intervall unterscheiden",
    task:"Eine faire Münze wird viermal unabhängig geworfen. X zählt, wie oft Kopf erscheint. Wie groß ist P(1,6 ≤ X ≤ 2,4)? Welche ganzzahligen Trefferzahlen zählen mit?",
    fields:[number("p","Wahrscheinlichkeit","3/8",{wrong:"Von 16 gleich wahrscheinlichen Folgen enthalten sechs genau zweimal Kopf."}),
      multi("included","Trefferzahlen im Intervall",{one:"1",two:"2",three:"3"},["two"],
        {wrong:"Eine Trefferzahl ist ganzzahlig. Vergleiche jede der drei Zahlen mit beiden Grenzen, ohne diese zu runden."})],
    hint:"Zähle die Möglichkeiten, zwei Kopfpositionen unter vier Würfen auszuwählen. Vergleiche mit der Zahl aller Wurffolgen.",
    solution:"Nur 2 liegt zwischen 1,6 und 2,4. Es gibt sechs passende Folgen mit je Wahrscheinlichkeit 1/16. Also ist die Intervallwahrscheinlichkeit gleich P(X = 2) = 6/16 = 3/8.",
    transfer:"In 12K kann eine stetige Messgröße jeden Zwischenwert annehmen. Bei einer Verteilung mit Dichte hat ein einzelner Punkt Fläche null. Der Münzbalken dagegen gehört ungeteilt zur Zahl 2.",
    picture:(()=>{
      const bars=massView(binomialLaw(4,.5),{max:.41});
      return unfold({body:403,foot:121,paper:"linen",develop:2.48,start:"1,6 ≤ X ≤ 2,4",finish:["P(X = 2) =",frac(6,16),"=",frac(3,8)],
        alt:"Fünf Balken stehen für die Trefferzahlen von null bis vier. Jeder Balken gehört genau einer ganzen Zahl.",
        explain:"Der ganze Balken bei zwei und das zugehörige Stück des Wahrscheinlichkeitsstreifens leuchten auf.",
        draw({ctx,p,progress}){
          const selected=progress>.18;
          bars.paint(ctx,p,{total:false,pick:k=>!selected||k===2,accent:selected?p.mark:p.other,strip:progress});
        }});
    })()
  },
  "12L/12F":{
    source:"m12f06",goal:"Den Mittelwert einer Zuflussrate aus der Gesamtmenge bestimmen",
    task:"Drei Minuten lang fließen nach dem Modell r(t) = 4t − t² Liter pro Minute in einen Speicher, t in Minuten. Wie viele Liter fließen insgesamt zu? Welche konstante Rate würde im selben Zeitraum dieselbe Menge liefern?",
    fields:[number("inflow","Zugeflossene Menge in L",9,{wrong:"Eine Stammfunktion hat die Form 2t² − t³/3. Werte sie an beiden Enden aus."}),
      number("average","Konstante Rate in L/min",3,{wrong:"Die konstante Rate mal drei Minuten muss die Gesamtmenge ergeben."})],
    hint:"Ermittle die Fläche unter der Rate von 0 bis 3. Suche dann ein gleich großes Rechteck mit derselben Breite.",
    solution:"Für R(t) = 2t² − t³/3 gilt R′(t) = r(t). R(3) − R(0) = 18 − 9 = 9 ergibt die Literzahl. 9 L geteilt durch 3 min gibt 3 L/min. Der Mittelwert der beiden Randhöhen allein wäre hier falsch.",
    transfer:"In 12L verwendest du das Rechteck für die Bilanz eines Messintervalls. Für die Frage, ob ein Speicher schon zwischendurch überläuft, brauchst du zusätzlich den zeitlichen Verlauf.",
    picture:plotStudy({paper:"tide",x:[0,3],y:[0,5],xTitle:"min",yTitle:"L/min",graphs:[t=>4*t-t*t],body:358,foot:142,formula:integralLine,develop:4.7,
      start:[integral(0,3,parens(["4t − ",pow("t",2)]),"t")],finish:[evaluateAt(0,3,["2",pow("t",2),"−",frac(pow("t",3),3)]),"= 9"],
      alt:"Die Zuflussrate steigt von null bis vier und sinkt dann bis drei.",
      explain:"Die markierte Fläche unter der Rate ist genauso groß wie das gestrichelte Rechteck mit Breite drei und Höhe drei.",
      draw({ctx,p,m,model},g){
        if(!model.show)return;
        signedRegion(ctx,p,g,t=>4*t-t*t,0,3*m.range(.06,2.4));
        group(ctx,{opacity:m.range(2.58,4.35)},()=>{
          line(ctx,[[0,0],[0,3],[3,3],[3,0],[0,0]].map(q=>g.point(...q)),p.mark,4,[10,7]);
        });
      }})
  },
  "12L/11L":{
    source:"m11l03",goal:"Die höchste Füllung mit dem Endbestand vergleichen",
    task:"Eine Rechnung ohne Kapazitätsgrenze ergibt V(t) = 5 + 4t − t² Liter für 0 ≤ t ≤ 4, t in Minuten. Welchen höchsten Füllstand verlangt sie? Würde ein 8-Liter-Gefäß ohne Überlauf ausreichen?",
    fields:[number("peak","Höchster Modellwert in L",9,{wrong:"Vergleiche den Wert an der Nullstelle von V′ mit beiden Randwerten."}),
      choice("tank","Eignung des Gefäßes",{yes:"Ja, Anfang und Ende liegen unter 8 L.",no:"Nein, der Modellwert überschreitet die Kapazität zwischendurch.",equal:"Ja, denn bei verschwindender Rate ist auch der Bestand null."},"no",
        {wrong:"Die Kapazität muss zu jeder Zeit genügen. Welche Bedeutung hat die Rate null für den Bestand?"})],
    hint:"Vor t = 2 ist V′(t) = 4 − 2t positiv, danach negativ. Was passiert in der Mitte?",
    solution:"Die unbeschränkte Rechnung steigt bis V(2) = 9 L und fällt bis V(4) = 5 L. Acht Liter reichen also nicht. Sobald tatsächlich Wasser verloren geht, beschreibt die ursprüngliche Formel den Inhalt des kleinen Gefäßes nicht mehr.",
    transfer:"In 12L verbindest du den Anfangsbestand mit einer Bilanz bis zu jedem beliebigen Zeitpunkt. Der Zeitpunkt der höchsten Belastung kann mitten im Messfenster liegen.",
    picture:(()=>{
      const panels=stockPanels(quadraticStock("5+4*x-x^2",0,4),{stockRange:[0,10],rateRange:[-4,4],view:[92,42,584,311]});
      return unfold({body:406,paper:"meadow",develop:5.7,start:"V(t) = 5 + 4t − t²",finish:"V(2) = 9 L > 8 L",
        alt:"Der theoretische Bestand beginnt bei fünf Litern. Eine gestrichelte Grenze liegt bei acht Litern.",
        explain:"Der berechnete Bestand überschreitet die Grenze, erreicht bei zwei Minuten neun Liter und fällt bis zum Endzeitpunkt wieder auf fünf.",
        draw({ctx,p,m,model}){
          const t=model.show?2*m.range(.13,2.32)+2*m.range(3.57,5.55):0;
          panels.paint(ctx,p,t,{rateShow:Number(model.show),tangent:Number(model.show),full:false,showValue:false,unit:"L",marks:t>=2?[2]:[]});
          const g=panels.upper;
          line(ctx,[g.point(0,8),g.point(4,8)],p.mark,3,[8,6]);
          label(ctx,"8",g.x(0)-11,g.y(8),{align:"right",size:19,color:p.mark});
        }});
    })()
  },
  "12L/12J":{
    source:"m12j04",goal:"Eine gemeinsame Messabweichung beim Mitteln richtig behandeln",
    task:"Ein Sensor liefert für dieselbe konstante Rate 2,3 sowie 2,5 und 2,4 L/min. Neben zufälligen Schwankungen steckt in jedem Wert derselbe bekannte Zusatz von 0,2 L/min. Schätze die Rate mit dem korrigierten Mittelwert. Wie viele Liter zu viel würde der unbereinigte Mittelwert für zehn Minuten vorhersagen?",
    fields:[number("correct","Korrigierter Mittelwert in L/min","2.2",{wrong:"Bilde zuerst den Mittelwert der drei Anzeigen. Der gemeinsame Zusatz bleibt darin vollständig enthalten."}),
      number("extra","Unterschied der beiden Vorhersagen in L",2,{wrong:"Multipliziere die Differenz der Raten mit zehn Minuten."})],
    hint:"Dreimal 0,2 addiert und dann durch drei geteilt ergibt wieder 0,2. Zufällige Abweichungen können sich anders verhalten.",
    solution:"Das Mittel der Anzeigen beträgt 2,4 L/min. Nach Abzug von 0,2 bleiben 2,2 L/min. Die Vorhersagen für zehn Minuten sind 24 und 22 Liter. Ihre Differenz ist sicher 2 Liter. Wie nah 22 Liter am wahren Wert liegen, bleibt offen.",
    transfer:"In 12L prüfst du Messwerte vor der Bilanz. Eine gleichbleibende Verschiebung der Rate erzeugt einen mit der Dauer wachsenden Mengenfehler. Wiederholen ersetzt keine Kalibrierung.",
    picture:unfold({body:307,paper:"night",develop:3.64,start:"Zusatz   +0,2 L/min",finish:"2,4 − 0,2 = 2,2    in L/min",
      alt:"Die drei Anzeigen liegen zwischen 2,3 und 2,5 Litern pro Minute.",
      explain:"Alle drei Werte rücken um denselben Abstand nach links. Auch ihr Mittel verschiebt sich von 2,4 auf 2,2.",
      draw({ctx,p,m,model}){
        const s=scale(1.9,2.7,{left:67,right:696}),raw=[2.3,2.4,2.5];
        const move=model.show?m.range(.44,3.3):0;
        baseline(ctx,p,s,238,{step:.1,size:25,grid:217});
        const draw=(y,values,ink,caption)=>{
          swarm(ctx,p,s,values,y,{r:11,ink});
          line(ctx,[[s.x(values[1]),y-27],[s.x(values[1]),y+27]],p.ink,3.5);
          label(ctx,caption,66,y,{align:"left",size:25,color:ink,weight:600,halo:p.paper});
        };
        draw(58,raw,p.other,"Anzeige");
        if(!move)return;
        const adjusted=raw.map(x=>x-.2*move);
        for(const [i,x] of raw.entries())line(ctx,[[s.x(x),72],[s.x(adjusted[i]),161]],p.ink,2,[6,6]);
        draw(175,adjusted,p.mark,move===1?"korrigiert":"Abzug");
      }})
  }
};
