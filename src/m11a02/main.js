import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { fractionGap } from "../../shared/math/view/fraction-gap.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow,sub,frac,parens } from "../../shared/math/view/notation.js";
import { filling } from "../../shared/math/models/iteration.js";
import { plane } from "../../shared/math/models/plane.js";
import { limitPlot } from "../../shared/math/view/limits.js";
import { band } from "../../shared/math/models/limits.js";

const {term}=filling(20,.25).law.start(4),B=n=>sub("B",n),L=n=>sub("L",n);
const gap=n=>[16,"·",pow("0,75",n)];
function glass({ctx,p,m}){
  const u=m.range(4,8)+m.range(10,14)+m.range(17,21),n=Math.floor(u);
  fractionGap(ctx,p,{capacity:20,previous:term(n).number(),progress:u-n,marked:false,markers:[0,20]});
  label(ctx,"Schritt "+n,528,54,{size:31,color:p.ink});
  notation(ctx,p,[B(n),"=",decimal(term(n).number()),"l"],528,139,{width:380,size:39,ink:p.other});
  notation(ctx,p,[L(n),"=",decimal(20-term(n).number()),"l"],528,224,{width:380,size:39,ink:p.mark});
  group(ctx,{opacity:m.range(23,26)},()=>notation(ctx,p,[L("n"),"=",gap("n")],528,326,{size:35,width:400}));
}
function law({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[B("n"),"=",20,"−",gap("n")],"Inhalt in l"],
    [9,[L("n"),">",0,"⇒",B("n"),"<",20],"obere Schranke"],
    [18,[B("n + 1"),"−",B("n"),"=",frac(1,4),L("n")],"Zuwachs > 0"],
    [27,[4,"≤",B("n"),"<",B("n + 1"),"<",20],"für alle n ≥ 0"]
  ]);
}
const windowOf=(x,y)=>plane(x,y,[75,54,625,246]);
function levels({ctx,p,m}){
  const gap=4-3*m.range(18,23);
  const a=20-4*m.range(29,34),n=a<20?null:gap===4?5:gap===1?10:null;
  limitPlot(ctx,p,windowOf([0,20],[0,25]),{value:term,axes:{dx:2,dy:5,yTitle:"Inhalt in l",xTitle:"n"},
    show:i=>m.stagger(i,.25,-.6,.65),band:m.t<7?null:band(a,gap),entry:m.t<13?null:n,
    title:m.t<7?"Ein Punkt je Füllschritt":"Abstand zu "+decimal(a,1)+" l  <  "+decimal(gap,1)+" l"});
}
function zoom({ctx,p,m}){
  const epsilon=1-.75*m.range(10,15);
  const entry=epsilon===1?10:epsilon===.25?15:null;
  limitPlot(ctx,p,windowOf([8,22],[18,21.5]),{value:term,band:band(20,epsilon),entry,
    axes:{dx:1,dy:.5,xTitle:"n",yTitle:"B in l"},focus:m.t<6?9:m.t<10?10:m.t<15?null:m.t<21?14:15,
    title:"Offenes Band von "+decimal(20-epsilon,2)+" bis "+decimal(20+epsilon,2)+" l"});
}
function counter({ctx,p,m}){
  const to=4+Math.round(16*m.range(5,14));
  limitPlot(ctx,p,windowOf([0,20],[16,23]),{value:n=>n%2?17:20,band:band(20,1),to,
    axes:{dx:2,dy:1,yTitle:"Inhalt in l",xTitle:"n"},focus:to,
    title:to===4?"Vierter Schritt · genau 20 l":"Bei jedem ungeraden n fehlen 3 l"});
}
function estimate({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[L("n"),"=",frac(16,pow(parens(frac(4,3)),"n"))]],
    [10,[pow(parens(["1 +",frac(1,3)]),"n"),"≥",1,"+",frac("n",3)]],
    [20,["0 <",L("n"),"≤",frac(16,["1 +",frac("n",3)]),"=",frac(48,"n + 3")]],
    [30,["n >",frac(48,"ε"),"⇒",L("n"),"< ε"]]
  ]);
}
function conclusion({ctx,p,m}){
  const n=15+Math.floor(10*m.range(1,13));
  fractionGap(ctx,p,{capacity:20,previous:term(n).number(),opacity:0});
  label(ctx,"Schritt "+n,516,60,{size:30,color:p.ink});
  notation(ctx,p,[L(n),"≈",decimal(20-term(n).number(),4),"l"],516,145,{width:413,size:37,ink:p.mark});
  group(ctx,{opacity:m.range(4,7)},()=>notation(ctx,p,[B("n"),"→","20"],516,254,{size:52}));
  label(ctx,"n → ∞",516,332,{color:p.other,size:30});
}
sequence([
 {paint:glass,paper:"tide",lines:[
  [0,"Das Becken aus Klasse 10 fasst zwanzig Liter. Vier sind schon darin. Fülle ein Viertel des freien Raums nach."],
  [9,"Acht, elf, dann 13,25 Liter. Die Zuwächse sind verschieden. Welche Größe ändert sich jedes Mal um denselben Faktor?"],
  [18,"Die Lücke L. Jedes Mal bleiben drei Viertel von ihr übrig. Anfangs betrug sie sechzehn Liter."],
  [26,"Nach n Schritten haben wir die Lücke n-mal mit 0,75 multipliziert. Wir rechnen ab jetzt in Litern."]
 ]},
 {paint:law,paper:"linen",lines:[
  [35,"Vom Fassungsvermögen ziehen wir die verbleibende Lücke ab. Der Index zählt die abgeschlossenen Füllschritte."],
  [44,"Eine positive Zahl bleibt beim Multiplizieren mit drei Vierteln positiv. Der Inhalt bleibt also in jedem endlichen Schritt unter zwanzig."],
  [53,"Der nächste Inhalt minus der vorige ist ein Viertel der Lücke. Weil diese positiv ist, wächst die Folge streng monoton."],
  [62,"Vier ist eine untere, zwanzig eine obere Schranke. Auch hundert wäre eine obere Schranke. Welche Zahl beschreibt die Annäherung?"]
 ]},
 {paint:levels,paper:"dusk",lines:[
  [71,"Trage nach jedem Schritt den Inhalt ein. Zwischen zwei Punkten liegt kein weiterer ganzzahliger Index."],
  [78,"Lege ein Band um zwanzig. Verlange weniger als vier Liter Abstand. Punkte im Inneren sind ausgefüllt. Der gestrichelte Rand zählt nicht mit."],
  [85,"Ab Schritt fünf liegen alle weiteren Werte darin. Warum? Die Lücke ist schon kleiner als vier und wird mit jedem Schritt kleiner."],
  [93,"Verringere die erlaubte Abweichung auf einen Liter. Der Anfang des sicheren Bereichs rückt nach rechts."],
  [101,"Verschiebe das Band stattdessen zur 16. Einige Punkte liegen nahe an 16. Die Folge verlässt das Band aber wieder."],
  [108,"So scheidet 16 als Grenzwert aus. Schon ein einziges Band ohne bleibende Nähe genügt dafür."]
 ]},
 {paint:zoom,paper:"tide",lines:[
  [117,"Zurück zu 20. Vergrößere die Skala. Nach neun Schritten fehlen noch rund 1,20 Liter."],
  [123,"Beim zehnten fehlen rund 0,90 Liter. Von da an ist die Abweichung kleiner als ein Liter."],
  [130,"Nun erlaube nur einen Viertelliter nach jeder Seite. Schau auf den unteren Rand bei 19,75."],
  [136,"Nach vierzehn Schritten fehlen rund 0,285 Liter. Der Punkt verfehlt das Band noch knapp."],
  [143,"Nach fünfzehn Schritten fehlen rund 0,214 Liter. Das genügt. Auch jeder spätere Startindex wäre sicher."]
 ]},
 {paint:counter,paper:"clay",lines:[
  [152,"Ein anderes Becken wird abwechselnd auf siebzehn und zwanzig Liter gebracht. Nach vier Schritten ist es genau voll."],
  [160,"Es trifft die Mitte sogar unendlich oft. Auf jeden dieser Treffer folgt aber ein Wert außerhalb des Ein-Liter-Bandes."],
  [169,"Für Konvergenz gegen zwanzig müsste ab irgendeinem Schritt jeder folgende Wert im Band liegen. Hier kann kein Schritt das leisten."]
 ]},
 {paint:estimate,paper:"linen",lines:[
  [179,"Warum gelingt es im ersten Becken mit jedem noch so engen Band? Schreibe die Lücke als Bruch. Im Nenner steht vier Drittel hoch n."],
  [189,"Multipliziere n Faktoren eins plus ein Drittel aus. Neben der Eins entstehen n einzelne Drittel. Alle weiteren Beiträge sind positiv."],
  [199,"Ersetze den Nenner durch diese untere Schranke. Das kann den Bruch nur vergrößern. Jetzt teilen wir 48 durch die Summe aus n und drei."],
  [209,"Sei ε ein beliebiger positiver Abstand. Schon n größer als 48 durch ε macht diese Schranke kleiner als ε. Das ist großzügig, aber sicher."],
  [218,"Ab jedem so gewählten Index gilt die Rechnung für alle weiteren. Genau so wird aus einzelnen Beobachtungen eine Grenzwertaussage."]
 ]},
 {paint:conclusion,paper:"night",lines:[
  [227,"Wir schreiben B mit Index n strebt gegen zwanzig, wenn n gegen unendlich geht. Ein letzter Füllschritt gehört nicht zum Modell."],
  [236,"Auch wenn die freie Stelle im Glas unsichtbar wird, bleibt die berechnete Lücke in jedem endlichen Schritt positiv."]
 ]}
],{cover:126});
