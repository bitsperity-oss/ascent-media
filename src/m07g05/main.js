import { sequence } from "../../shared/math/stage/sequence.js";
import { baseline } from "../../shared/math/view/walk.js";
import { span } from "../../shared/math/view/interval.js";
import { label,dot,line,box,arrow,group } from "../../shared/math/view/draw.js";
import { interval,imageRange } from "../../shared/math/models/interval.js";
import { mix } from "../../shared/math/core/numbers.js";
import { proofLines } from "../../shared/math/view/reason.js";

function mark(ctx,p,x,y,i,color){
  if(i)box(ctx,x-11,y-11,22,22,color,3,p.paper);
  else dot(ctx,x,y,12,color,p.paper,2);
}
function mirror({ctx,p,m,index}){
  const at=baseline(ctx,p,{from:-5,to:5,y:208});
  const u=m.range(11,21);
  const scale=m.range(25,29);
  const stretch=u===1?mix(1,2,scale):1;
  const factor=u===1?stretch:1;
  line(ctx,[[at(0),64],[at(0),358]],p.ink,1.8,[7,7]);
  for(const [i,n] of [1,2].entries()){
    const color=i?p.mark:p.other;
    const pos=s=>[at(n*Math.cos(Math.PI*s)),208-n*62*Math.sin(Math.PI*s)];
    const [x,y]=u===1?[at(-n*factor),208]:pos(u);
    group(ctx,{opacity:m.range(4,9)*(1-m.range(24,28))},()=>{
      line(ctx,Array.from({length:61},(_,j)=>pos(j/60)),color,2.4,[4,6]);
      mark(ctx,p,at(n),208,i,p.soft);
    });
    mark(ctx,p,x,y,i,color);
  }
  const done=scale===1;
  const text=u===0?"1 < 2":u<1?"· (−1)":scale===0?"−1 > −2":done?"−2 > −4":"· 2";
  label(ctx,text,380,37,{size:41,color:p.ink,face:"Fraunces"});
  if(index===0||u===1){
    const c=u===1?"rechts":"links";
    label(ctx,"Der Kreis liegt "+c+" vom Quadrat.",380,360,{size:31,color:p.ink});
  }
}
function rays({ctx,p,m,index}){
  const strict=index===3;
  const a=interval(null,2,{right:!strict}),b=imageRange(a,-1);
  const at=baseline(ctx,p,{from:-4,to:4,y:104});
  const lower=baseline(ctx,p,{from:-4,to:4,y:297});
  line(ctx,[[at(0),56],[at(0),360]],p.grid,2,[7,5]);
  span(ctx,p,a,{at,y:104,min:-4,max:4,color:p.other});
  label(ctx,strict?"x < 2":"x ≤ 2",380,43,{size:36,color:p.other});
  for(const [j,n] of [-3,-1,0,1,2].entries()){
    if(strict&&n===2)continue;
    const q=m.stagger(4-j,1,7,5);
    group(ctx,{opacity:1-m.range(16,19)},()=>{
      if(q>0)line(ctx,[[at(n),104],[lower(mix(n,-n,q)),mix(104,297,q)]],p.ink,2,[6,9]);
      dot(ctx,lower(mix(n,-n,q)),mix(104,297,q),7,p.glow,p.ink);
    });
  }
  group(ctx,{opacity:m.range(14,17)},()=>{
    span(ctx,p,b,{at:lower,y:297,min:-4,max:4});
    label(ctx,strict?"−x > −2":"−x ≥ −2",380,371,{size:35,color:p.mark});
  });
}
function solve({ctx,p,index,m}){
  const line1=baseline(ctx,p,{from:-6,to:6,y:271,size:23});
  const label1=["−2x ≤ 6","−x ≤ 3","x ≥ −3","−2 · (−3) = 6","−2 · (−4) = 8 > 6"][index];
  label(ctx,label1,380,72,{size:47,color:p.ink,face:"Fraunces"});
  if(index<2)label(ctx,index===0?"Beide Seiten durch 2":"Beide Seiten mal (−1)",380,168,{color:p.other,size:31});
  if(index>=2){
    span(ctx,p,interval(-3,null),{at:line1,y:271,min:-6,max:6,color:p.other});
    if(index>=3){
      const x=line1(index===3?-3:-4);
      arrow(ctx,[x,166],[x,252],p.mark,4,13);
    }
    label(ctx,"−3 gehört dazu",380,361,{size:28,color:p.other});
  }
}
sequence([
 {paper:"tide",paint:mirror,lines:[
   [0,"Der blaue Kreis steht bei eins. Das kupferne Quadrat steht bei zwei. Links heißt kleiner."],
   [7,"Multiplizieren mit minus eins schickt jeden Punkt auf die andere Seite der Null. Der Abstand zur Null bleibt gleich."],
   [15,"Beobachte die beiden Wege. Der weiter entfernte Punkt landet weiter links."],
   [22,"Der Kreis liegt jetzt rechts vom Quadrat. Minus eins ist größer als minus zwei.","1 < 2   ⇒   −1 > −2"],
   [29,"Verdoppeln streckt anschließend beide Abstände. Die Reihenfolge ändert sich dabei kein zweites Mal.","−2 > −4"]
 ]},
 {paper:"dusk",paint:({ctx,p,m})=>proofLines(ctx,p,m,[
   [0,"a < b","Annahme"],
   [7,"a − a − b < b − a − b","beide um −a − b verschieben"],
   [14,"−b < −a","zusammenfassen"],
   [21,"−a > −b","von rechts lesen"],
   [29,"(−k)a > (−k)b","für k > 0"]
 ],{size:31}),lines:[
   [38,"Ein Bild mit zwei Zahlen genügt für eine Vermutung. Warum gilt das für jedes Paar a kleiner b?"],
   [45,"Verschieben wir beide Zahlen um denselben Wert, bleibt die Reihenfolge. Wir ziehen auf jeder Seite erst a und dann b ab."],
   [52,"Links heben sich a und minus a auf. Rechts heben sich b und minus b auf. Übrig bleibt minus b kleiner als minus a."],
   [59,"Lies dieselbe Aussage von der anderen Seite. Minus a ist größer als minus b.","a < b   ⇒   −a > −b"],
   [67,"Jeder negative Faktor besteht aus minus eins und einem positiven Faktor k. Der positive Faktor erhält die neue Reihenfolge."]
 ]},
 {paper:"meadow",paint:rays,lines:[
   [77,"Oben liegen alle Zahlen bis einschließlich zwei. Der volle Kreis zeigt, dass die Grenze selbst dazugehört."],
   [84,"Spiegle jedes dieser x an der Null. Zwei wird zu minus zwei. Aus kleineren Werten werden größere."],
   [94,"Die Bildpunkte liegen rechts von minus zwei oder genau darauf. Die Gleichheit bleibt möglich.","x ≤ 2   ⇔   −x ≥ −2"],
   [103,"Bei einem strengen Kleinerzeichen fehlt die Grenze. Der offene Ring wird mitgespiegelt. Offen bleibt offen.","x < 2   ⇔   −x > −2"]
 ]},
 {paper:"linen",paint:solve,lines:[
   [113,"Eine Anwendung. Für welche x ist minus zwei mal x höchstens sechs? Teile zunächst durch die positive Zwei.","−2x ≤ 6"],
   [124,"Wir haben minus x kleiner oder gleich drei. Multiplizieren mit minus eins vertauscht die Ordnung.","−x ≤ 3"],
   [133,"Gesucht sind alle x ab minus drei. Der Pfeil setzt sich nach rechts beliebig weit fort.","x ≥ −3"],
   [144,"Prüfe zuerst die Grenze. Minus zwei mal minus drei ist sechs. Gleichheit ist ausdrücklich erlaubt."],
   [155,"Einen Schritt links davon ergibt sich acht. Das ist zu groß. Die Richtung der Halbgeraden passt. Auch beim Teilen durch eine negative Zahl dreht sich das Zeichen um."]
 ]}
],{cover:22});
