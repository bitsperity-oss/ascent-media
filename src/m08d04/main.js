import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,box } from "../../shared/math/view/draw.js";
import { proofLines } from "../../shared/math/view/reason.js";
import { layer } from "../../shared/math/view/surface.js";
import { coordinateWindow,pairPlot,lineKey } from "../../shared/math/view/system.js";
import { solvePair } from "../../shared/math/models/system.js";
import { plane } from "../../shared/math/models/plane.js";
import { wood } from "../../shared/math/material/wood.js";
import { ribbon,borrow } from "../../shared/math/material/ribbon.js";
const a=[-2,1,1],b=[1,1,7],sol=solvePair(a,b);
const first={ink:"#164c5b",tint:"#b9e2d5"},second={ink:"#812f1f",tint:"#ffd2aa"};
const board=layer(760,400,g=>wood(g,760,400,654),1.6);
function base(ctx){
  ctx.drawImage(board,0,0,760,400);
  for(const y of [125,268]){
    line(ctx,[[0,y],[760,y]],"#5b361956",3);
    line(ctx,[[0,y+3],[760,y+3]],"#fff2d36e",2);
  }
}
function copy({ctx,m}){
  base(ctx);
  ribbon(ctx,380,67,"",{w:566,h:99,...first});
  const item={w:198,h:68,size:42,...first,pinned:false};
  label(ctx,"y  =",270,66,{size:43,color:first.ink});
  ribbon(ctx,443,66,"2x + 1",item);
  group(ctx,{opacity:m.range(1,5)},()=>{
    ribbon(ctx,380,197,"",{w:566,h:103,...second});
    label(ctx,"x  +  (",224,196,{size:43,color:second.ink});
    label(ctx,")  =  7",550,196,{size:43,color:second.ink});
    // Without motion the copy lands in one step, and the y leaves in that same step.
    const leave=m.reduced?m.range(18,25):m.range(21.3,22.6);
    group(ctx,{opacity:1-leave},()=>label(ctx,"y",385,196,{size:43,color:first.ink}));
  });
  const t=m.range(18,25);
  borrow(ctx,[443,66],[385,196],"2x + 1",t,{...item,edge:116.5});
  group(ctx,{opacity:m.range(28,32)},()=>{
    ribbon(ctx,380,332,"x + (2x + 1) = 7",{w:477,h:88,ink:"#493113",size:40});
  });
}
function two({ctx,m}){
  base(ctx);
  ribbon(ctx,227,75,"y = 2x + 1",{w:293,h:91,...first});
  ribbon(ctx,533,75,"x + y = 7",{w:286,h:91,...second});
  const t=m.range(6,10),u=m.range(18,24);
  group(ctx,{opacity:t},()=>{
    ribbon(ctx,227,198,"y = 2x + 1",{w:293,h:91,...first});
    ribbon(ctx,533,198,"y = 7 − x",{w:286,h:91,...second});
  });
  group(ctx,{opacity:m.range(14,18)},()=>{
    box(ctx,107,286,546,100,"#fff2cd",9);
    label(ctx,"=",380,334,{color:"#342815",size:44});
  });
  borrow(ctx,[266,198],[246,336],"2x + 1",u,{...first,w:194,edge:243.5});
  borrow(ctx,[573,198],[513,336],"7 − x",u,{...second,w:194,edge:243.5});
}
function solveOne({ctx,p,m}){
  proofLines(ctx,p,m,[
    [-2,"x + (2x + 1) = 7","einsetzen"],
    [7,"3x + 1 = 7","zusammenfassen"],
    [14,"3x = 6","beidseits − 1"],
    [20,"x = 2","beidseits : 3"],
    [27,"y = 2 · 2 + 1 = 5","zurück zu y"]
  ],{top:48,size:38});
}
function solveTwo({ctx,p,m}){
  proofLines(ctx,p,m,[
    [-2,"2x + 1 = 7 − x","gleichsetzen"],
    [7,"3x + 1 = 7","beidseits + x"],
    [15,"3x = 6","beidseits − 1"],
    [21,"x = 2","beidseits : 3"],
    [27,"y = 7 − 2 = 5","zurück zu y"]
  ],{top:48,size:38});
}
function compare({ctx,p,m}){
  const grid=plane([-1,6],[-1,9],[60,49,330,298]);
  coordinateWindow(ctx,p,grid);
  lineKey(ctx,p,450,59,"y = 2x + 1","x + y = 7",{size:30,span:290});
  pairPlot(ctx,p,grid,a,b,{solution:sol,show:m.range(5,9),progress:m.range(1,5)});
  group(ctx,{opacity:m.range(5,9)},()=>label(ctx,"S (2 | 5)",593,201,{size:39,face:"Fraunces",color:p.ink}));
  group(ctx,{opacity:m.range(11,14)},()=>label(ctx,"5 = 2 · 2 + 1",593,273,{size:34,color:p.other}));
  group(ctx,{opacity:m.range(18,21)},()=>label(ctx,"2 + 5 = 7",593,334,{size:34,color:p.mark}));
}
sequence([
 {paper:"linen",paint:copy,lines:[
   [0,"Hier steht eine Regel für y. Ein zweites Band trägt eine Bedingung für die Summe von x und y."],
   [9,"Das y im zweiten Band ist dieselbe Zahl wie im ersten. Welche Zahl das ist, wissen wir noch nicht."],
   [18,"Wir wissen aber, wie man sie aus x bekommt. Deshalb darf eine Kopie des ganzen Ausdrucks an die Stelle von y wandern."],
   [27,"Die Klammer zeigt die Grenze des Ersatzes. Dort, wo y stand, steht nun zweimal x plus eins."],
   [36,"Die neue Zeile hat eine einzige Unbekannte. Die erste Regel heben wir auf. Wir brauchen sie gleich für den Rückweg."]
 ]},
 {paper:"tide",paint:solveOne,lines:[
   [45,"Das war das Einsetzungsverfahren. Weil vor der Klammer ein Plus steht, können wir sie hier ohne Vorzeichenwechsel auflösen."],
   [52,"Ein x und zwei weitere x ergeben drei x. Die eins gehört weiter dazu."],
   [59,"Ziehe eins von beiden Seiten ab. Dann entsprechen drei x genau sechs."],
   [65,"Teile auf beiden Seiten durch drei. Unser x ist zwei. Ist das schon das gesuchte Paar?"],
   [72,"Jetzt kommt die aufgehobene Regel. Setze zwei für x ein. Zweimal zwei plus eins ergibt fünf.","(x | y) = (2 | 5)"]
 ]},
 {paper:"linen",paint:two,lines:[
   [82,"Zurück zu den beiden Bändern. Im ersten ist y schon allein. Was wäre, wenn wir auch das zweite nach y auflösen?"],
   [89,"Auf dem zweiten Band ziehen wir x von beiden Seiten ab. Die Summe x plus y wird links zu y. Rechts bleibt sieben minus x."],
   [97,"Nun sind beide Ausdrücke im gesuchten Punkt gleich y. Also haben sie auch untereinander denselben Wert."],
   [106,"Wir setzen die zwei Terme gleich. Das ist das Gleichsetzungsverfahren. Die Gleichung enthält wieder nur x."],
   [115,"Auch der Rückweg stimmt. Für jedes x, das die untere Gleichung erfüllt, liefern beide Bänder dasselbe y."]
 ]},
 {paper:"clay",paint:solveTwo,lines:[
   [124,"Rechts steht minus x. Wie bekommt man alle x auf die linke Seite, ohne die Lösungsmenge zu ändern?"],
   [131,"Addiere x auf beiden Seiten. Die Zeile kommt uns bekannt vor. Hier treffen sich beide Rechenwege.","3x + 1 = 7"],
   [139,"Auf beiden Seiten eins abziehen liefert erneut drei x gleich sechs."],
   [145,"Beide Seiten durch drei teilen liefert x gleich zwei."],
   [151,"Für y nehmen wir diesmal die andere Regel. Sieben minus zwei ergibt wieder fünf."]
 ]},
 {paper:"meadow",paint:compare,lines:[
   [161,"Die beiden Ausgangsgleichungen beschreiben zwei Geraden. Man kann den zweiten Graphen mit y gleich sieben minus x zeichnen."],
   [168,"An ihrem Schnittpunkt haben beide dieselbe Höhe bei demselben x. Im Bild lesen wir das Paar zwei und fünf."],
   [174,"Probe auf dem ersten Band. Links steht fünf, rechts zweimal zwei plus eins. Das passt."],
   [181,"Probe auf dem zweiten Band. Zwei und fünf ergeben sieben. Auch diese Bedingung ist erfüllt."],
   [189,"Wenn eine Variable schon allein steht, kann das Einsetzen besonders kurz sein."],
   [196,"Wenn beide Zeilen dieselbe Variable bereits allein zeigen, liegt das Gleichsetzen nahe."],
   [203,"Beide Wege bewahren die gemeinsame Lösung. Die Probe bezieht sich auf die beiden ursprünglichen Bedingungen."]
 ]}
],{cover:32});
