import { sequence } from "../../shared/math/stage/sequence.js";
import { reciprocal } from "../../shared/math/models/reciprocal.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow,straight } from "../../shared/math/view/system.js";
import { hyperbola } from "../../shared/math/view/reciprocal.js";
import { frac,notation,pow,parens,tint } from "../../shared/math/view/notation.js";
import { equivalences } from "../../shared/math/view/equivalences.js";
import { label,dot,line,group } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const g=plane([-3,6],[-6,6],[59,52,409,301]),f=reciprocal(6,2);
const d="x − 2",r="x − 1";
const eq=[frac(6,d),"=",r];
function pole({ctx,p,m,index}){
  coordinateWindow(ctx,p,g,{dy:2});
  const a=m.range(0,6);
  hyperbola(ctx,p,g,f,{left:a,right:a,startNear:false});
  line(ctx,[g.point(2,-6),g.point(2,6)],p.mark,3,[9,8]);
  const x=[5,3,1,2.1,1.9,2][index],y=f.at(x);
  if(y!==undefined&&Math.abs(y)<=6)dot(ctx,...g.point(x,y),9,p.glow,p.ink,3);
  dot(ctx,...g.point(x,0),7,p.paper,p.mark,3);
  notation(ctx,p,[frac(6,tint(d,p.mark))],624,69,{size:41,width:235});
  label(ctx,"x = "+decimal(x,1),624,170,{color:p.ink,size:32});
  const v=decimal(x-2,1);
  notation(ctx,p,frac(6,tint(v,p.mark)),624,251,{size:37});
  label(ctx,y===undefined?"undefiniert":"= "+Math.round(y),624,342,{color:p.ink,size:31});
}
function meet({ctx,p,m}){
  coordinateWindow(ctx,p,g,{dy:2});
  hyperbola(ctx,p,g,f);
  line(ctx,[g.point(2,-6),g.point(2,6)],p.ink,2,[7,9]);
  straight(ctx,g,[1,-1,1],p.mark,{progress:m.range(1,6),dash:[10,5]});
  notation(ctx,p,[tint(frac(6,d),p.other),"=",tint(r,p.mark)],629,82,{size:34,width:230});
  for(const [i,x] of [-1,4].entries())group(ctx,{opacity:m.stagger(i,8,7,2)},()=>{
    const y=f.at(x),q=g.point(x,y);
    line(ctx,[g.point(x,0),q,g.point(0,y)],p.ink,2,[5,6]);
    dot(ctx,...q,9,p.glow,p.ink,3);
    label(ctx,"("+decimal(x)+" | "+decimal(y)+")",629,212+i*79,{size:35,color:p.ink});
  });
}
function solve({ctx,p,m}){
  const u=tint(parens(d),p.other);
  equivalences(ctx,p,m,eq,[
    [0,"⇔","Beide Seiten mal (x − 2)",[frac(6,d),"·",u,"=",parens(r),"·",u]],
    [10,"⇔","Gemeinsamen Faktor kürzen",[6,"=",parens(r),parens(d)]],
    [20,"⇔","Ausmultiplizieren",[6,"=",pow("x",2),"− 3x + 2"]],
    [29,"⇔","Auf beiden Seiten 6 abziehen",[0,"=",pow("x",2),"− 3x − 4"]],
    [38,"⇔","Als Produkt schreiben",[0,"=",parens("x + 1"),parens("x − 4")]],
    [48,"⇔","Ein Faktor muss null sein","x = −1   oder   x = 4"]
  ],{domain:"Für alle Schritte gilt x ≠ 2"});
}
function check({ctx,p,m}){
  for(const [i,x] of [-1,4].entries()){
    group(ctx,{opacity:m.stagger(i,8,0,1.8)},()=>{
      const u=198+i*364;
      label(ctx,"x = "+decimal(x),u,55,{size:35,color:p.ink});
      notation(ctx,p,[frac(6,decimal(x)+" − 2"),"=",decimal(x)+" − 1"],u,171,{size:36,width:310});
      notation(ctx,p,decimal(f.at(x))+" = "+decimal(x-1),u,300,{size:44,ink:p.other});
    });
  }
  line(ctx,[[380,35],[380,356]],p.grid,2);
}
function hole({ctx,p,m,index}){
  const grid=plane([-2,5],[-1,7],[61,54,339,290]);
  coordinateWindow(ctx,p,grid);
  straight(ctx,grid,[1,-1,-2],p.other);
  const a=grid.point(2,4);
  straight(ctx,grid,[0,1,4],p.mark,{progress:m.range(1,6),dash:[11,7]});
  dot(ctx,...a,11,p.paper,p.other,4);
  label(ctx,"x ≠ 2",596,47,{size:29,color:p.mark});
  const numerator=index?[parens(d),parens("x + 2")]:[pow("x",2),"− 4"];
  notation(ctx,p,[frac(numerator,d),"=",4],594,136,{size:38,width:285,height:101});
  if(index>=2)notation(ctx,p,"x + 2 = 4",594,245,{size:39});
  if(index>=3)label(ctx,index===3?"x = 2 ?":"L = ∅",594,334,{color:p.mark,size:40});
}
sequence([
 {paint:pole,paper:"tide",lines:[
  [0,"Das Teilen beginnt mit einer Frage. Welche Zahlen dürfen wir überhaupt für x einsetzen? Bei 5 ist der Nenner 3.","6 : 3 = 2"],
  [8,"Bei 3 ist der Nenner nur noch 1. Der Funktionswert steigt auf 6."],
  [16,"Links von 2 wechselt das Vorzeichen. Bei 1 ist der Nenner −1.","6 : (−1) = −6"],
  [25,"Rücken wir von rechts näher an die 2, wachsen die Werte über den Bildrand hinaus. Schon bei 2,1 erhalten wir 60."],
  [34,"Auf der anderen Seite geht es nach unten. Je kleiner der Betrag des Nenners, desto größer der Betrag des Quotienten.","6 : (−0,1) = −60"],
  [43,"Genau bei 2 müsste 0 mal eine Zahl den Wert 6 ergeben. Unmöglich. Hier liegt ein Pol. Die gestrichelte Gerade gehört nicht zum Graphen.","D = ℝ ∖ {2}"]]},
 {paint:meet,paper:"meadow",lines:[
  [54,"Jetzt suchen wir Stellen, an denen der Bruch denselben Wert hat wie x − 1. Zeichnen wir die Gerade hinzu.","6/(x − 2) = x − 1"],
  [62,"Links treffen sich die beiden Graphen bei etwa −1. Der gemeinsame y-Wert ist ungefähr −2."],
  [70,"Rechts scheint x = 4 zu passen. Ob das exakt stimmt und ob wir alle Lösungen haben, zeigt erst die Rechnung."]]},
 {paint:solve,paper:"linen",lines:[
  [79,"Wir multiplizieren beide Seiten mit x − 2. Auf unserer Definitionsmenge können wir immer wieder durch diesen Faktor teilen.","⇔   gilt in beiden Richtungen"],
  [89,"Links kürzen wir. Auch für ein negatives x − 2 bleibt die Gleichheit erhalten. Der Ausschluss bleibt sichtbar."],
  [99,"Rechts bilden wir alle vier Produkte. Die beiden gemischten Terme ergeben zusammen −3x.","−2x − x = −3x"],
  [108,"Ziehe auf beiden Seiten 6 ab, um eine Nullseite zu bekommen. Aus der 2 wird −4."],
  [117,"Welche Zahlen haben Produkt −4 und Summe −3? Es sind 1 und −4. Damit finden wir die beiden Faktoren."],
  [127,"Ein Produkt ist genau dann null, wenn mindestens ein Faktor null ist. Beides sind erlaubte Stellen. Weitere gibt es nicht."]]},
 {paint:check,paper:"clay",lines:[
  [138,"Zurück zum ursprünglichen Bruch. Für −1 steht unten −3. Die linke Seite wird −2, die rechte ebenfalls."],
  [146,"Bei 4 teilen wir durch 2 und erhalten 3. Auch der zweite Schnittpunkt stimmt exakt.","L = {−1; 4}"]]},
 {paint:hole,paper:"tide",lines:[
  [155,"Kann der Ausschluss nach dem Kürzen wegfallen? Stell dir vor, der Zähler wäre jetzt x² − 4 und rechts stünde 4.","(x² − 4)/(x − 2) = 4"],
  [165,"Die Differenz der Quadrate zerfällt in zwei Faktoren. Einer entspricht dem Nenner.","x² − 4 = (x − 2)(x + 2)"],
  [174,"Auf der erlaubten Menge dürfen wir kürzen. Im Graphen sehen wir eine Gerade mit einem Loch. Keine unbeschränkt wachsenden Werte mehr."],
  [184,"Die vereinfachte Gleichung führt ausgerechnet auf 2. Dort wäre der ursprüngliche Quotient 0 durch 0. Auch das ist undefiniert."],
  [194,"Die waagerechte Linie trifft genau die Lücke. Es gibt keine Lösung. Die Definitionsmenge gehört bis zur letzten Zeile zur Rechnung.","L = ∅"]]}
],{cover:74});
