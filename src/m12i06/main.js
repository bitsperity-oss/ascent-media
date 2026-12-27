import { sequence } from "../../shared/math/stage/sequence.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { commonNormal } from "../../shared/math/models/common-normal.js";
import { float3 } from "../../shared/math/models/triple.js";
import { spaceFrame,move3 } from "../../shared/math/models/space-frame.js";
import { lineWindow } from "../../shared/math/models/line-window.js";
import { crossingDecks } from "../../shared/math/scenes/crossing-decks.js";
import { path3 } from "../../shared/math/view/line-window.js";
import { spot3,vector3 } from "../../shared/math/view/space.js";
import { rightCorner3 } from "../../shared/math/view/angle-space.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { notation,frac,root } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { line,group,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const bridge=crossingDecks(spaceLine([0,0,1],[1,0,0]),spaceLine([0,0,4],[1,1,0]));
const O=[0,0,0],u=[1,1,0],v=[0,1,1],B=[2,2,3],g=spaceLine(O,u),h=spaceLine(B,v);
const shortest=commonNormal(g,h),P=float3(shortest.P),Q=float3(shortest.Q);
const rows=items=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size:35});
function pond({ctx,p,m}){
  const k=m.range(4,14);
  bridge(ctx,p,m.reduced?0:m.t,{pitch:Math.PI/2-(Math.PI/2-.42)*k,unit:40+7*k,
    texture:1-m.range(15,22),show:m.range(10,18),marks:m.range(19,23)});
}
const view=yaw=>spaceFrame({target:[1.55,1.15,1.2],center:[364,208],yaw,pitch:.42,unit:71,
  box:[[-1,4],[-1,4],[-1,3.8]]});
function paths(ctx,p,c){
  for(const [i,l] of [g,h].entries())path3(ctx,c,lineWindow(l,c.box),i?p.other:p.mark,{dash:i?[11,5]:[],width:5.1});
}
function search({ctx,p,m}){
  const c=view(.36-.77*m.range(3,23)),both=m.range(19,23);
  const t=2*m.range(5,10)-both,s=-1.5*m.range(12,16)-.5*both;
  paths(ctx,p,c);
  const a=[t,t,0],b=[2,2+s,3+s];
  line(ctx,[a,b].map(c.project),p.ink,3.6);
  for(const [i,Y] of [a,b].entries())
    spot3(ctx,p,c,Y,{name:i?"Y":"X",offset:i?[21,-4]:[-19,-19],ink:p.ink});
  label(ctx,"Länge ≈ "+decimal(Math.hypot(2-t,2+s-t,3+s),2),144,50,{color:p.ink,size:26});
  if((t===2&&s===0)||both===1)rightCorner3(ctx,p,c,move3(a,u),a,b,{mark:.36});
  if(s===-1.5||both===1)rightCorner3(ctx,p,c,move3(b,v),b,a,{mark:.36});
}
function invariant({ctx,p,m}){
  const c=view(.09-.56*m.range(0,23)),k=m.range(4,17);
  paths(ctx,p,c);
  const A=move3(O,u,k),D=move3(B,v,-2*k);
  const R=move3(A,[1,-1,1]);
  vector3(ctx,p,c,A,D,{ink:p.ink,width:4.7});
  line(ctx,[A,R].map(c.project),p.mark,6);
  line(ctx,[R,D].map(c.project),p.other,3.1,[6,6]);
  if(k<.93)rightCorner3(ctx,p,c,A,R,D,{mark:Math.min(.25,(1-k)*1.3)});
  spot3(ctx,p,c,A,{name:"X",offset:[-21,-18]});
  spot3(ctx,p,c,D,{name:"Y",offset:[21,-4],ink:p.other});
  label(ctx,"Lotanteil fest",142,55,{size:25,color:p.mark});
}
function finish({ctx,p,m}){
  const c=view(-.17-.38*m.range(1,11));
  paths(ctx,p,c);
  line(ctx,[P,Q].map(c.project),p.ink,5);
  rightCorner3(ctx,p,c,move3(P,u),P,Q,{mark:.34});
  rightCorner3(ctx,p,c,move3(Q,v),Q,P,{mark:.34});
  spot3(ctx,p,c,P,{name:"P",ink:p.ink,offset:[-22,-11]});
  spot3(ctx,p,c,Q,{name:"Q",ink:p.ink,offset:[24,-9]});
  notation(ctx,p,["|PQ| =",root(3)],132,63,{size:32});
}
function calculation({ctx,p,m}){
  arrayMath(ctx,p,[col(u,{ink:p.mark}),"×",col(v,{ink:p.other}),"=",col([1,-1,1])],380,94,{height:147});
  group(ctx,{opacity:m.range(6,10)},()=>notation(ctx,p,"(2 | 2 | 3) · (1 | −1 | 1) = 2 − 2 + 3 = 3",380,226,{size:31}));
  group(ctx,{opacity:m.range(12,17)},()=>notation(ctx,p,["d =",frac(3,root(3)),"=",root(3)],380,326,{size:39,ink:p.mark}));
}
sequence([
  {paint:pond,paper:"night",lines:[
    [0,"Wo treffen sich die beiden Stege über dem Teich? Von oben gibt es scheinbar eine eindeutige Antwort."],
    [8,"Beim Kippen siehst du die Lücke. Die Stege liegen auf verschiedenen Höhen. Wir betrachten nur ihre Mittellinien und verlängern beide in Gedanken."],
    [16,"Diese Geraden schneiden sich nicht und sind nicht parallel. Sie heißen windschief. Die senkrechte Verbindung hier am Teich steht auf beiden Wegen im rechten Winkel."]
  ]},
  {paint:search,paper:"linen",lines:[
    [25,"Auch zwei schräg im Raum laufende Geraden können windschief sein. Wie kurz kann eine Strecke mit einem Ende auf jeder der beiden werden?"],
    [33,"Halte Y fest und schiebe X. Die Verbindung ist erst dann so kurz wie möglich für dieses Y, wenn sie auf der ersten Geraden senkrecht steht."],
    [41,"Einzeln klappt es auch für Y. Dabei geht der erste rechte Winkel verloren. Beim kürzesten Weg müssen beide zugleich da sein."]
  ]},
  {paint:rows([[0,"g(t) = A + t u"],[6,"h(s) = B + s v"],[14,"n = u × v ≠ 0","gemeinsame Lotrichtung"]]),paper:"tide",lines:[
    [50,"Schreibe die beiden Geraden mit unabhängigen Parametern t und s. Ihre Startpunkte heißen A und B, ihre Richtungen u und v."],
    [58,"Weil u und v nicht parallel sind, ist ihr Kreuzprodukt ungleich null."],
    [66,"Dieser Pfeil n steht auf beiden Richtungen senkrecht. Damit kennen wir die Richtung des gemeinsamen Lots. Seine Länge ist noch offen."]
  ]},
  {paint:rows([[0,"Y − X = B − A + s v − t u"],[8,"n · (Y − X) = n · (B − A) + 0 − 0"],
    [16,["d =",frac("|n · (B − A)|","|n|")]]]),paper:"meadow",lines:[
    [75,"Nimm beliebige X und Y von den beiden Geraden. Ziehe die Ortsvektoren voneinander ab. Der Abstandspfeil enthält beide Parameter."],
    [83,"Multipliziere skalar mit n. Beide Parameterterme verschwinden. Der Anteil in Lotrichtung ist für jede Wahl der Punkte derselbe."],
    [91,"Teile durch die Länge von n und nimm den Betrag. Diese feste Länge ist eine Untergrenze für alle Verbindungen. Wird sie erreicht?"]
  ]},
  {paint:invariant,paper:"linen",lines:[
    [100,"Jeder Verbindungsvektor hat den festen Lotanteil und einen Rest senkrecht dazu. Nach Pythagoras erhöht jeder Rest mit positiver Länge die Gesamtstrecke."],
    [108,"Der Rest liegt in der von u und v aufgespannten Richtungsebene. Er ist also eine Linearkombination aus u und v."],
    [116,"Durch die Wahl von t und s können wir beide Anteile des Rests genau ausgleichen. Dann bleibt das gemeinsame Lot. Die Unabhängigkeit macht diese Wahl eindeutig."]
  ]},
  {paint:rows([[0,"g(t) = (t | t | 0)"],[7,"h(s) = (2 | 2 + s | 3 + s)"],[15,"A = (0 | 0 | 0)    B = (2 | 2 | 3)"]]),paper:"tide",lines:[
    [125,"Jetzt rechnen wir die schrägen Wege durch. Auf g wächst x mit y, die Höhe bleibt null. Auf h bleibt x gleich zwei, y und z wachsen zusammen."],
    [133,"Für einen Schnitt müssten t gleich zwei und s gleich minus drei gelten. Dann wäre y zugleich zwei und minus eins. Die nicht parallelen Geraden sind windschief."],
    [141,"Als Verbindung reicht zunächst der Weg zwischen den Startpunkten. B minus A ist zwei, zwei, drei."]
  ]},
  {paint:calculation,paper:"clay",lines:[
    [150,"Das Kreuzprodukt der beiden Richtungen ergibt eins, minus eins, eins. Die Länge dieser Normalen ist Wurzel drei."],
    [158,"Das Skalarprodukt mit der Verbindung der Startpunkte ist zwei minus zwei plus drei, also drei."],
    [166,"Der Abstand ist drei durch Wurzel drei, also Wurzel drei. Wie bekommen wir die beiden Fußpunkte?"]
  ]},
  {paint:rows([[0,"Y − X = (2 − t | 2 + s − t | 3 + s)"],
    [7,"(Y − X) · u = 4 + s − 2t = 0"],[14,"(Y − X) · v = 5 + 2s − t = 0"],
    [21,"t = 1     s = −2"]]),paper:"meadow",lines:[
    [175,"Schreibe Y minus X mit beiden Parametern auf. Der gesuchte Pfeil muss zu u und zu v senkrecht sein."],
    [183,"Die ersten beiden Einträge summieren sich deshalb zu null. Für die andere Bedingung addierst du den zweiten und dritten Eintrag."],
    [191,"Die erste Gleichung liefert s gleich zwei t minus vier. Setze das ein. Es bleibt drei t minus drei gleich null."],
    [199,"Damit ist t gleich eins und s gleich minus zwei. Die Fußpunkte sind P(1 | 1 | 0) und Q(2 | 0 | 1)."]
  ]},
  {paint:finish,paper:"night",lines:[
    [207,"Q minus P ist tatsächlich eins, minus eins, eins. Seine Länge ist Wurzel drei. Beide Rechnungen führen zum selben Abstand."],
    [214,"Bei parallelen Geraden fällt der Kreuzproduktweg aus. Fälle dann von einem Punkt der einen Geraden das Lot auf die andere."]
  ]}
],{cover:12});
