import { sequence } from "../../shared/math/stage/sequence.js";
import { productForm } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { dot,line,label,group,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { track } from "../../shared/math/core/motion.js";
import { slat } from "../../shared/math/material/slat.js";
import { notation,pow,tint,parens,frac } from "../../shared/math/view/notation.js";

const g=plane([-5,4],[-8,6],[66,48,396,300]);
const f=productForm(1,-3,2);
function trace({ctx,p,m,index}){
  const pos=m.at(track([0,-3.9],[8,-3],[14,-3],[21,2],[26,2],[30,0],[39,0]));
  coordinateWindow(ctx,p,g,{dy:2});
  parabola(ctx,p,g,f,{right:-4.8+8.6*m.range(0,6),zeros:index>0});
  const q=g.point(pos,f.value(pos));
  line(ctx,[q,g.point(pos,0)],p.ink,2.4,[4,6]);
  dot(ctx,...q,9,p.glow,p.ink,2.5);
  label(ctx,"x ≈ "+decimal(pos,2),623,85,{color:p.ink,size:30});
  notation(ctx,p,[pow("x",2),"+","x","−",6],622,158,{size:35,width:246});
  label(ctx,"↓",622,218,{color:p.mark,size:41});
  label(ctx,"y ≈ "+decimal(f.value(pos),2),622,291,{color:p.mark,size:34});
}
function factors({ctx,p,m}){
  const x=m.at(track([0,0],[4,0],[8,-3],[16,-3],[20,2],[29,2],[34,1],[46,1]));
  const a=x+3,b=x-2;
  const relation=Number.isInteger(x)?"= ":"≈ ";
  const at=(u,n,form,seed,tint)=>{
    const to=193-24*n;
    line(ctx,[[u,29],[u,359]],p.grid,3);
    slat(ctx,u,to,form,{w:188,h:64,seed,tint,pin:true,size:34});
    label(ctx,relation+decimal(n,2),u,to+58,{color:p.ink,size:27});
  };
  line(ctx,[[28,193],[732,193]],p.ink,2.1,[7,9]);
  at(137,a,"x + 3",102,"#e1ffed");
  at(623,b,"x − 2",404,"#ffdfb4");
  label(ctx,"x "+relation+decimal(x,2),380,48,{color:p.ink,size:33});
  label(ctx,"Produkt",380,136,{color:p.ink,size:26});
  box(ctx,270,156,220,75,p.paper,15,p.other);
  label(ctx,relation+decimal(a*b,2),380,193,{color:a*b===0?p.mark:p.ink,size:39,face:"Fraunces"});
  label(ctx,"Nulllinie",380,290,{color:p.other,size:24});
}
function proof({ctx,p,m}){
  const entries=[
    [["A","·","B","=",0],0],
    [[tint("A = 0",p.mark),"oder",tint("A ≠ 0",p.other)],7],
    [[frac("A · B","A"),"=",frac(0,"A"),"⇒",tint("B = 0",p.other)],15],
    [[parens("x + 3"),parens("x − 2"),"=",0],26]];
  for(const [i,[tokens,at]] of entries.entries()){
    group(ctx,{opacity:m.range(at,at+1.6)},()=>notation(ctx,p,tokens,380,[48,129,231,347][i],{size:42,height:93}));
  }
}
function products({ctx,p,m,index}){
  const general=index>=3;
  const row=general?["x","−r"]:["x","+3"];
  const col=general?["x","−s"]:["x","−2"];
  const items=general?["x²","−sx","−rx","rs"]:["x²","−2x","+3x","−6"];
  for(let i=0;i<2;i++){
    label(ctx,row[i],156,126+i*91,{size:38,color:p.ink,face:"Fraunces"});
    label(ctx,col[i],330+i*199,45,{size:38,color:p.ink,face:"Fraunces"});
  }
  for(const [i,t] of items.entries()){
    const x=330+i%2*199,y=126+Math.floor(i/2)*91;
    const c=i===1||i===2?p.mark:i===3?p.other:p.ink;
    box(ctx,x-92,y-40,184,80,p.soft,10,c);
    group(ctx,{opacity:general?m.stagger(i,.7,25,.7):m.stagger(i,1.9,1,1.2)},()=>{
      label(ctx,t,x,y,{size:38,color:c,face:"Fraunces"});
    });
  }
  group(ctx,{opacity:general?m.range(29,31):m.range(9,11)},()=>{
    const mid=general?"− (r + s)x":"+ x";
    notation(ctx,p,[pow("x",2),tint(mid,p.mark),tint(general?"+ rs":"− 6",p.other)],380,333,{size:46});
  });
}
function vieta({ctx,p,index,beat}){
  const pair=index===2?["2","2"]:["−3","2"];
  for(let i=0;i<2;i++)slat(ctx,202+356*i,66,pair[i],{pin:true,w:170,tint:i?"#ffdfa1":"#ceefdb",seed:240+i});
  const repeated=index===2;
  for(let i=0;i<2;i++)group(ctx,{opacity:beat.stagger(i,1,.1,.9)},()=>{
    const text=repeated?["2 + 2 = 4","2 · 2 = 4"]:["−3 + 2 = −1","(−3) · 2 = −6"];
    notation(ctx,p,text[i],202+356*i,190,{size:34,width:310,ink:i?p.other:p.mark});
  });
  group(ctx,{opacity:beat.range(2,3.8)},()=>notation(ctx,p,[pow("x",2),tint(repeated?"− 4x":"+ x",p.mark),tint(repeated?"+ 4":"− 6",p.other)],380,308,{size:49}));
}
sequence([
 {paint:trace,paper:"tide",lines:[
  [0,"Wo verschwindet die Höhe? Ein Punkt fährt auf der Parabel zur x-Achse.","f(x) = x² + x − 6"],
  [8,"Links trifft der Punkt bei −3 auf die Achse. Die Probe stimmt.","9 − 3 − 6 = 0"],
  [15,"Von dort geht es durch ein Tal. Rechts steigt der Graph wieder an."],
  [22,"Die zweite Nullstelle liegt bei 2. Wie bekommen wir beide Stellen in eine einzige Rechnung?","4 + 2 − 6 = 0"],
  [30,"Bei x = 0 lesen wir −6 ab. Behalte diesen Wert im Blick.","f(0) = −6"]]},
 {paint:factors,paper:"linen",lines:[
  [39,"Zwei Tafeln tragen je einen Faktor. Ihre Höhe steht für seinen Wert. Wir multiplizieren die beiden Werte.","(x + 3)(x − 2)"],
  [47,"Bei x = −3 fällt die linke Tafel auf null. Die andere steht bei −5.","0 · (−5) = 0"],
  [59,"Bei x = 2 übernimmt die rechte Tafel diese Rolle. Eine einzige Null genügt.","5 · 0 = 0"],
  [73,"Dazwischen haben die Faktoren verschiedene Vorzeichen. Bei x = 1 liegt der Graph vier Einheiten unter der Achse.","4 · (−1) = −4"]]},
 {paint:proof,paper:"meadow",lines:[
  [85,"Warum entgeht uns auf diesem Weg keine Lösung? Nehmen wir zwei reelle Zahlen A und B mit Produkt null."],
  [92,"Entweder A ist null. Dann haben wir bereits einen Nullfaktor. Oder A ist von null verschieden."],
  [100,"Nur im zweiten Fall dürfen wir sicher durch A teilen. Dann muss B null sein.","A ≠ 0   ⇒   B = 0"],
  [111,"Teilen wir einfach durch x + 3, verlieren wir die Lösung −3. Die Fallunterscheidung schützt beide Lösungen.","x + 3 = 0   oder   x − 2 = 0"]]},
 {paint:products,paper:"clay",lines:[
  [120,"Gehört das Produkt tatsächlich zum selben Graphen? Multipliziere jeden Eintrag am linken Rand mit jedem oben."],
  [129,"Die beiden gemischten Produkte fassen wir zusammen. Genau ein x bleibt stehen.","−2x + 3x = x"],
  [137,"Der letzte Eintrag ist das Produkt der konstanten Teile. Das erklärt den Wert bei null.","3 · (−2) = −6"],
  [145,"Jetzt schreiben wir für die Nullstellen r und s. Zu r gehört x − r. Setzt du r ein, verschwindet der Faktor.","(x − r)(x − s)"],
  [153,"Die beiden gemischten Produkte ergeben die negative Summe der Nullstellen mal x. Das letzte Feld enthält ihr Produkt.","x² − (r + s)x + rs"]]},
 {paint:vieta,paper:"linen",lines:[
  [161,"Für x² + px + q mit reellen Nullstellen r und s heißt das nach Vieta, dass ihre Summe −p und ihr Produkt q ist.","r + s = −p     und     rs = q"],
  [169,"Unsere Summe ist −1. Deshalb steht vor dem x eine positive Eins. Das Produkt ist −6.","x² + x − 6 = (x + 3)(x − 2)"],
  [177,"Auch wenn beide Faktoren gleich sind, funktioniert die Regel. Die Nullstelle 2 zählt dann doppelt.","(x − 2)² = x² − 4x + 4"]]}
],{cover:56});
