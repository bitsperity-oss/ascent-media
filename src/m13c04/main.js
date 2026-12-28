import { sequence } from "../../shared/math/stage/sequence.js";
import { decimalTrack } from "../../shared/math/core/decimal-track.js";
import { linear } from "../../shared/math/core/motion.js";
import { growth } from "../../shared/math/models/evolution.js";
import { plane } from "../../shared/math/models/plane.js";
import { balancedTank } from "../../shared/math/scenes/balanced-tank.js";
import { directions,solutionPath } from "../../shared/math/view/directions.js";
import { chart } from "../../shared/math/view/chart.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { sub,pow } from "../../shared/math/view/notation.js";
import { label,dot,line,group } from "../../shared/math/view/draw.js";
import { decimal,curve } from "../../shared/math/view/plot.js";

const law=growth("limited",.1,80),tank=balancedTank(law,120);
const t=decimalTrack(2,[0,0],[11,0],[28,10,linear],[35,10]);
const steady=decimalTrack(2,[0,0],[12,12,linear]);
function barrel({ctx,p,m},start=20,clock=m.at(t)){
  tank(ctx,p,law.at(start,clock),m.reduced?0:m.t,{clock});
}
const g=plane([0,40],[0,120],[82,56,604,229]);
const times=[2,6,10,14,18,22,26,30,34,38],levels=[20,40,60,80,100];
function field({ctx,p,m},full=false){
  chart(ctx,p,g,{dx:10,dy:20,xTitle:"min",yTitle:"Bestand in Litern"});
  const show=[0,5,9,13,22];
  directions(ctx,p,g,{rate:law.rate,levels,times,length:39,opacity:(B,t,j)=>full?.46:m.range(show[j],show[j]+2.5)});
  if(full||m.t>=17){
    group(ctx,{opacity:full?1:m.range(17,19)},()=>line(ctx,[g.point(0,80),g.point(40,80)],p.ink,2.4,[10,6]));
  }
  if(full){
    for(const [a,ink,delay] of [[20,p.other,0],[110,p.mark,6],[80,p.ink,14]]){
      const k=m.range(delay,Math.min(delay+15,22),linear);
      if(k>0)solutionPath(ctx,p,g,law,a,{end:40*k,ink,width:a===80?3:5});
    }
  }
  label(ctx,"B′ = 0,1 · (80 − B)",369,364,{size:31,color:p.ink});
}
function gap({ctx,p,m},above=false){
  const first=above?110:20,B=s=>law.at(first,s),x=40*m.range(0,above?16:23,linear);
  chart(ctx,p,g,{dx:10,dy:20,xTitle:"min",yTitle:"Bestand in Litern"});
  line(ctx,[g.point(0,80),g.point(40,80)],p.ink,2.6,[9,8]);
  curve(ctx,g,B,p.other,{width:5});
  const data=g.point(x,B(x)),target=g.point(x,80);
  line(ctx,[target,data],p.mark,5);
  dot(ctx,...target,5.6,p.mark,p.paper,2);dot(ctx,...data,6.4,p.other,p.paper,2);
  label(ctx,"S − B ≈ "+decimal(80-B(x),2)+" l",245,362,{size:28,color:p.mark});
  label(ctx,"B ≈ "+decimal(B(x),2)+" l",530,362,{size:27,color:p.other});
}
const initial=sub("B",0),exp=pow("e","−kt");
sequence([
  {paint:barrel,paper:"night",lines:[
    [0,"Ein Fass fasst hundertzwanzig Liter. In jeder Minute fließen acht Liter hinein. Eine Pumpe regelt den Abfluss fortlaufend nach der Wassermenge B."],
    [9,"Die momentane Abflussrate in Litern pro Minute ist ein Zehntel der Literzahl. Bei zwanzig Litern gehen zwei Liter pro Minute hinaus. Netto kommen gerade sechs hinzu."],
    [19,"Mit steigendem Pegel fördert die Pumpe mehr. Der Zufluss bleibt gleich. Darum wird der Nettozuwachs je Minute kleiner."],
    [28,"Die goldene Marke liegt bei achtzig Litern. Zwischen der Marke und dem Rand ist noch Platz. Warum interessiert uns gerade diese Höhe?"]
  ]},
  {paint:({ctx,p,m})=>mathLines(ctx,p,m,[
    [0,["B′ = 8 − 0,1 B"],"Zufluss − Abfluss"],
    [8,["B′ = 0,1 · (80 − B)"],"ausklammern"],
    [16,["B′ = k · (S − B)"],"k > 0"],
    [24,["B = S   ⇒   B′ = 0"],"Gleichgewicht"]
  ]),paper:"linen",lines:[
    [37,"Formuliere die Bilanz als Differentialgleichung. B misst den Bestand in Litern, die Zeitableitung die Nettorate in l/min."],
    [45,"Klammere ein Zehntel aus. Die Zahl achtzig entsteht durch acht geteilt durch ein Zehntel. Multipliziere zur Probe wieder aus."],
    [53,"Wir nennen den Zielwert S und den positiven Faktor k. S wird in Bestandseinheiten gemessen, k in eins pro Zeiteinheit."],
    [61,"Bei B gleich S verschwindet die Differenz. Der Bestand hat jetzt die Änderungsrate null."]
  ]},
  {paint:f=>barrel(f,80,f.m.at(steady)),paper:"night",lines:[
    [69,"Beobachte das Fass am Ziel. Beide Ströme laufen weiter. Sie sind jetzt gleich groß. Der Wasserstand bleibt konstant."]
  ]},
  {paint:field,paper:"meadow",lines:[
    [81,"Das Richtungsfeld übersetzt die Gleichung in Tangenten. Bei zwanzig Litern steigt die Lösung mit sechs Litern pro Minute."],
    [89,"Auf dem Weg nach oben drehen die Pfeile zur Waagerechten. Alle Punkte derselben Höhe haben die gleiche Steigung."],
    [97,"Bei achtzig verlaufen die Pfeile genau waagerecht. Die konstante Funktion B(t) = 80 erfüllt die Gleichung."],
    [105,"Über der Marke pumpt die Anlage mehr ab, als zufließt. Bei hundert Litern ist die Rate minus zwei Liter pro Minute. Die Pfeile fallen."]
  ]},
  {paint:gap,paper:"tide",lines:[
    [114,"Verfolge jetzt den Abstand zur Marke. Der blaue Punkt sitzt auf dem Bestand, der zweite auf dem Ziel."],
    [123,"Wir messen mit Vorzeichen. Wenn der Bestand unter dem Ziel liegt, ist die Differenz S minus B positiv. Je kleiner sie wird, desto kleiner wird auch die Steigung."],
    [132,"Die schrumpfende Lücke erinnert an exponentiellen Zerfall. Können wir das aus der Gleichung ableiten?"]
  ]},
  {paint:({ctx,p,m})=>mathLines(ctx,p,m,[
    [0,["L(t) = S − B(t)"],"Lücke"],
    [8,["L′(t) = −B′(t)"],"S ist konstant"],
    [15,["L′(t) = −k · L(t)"]],
    [23,["L(t) = (S −",initial,") ·",exp]]
  ]),paper:"clay",lines:[
    [141,"Nennen wir die Lücke L. Sie ist eine Funktion der Zeit, weil sich der Bestand ändert."],
    [149,"Leite die Differenz ab. Die Ableitung des festen Ziels ist null. Das Minuszeichen vor dem Bestand bleibt."],
    [156,"Ersetze B′ durch k mal die Lücke. Jetzt ist die Änderungsrate der Lücke proportional zur Lücke selbst. Der Faktor ist negativ."],
    [164,"Das Gesetz kennen wir. Der Anfangsabstand S minus B null wird mit e hoch minus kt multipliziert. Ableiten liefert wieder minus k mal die Lücke."]
  ]},
  {paint:({ctx,p,m})=>mathLines(ctx,p,m,[
    [0,["B(t) = S − (S −",initial,") ·",exp]],
    [8,["B(0) = S − (S −",initial,") =",initial]],
    [16,["B′(t) = k (S −",initial,") ·",exp]],
    [23,["B′(t) = k (S − B(t))"]]
  ]),paper:"linen",lines:[
    [173,"Löse wieder nach B auf. Vom Ziel ziehst du nur die verbleibende Lücke ab."],
    [181,"Bei Zeit null ist der Exponentialfaktor eins. Der Startwert kommt exakt zurück."],
    [189,"Leite ab. Das äußere Minus und das Minus in der inneren Ableitung heben sich auf."],
    [196,"Im Ergebnis erkennst du k mal die momentane Lücke. Die Anfangsbedingung und die Differentialgleichung sind erfüllt."]
  ]},
  {paint:f=>gap(f,true),paper:"tide",lines:[
    [204,"Starten wir mit hundertzehn Litern. Jetzt ist die Anfangslücke minus dreißig Liter. Ein positiver Exponentialfaktor ändert das Vorzeichen nie."],
    [213,"Der Betrag der Lücke nimmt ab. Für jede endliche Zeit bleibt der Bestand über der Marke. Eine zu grobe Schrittfolge könnte diesen Sachverhalt verdecken."]
  ]},
  {paint:f=>field(f,true),paper:"meadow",lines:[
    [222,"Von unten steigt der Bestand zum Ziel, von oben sinkt er darauf zu. Wer am Ziel beginnt, bleibt dort."],
    [231,"Für k größer null geht der Faktor e hoch minus kt gegen null. So nähern sich alle drei Verläufe demselben Bestand."],
    [238,"Die Lösung zeigt, worauf es ankommt. Der Abstand zum Ziel bestimmt die Rate. Auch ein leeres Fass beginnt sich zu füllen."]
  ]}
],{cover:20});
