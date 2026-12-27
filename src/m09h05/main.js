import { sequence } from "../../shared/math/stage/sequence.js";
import { mirrorWater } from "../../shared/math/material/mirror.js";
import { landscape } from "../../shared/math/material/valley.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow,straight } from "../../shared/math/view/system.js";
import { radical } from "../../shared/math/view/radical.js";
import { line,group,label,dot } from "../../shared/math/view/draw.js";
import { notation,pow,parens,root } from "../../shared/math/view/notation.js";
import { equivalences } from "../../shared/math/view/equivalences.js";
import { track } from "../../shared/math/core/motion.js";
import { decimal } from "../../shared/math/view/plot.js";

const reflect=mirrorWater({bank:200}),sky=landscape();
const lake=plane([-6,6],[-4,4],[33,70,689,260]);
function water({ctx,p,m,index}){
  reflect(ctx,(c,w,h)=>{
    sky(c,w,h,"night",503);
    radical(c,p,lake,-6,{progress:m.range(1,7),ink:"#ffe4a6",width:5});
  },{time:m.reduced?0:m.t,wave:1-m.range(6,12),opacity:.62});
  const u=lake.x(-2);
  if(index)group(ctx,{opacity:m.range(8,10)},()=>{
    const a=lake.y(2),b=lake.y(-2);
    line(ctx,[[u,a],[u,b]],"#fceec8",2,[6,6]);
    for(const [y,v] of [[a,"2"],[b,"−2"]]){
      dot(ctx,u,y,9,"#f8cb6a","#17303a",3);
      label(ctx,v,u+22,y+(y<200?29:-29),{align:"left",size:35,color:"#fffbea"});
    }
  });
  group(ctx,{opacity:m.range(16,18)},()=>label(ctx,"2² = (−2)²",539,238,{size:35,color:"#ffefb6"}));
}
const g=plane([-7,5],[-4,4],[55,52,455,290]);
const lhs=root("x + 6");
function intersection({ctx,p,m,index}){
  coordinateWindow(ctx,p,g,{size:21});
  radical(ctx,p,g,-6,{progress:m.range(0,6)});
  straight(ctx,g,[1,-1,0],p.mark,{progress:m.range(8,13),dash:[10,5]});
  const v=m.at(track([0,-6],[8,-6],[16,-2],[24,-2],[33,3]));
  const w=Math.sqrt(v+6);
  if(index>0){
    line(ctx,[g.point(v,w),g.point(v,Math.max(-4,v))],p.ink,2,[6,5]);
    if(v>=-4)dot(ctx,...g.point(v,v),7,p.mark,p.ink,2);
    dot(ctx,...g.point(v,w),9,p.glow,p.ink,3);
  }
  notation(ctx,p,lhs,653,76,{size:39,ink:p.other,width:185});
  label(ctx,"≈ "+decimal(w,2),653,139,{color:p.other,size:34});
  notation(ctx,p,"x",653,230,{size:39,ink:p.mark});
  label(ctx,"≈ "+decimal(v,2),653,292,{color:p.mark,size:34});
}
function solve({ctx,p,m}){
  equivalences(ctx,p,m,[lhs,"=","x"],[
    [0,"⇒","Beide Seiten quadrieren",["x + 6","=",pow("x",2)]],
    [11,"⇔","Auf beiden Seiten x + 6 abziehen",[0,"=",pow("x",2),"− x − 6"]],
    [20,"⇔","In Faktoren zerlegen",[0,"=",parens("x − 3"),parens("x + 2")]],
    [28,"⇔","Nullprodukt","x = 3   oder   x = −2"]
  ],{domain:"Bisher nur vorausgesetzt     x ≥ −6"});
}
function reflection({ctx,p,m}){
  coordinateWindow(ctx,p,g,{size:21});
  straight(ctx,g,[1,-1,0],p.mark,{dash:[10,6]});
  radical(ctx,p,g,-6);
  radical(ctx,p,g,-6,{a:-1,progress:m.range(4,10),dash:[4,8],ink:p.ink});
  dot(ctx,...g.point(3,3),9,p.glow,p.ink,3);
  notation(ctx,p,["+",lhs],652,81,{size:34,ink:p.other,width:188});
  notation(ctx,p,["−",lhs],652,301,{size:34,width:188});
  group(ctx,{opacity:m.range(10,12)},()=>{
    const a=g.point(-2,2),b=g.point(-2,-2);
    line(ctx,[a,b],p.ink,2,[6,5]);
    dot(ctx,...a,9,p.glow,p.ink,3);
    dot(ctx,...b,9,p.paper,p.ink,3);
  });
}
function inspect({ctx,p,m,index}){
  const valid=index>=2;
  const x=valid?"3":"−2";
  const values=valid?["9","3","="]:["4","2","≠"];
  notation(ctx,p,["x","=",x],380,54,{size:43});
  notation(ctx,p,[root(x+" + 6"),"=",root(values[0]),"=",values[1]],380,147,{size:48,ink:p.other});
  group(ctx,{opacity:valid?m.range(18,20):m.range(2,4)},()=>notation(ctx,p,[values[1],values[2],x],380,250,{size:58,ink:p.mark}));
  if(index>0)label(ctx,valid?"Lösung":"Scheinlösung",380,342,{size:33,color:p.ink});
}
function safe({ctx,p,m}){
  equivalences(ctx,p,m,[lhs,"=","x"],[
    [0,"⇔","Beide Seiten sind nichtnegativ",["x + 6","=",pow("x",2)]],
    [10,"⇔","Die gleichen Rechenschritte wie zuvor",[0,"=",parens("x − 3"),parens("x + 2")]],
    [18,"⇔","Nur der zugelassene Fall bleibt","x = 3"]
  ],{domain:"Jetzt vorausgesetzt     x ≥ 0"});
}
sequence([
 {paint:water,paper:"night",lines:[
  [0,"Ein Lichtbogen steht über dem See. Die glatte Wasserfläche zeigt ein zweites Bild. Welcher Bogen ist die Quelle?"],
  [8,"Nimm die Wasserlinie als null. Der Lichtpunkt liegt zwei Einheiten darüber, sein Spiegelbild genauso weit darunter."],
  [16,"Wenn wir beide Höhen quadrieren, geht die Unterscheidung verloren. Genau das kann in einer Gleichung passieren.","2² = (−2)² = 4"]]},
 {paint:intersection,paper:"tide",lines:[
  [24,"Der obere Bogen ist der Graph von √(x + 6). Bei −6 wird die Zahl unter der Wurzel null. Weiter links ist sie negativ.","x + 6 ≥ 0   ⇔   x ≥ −6"],
  [32,"Die zweite Seite der Gleichung ist x. Wir ergänzen die Gerade y = x und suchen gleiche Höhen.","√(x + 6) = x"],
  [40,"Bei −2 haben wir einen erlaubten Eingangswert. Die linke Seite ist 2, die rechte −2. Die Höhen passen noch nicht."],
  [48,"Weiter rechts schrumpft der Abstand. Wo steht der Punkt der Geraden genau auf dem oberen Bogen?"],
  [57,"Bei 3 passt es. Prüfen wir rechnerisch, ob es weitere Treffer geben kann.","√(3 + 6) = 3"]]},
 {paint:solve,paper:"linen",lines:[
  [65,"Jede Lösung bleibt beim Quadrieren eine Lösung. Ob auch der Rückweg gilt, ist offen. Daher zunächst ein einfacher Pfeil.","√(x + 6) = x   ⇒   x + 6 = x²"],
  [76,"Die Quadratwurzel zum Quadrat ergibt ihren Radikanden. Wir ziehen auf beiden Seiten x + 6 ab."],
  [85,"Wir suchen ein Zahlenpaar mit Produkt −6 und Summe −1. Die Zahlen −3 und 2 passen."],
  [93,"Die Nullproduktregel liefert zwei Kandidaten. Der zweite müsste uns bekannt vorkommen."]]},
 {paint:reflection,paper:"meadow",lines:[
  [101,"Die quadrierte Gleichung fragt nach gleichen Quadraten. Damit kommt zum oberen Bogen sein Spiegelbild hinzu.","x² = x + 6   ⇔   |x| = √(x + 6)   für x ≥ −6"],
  [112,"Die Stelle −2 gehört zum Schnitt der Geraden mit dem unteren Bogen. Der gehört zur negativen Wurzelfunktion y = −√(x + 6)."],
  [121,"Das Wurzelzeichen allein meint immer den nichtnegativen Wert. Für die Ausgangsgleichung zählt nur der obere Bogen."]]},
 {paint:inspect,paper:"clay",lines:[
  [130,"Setzen wir −2 ein. Unter der Wurzel steht 4, deren Quadratwurzel ist 2. Rechts bleibt −2 stehen."],
  [138,"Eine Scheinlösung. Das Einsetzen war erlaubt, aber die Ausgangsgleichung ist falsch. Der Verlust des Vorzeichens hat den zusätzlichen Kandidaten erzeugt."],
  [146,"Setzen wir 3 ein, erhalten wir auf beiden Seiten genau 3. Diese Lösung besteht die Probe.","L = {3}"]]},
 {paint:safe,paper:"linen",lines:[
  [154,"Können wir den Rückweg retten? Links steht eine nichtnegative Zahl, also muss auch rechts x ≥ 0 gelten. Das ist stärker als die Definitionsbedingung."],
  [164,"Auf den nichtnegativen Zahlen ist Quadrieren umkehrbar. Dort ist √(x²) = x. Jetzt darf der Pfeil in beide Richtungen zeigen."],
  [172,"Von den beiden Kandidaten ist jetzt nur 3 zugelassen. Die Einschränkung bewahrt das Vorzeichen von Anfang an.","L = {3}"]]}
],{cover:20});
