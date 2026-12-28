import { sequence } from "../../shared/math/stage/sequence.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { table } from "../../shared/math/view/table.js";
import { chart } from "../../shared/math/view/chart.js";
import { tank } from "../../shared/math/view/tank.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { reciprocal } from "../../shared/math/models/reciprocal.js";
import { plane } from "../../shared/math/models/plane.js";
import { hyperbola } from "../../shared/math/view/reciprocal.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { decimal } from "../../shared/math/view/plot.js";
const f=reciprocal(24),xs=[1,2,3,4,6,8,12];
const g=plane([0,12],[0,24],[69,43,614,239]);
const values=[["x",...xs],["24/x",...xs.map(f.at)]];
function fill({ctx,p,index,beat}){
  const n=[1,2,4,4][index],end=f.at(n);
  const t=index===3?end:beat.range(.6,6.1,linear)*end;
  tank(ctx,p,{x:380,y:240,w:453,h:124,count:n,capacity:24,rate:1,time:t,t:beat.t,
    open:t>0,show:false,markers:[0,12,24],parts:.25});
  label(ctx,n+" × 1 l/min",247,302,{color:p.ink,size:30});
  label(ctx,decimal(t,1)+" min",532,302,{color:p.other,size:30});
  group(ctx,{opacity:index===3?1:beat.range(5.5,6.5)},()=>label(ctx,n+" · "+end+" = 24",380,363,{size:35,color:p.mark}));
}
function chartTable({ctx,p,m}){
  chart(ctx,p,g,{yTitle:"y",dx:1,dy:6,size:21});
  const t=m.range(4,17,linear);
  const active=Math.round(t*(xs.length-1));
  table(ctx,p,values,{y:319,h:39,key:86,size:23,active});
  for(const [i,x] of xs.entries()){
    if(i>active)continue;
    const P=g.point(x,f.at(x));
    if(i===active)line(ctx,[g.point(x,0),P,g.point(0,f.at(x))],p.mark,2.4,[4,5]);
    dot(ctx,...P,i===active?8:6,p.glow,p.ink,2.3);
  }
  group(ctx,{opacity:m.range(23,26)},()=>{
    for(const x of [5,7,9,10,11])dot(ctx,...g.point(x,f.at(x)),5,p.other,p.ink,1.8);
  });
  const col=m.range(31,40);
  group(ctx,{opacity:1-2*col},()=>label(ctx,"x · y = 24",535,78,{size:32,color:p.ink}));
  hyperbola(ctx,p,g,f,{right:col,width:3.4});
  group(ctx,{opacity:2*col-1},()=>label(ctx,"y = 24 / x",535,78,{size:32,color:p.ink}));
}
const cross=plane([-16,16],[-16,16],[54,41,427,316]);
const follow=track([0,3],[8,3],[15,8],[21,8],[28,1.5],[35,1.5],[36,-3,"cut"],[46,-8],[55,-8]);
function both({ctx,p,m}){
  coordinateWindow(ctx,p,cross,{dx:4,dy:4,yTitle:""});
  label(ctx,"y",cross.x(0)-15,cross.y(cross.y1)-17,{size:21,color:p.ink,align:"right"});
  const x=Math.round(100*m.at(follow))/100,y=f.at(x);
  hyperbola(ctx,p,cross,f,{left:m.range(31,37)});
  line(ctx,[cross.point(0,y),cross.point(x,y),cross.point(x,0)],p.mark,2.8,[6,6]);
  dot(ctx,...cross.point(x,y),8,p.glow,p.ink,2.3);
  label(ctx,"y = 24 / x",629,87,{color:p.ink,size:34});
  box(ctx,526,140,207,167,p.soft,19);
  label(ctx,"x = "+decimal(x),629,188,{size:30,color:p.other});
  label(ctx,"y "+(Math.abs(y*100-Math.round(y*100))<1e-8?"=":"≈")+" "+decimal(y,2),629,257,{size:30,color:p.mark});
  label(ctx,"x · y = 24",629,353,{size:30,color:p.ink});
}
function approach({ctx,p,m}){
  const much=m.range(3,14),far=m.range(18,27);
  const nums=[2,1,.5,.1,.01],larger=[2,4,8,24,240];
  const a=far>0?larger:nums,n=Math.round(4*(far>0?far:much));
  label(ctx,far>0?"Weit nach rechts":"Von rechts an die y-Achse",380,56,{size:36,color:p.ink,face:"Fraunces"});
  table(ctx,p,[["x",...a],["24/x",...a.map(f.at)]],{key:112,h:75,y:117,size:31,active:n});
  label(ctx,far>0?"x wächst  ·  y nähert sich 0":"x nähert sich 0  ·  y wächst",380,323,{size:32,color:p.mark});
}
sequence([
 {paper:"tide",paint:fill,lines:[
   [0,"Wieder vierundzwanzig Liter. Diesmal liefert jeder Hahn genau einen Liter pro Minute. Ein einzelner braucht vierundzwanzig Minuten."],
   [9,"Zwei gleiche, unabhängige Hähne füllen dieselbe Menge in der halben Zeit. Die Uhr im Bild läuft im Zeitraffer."],
   [18,"Vier Hähne liefern vier Liter pro Minute. In sechs Minuten ist das Becken voll."],
   [27,"Nenne die Anzahl x und die Minuten y. Verdoppeln wir x, halbiert sich y. Das Produkt bleibt vierundzwanzig.","x · y = 24"]
 ]},
 {paper:"linen",paint:chartTable,lines:[
   [36,"Die Tabelle enthält ausgewählte Versuche. Jede Spalte trägt ein Wertepaar. Die Hähne zählen wir nach rechts, die Minuten nach oben."],
   [46,"Drei Hähne brauchen acht Minuten, sechs nur vier. Bei zwölf Hähnen bleiben zwei Minuten."],
   [55,"Zwischen vier und sechs fehlt noch fünf. Zu fünf Hähnen gehören vier Komma acht Minuten. Auch andere ganze Anzahlen liefern Punkte."],
   [64,"Aber zweieinhalb Hähne? Im Versuch benutzen wir nur ganze offene Hähne. Dort bleiben es einzelne Punkte."],
   [72,"Lösen wir die Formel von den Hähnen, können wir jede positive Zahl einsetzen. Auch zweieinhalb. Jetzt entsteht eine Kurve.","24 : 2,5 = 9,6"],
   [81,"Die Kurve fällt und wird immer flacher. Der Höhenverlust pro Schritt ist also nicht konstant."]
 ]},
 {paper:"meadow",paint:both,lines:[
   [89,"Auf dem neuen Blatt sind alle vier Bereiche des Koordinatensystems zu sehen. Bei x gleich drei stehen wir auf der Höhe acht."],
   [98,"Weiter rechts bei acht liegt die Höhe drei. Das Produkt ist wieder vierundzwanzig."],
   [107,"Nach links, näher an die senkrechte Achse. Bei eineinhalb steigt die Höhe schon auf sechzehn."],
   [117,"Bei null dürfen wir nie teilen. Jenseits der Lücke gibt es aber weitere zulässige Eingaben."],
   [125,"Minus drei ergibt minus acht. Das Produkt zweier negativer Zahlen ist positiv. Hier entsteht der zweite Ast der Hyperbel."],
   [134,"Zu jedem Punkt gehört sein Gegenpunkt am Ursprung. Beide Koordinaten wechseln dabei ihr Vorzeichen.","f(−x) = −f(x)"]
 ]},
 {paper:"linen",paint:approach,lines:[
   [142,"Lass x von rechts immer näher an null rücken. Bei einem Hundertstel erreichen wir schon zweitausendvierhundert."],
   [151,"Die Kurve nähert sich der y-Achse beliebig weit. Sie trifft sie nie, denn x gleich null bleibt ausgeschlossen."],
   [160,"Lass x stattdessen wachsen. Selbst bei zweihundertvierzig ist y noch ein Zehntel. Ganz null kann dieser Bruch nie werden."],
   [168,"Beide Achsen sind Asymptoten dieser Hyperbel. Der Versuch mit Wasser nutzt nur Punkte auf dem positiven Ast."]
 ]}
],{cover:77});
