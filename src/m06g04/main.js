import { sequence } from "../../shared/math/stage/sequence.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { sowingBowl } from "../../shared/math/material/sowing-bowl.js";
import { table } from "../../shared/math/view/table.js";
import { plane } from "../../shared/math/models/plane.js";
import { axes } from "../../shared/math/view/plot.js";
import { line,group,dot,box,label,trace } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const surface=forestTable(),bits=Array(27).fill(0),bowl=sowingBowl(bits.length,391);
const ink="#123935",cream="#fff4cc";
function bowls({ctx,m}){
  surface(ctx);
  const t=m.t,single=m.range(17.7,22.7)-m.range(35,38.5);
  const fold=m.range(35,38.5);
  for(let i=0;i<7;i++){
    const u=i<4?m.stagger(i,.95,1.3,.54):m.stagger(i-4,1.46,38.7,1);
    const x=mix(125+170*i,78+101*i,fold);
    const r=mix(76,45,fold);
    group(ctx,{opacity:u*(1-(i>0?.8:0)*single),y:-28*(1-u)},()=>{
      bowl(ctx,x,154,r,bits);
      if(t>=26&&(i===0||single===0)){
        box(ctx,x-r,159+r,2*r,52,ink,8);
        label(ctx,"12 g",x,185+r,{size:31,color:cream});
      }
    });
  }
  const text=t<9?"4 gleich große Portionen":t<18?"4 Portionen wiegen 48 g":t<26?"1 Portion wiegt ?":
    t<35?"48 g : 4 = 12 g":t<43?"7 Portionen wiegen ?":"7 · 12 g = 84 g";
  box(ctx,103,309,554,66,ink,10);
  label(ctx,text,380,342,{color:cream,size:35,max:525});
}
function ratio({ctx,p,m}){
  const first=m.t<11;
  const u=first?m.range(5.3,6.35):m.range(11.25,12.5);
  const visible=m.t<18;
  const rule=visible?{from:first?0:1,to:first?1:2,opacity:u,labels:first?[": 4",": 4"]:["· 7","· 7"]}:undefined;
  table(ctx,p,[["Portionen",4,1,7],["Masse in g",48,m.t<6?null:12,m.t<13?null:84]],
    {y:103,h:88,width:680,key:214,size:40,active:visible?(first?[0,1]:[1,2]):[0,1,2],rule});
  if(!visible)label(ctx,"48 : 4    =    12 : 1    =    84 : 7",380,340,{color:p.mark,size:38});
}
function plot({ctx,m,p}){
  const g=plane([0,7.77],[0,94],[90,47,576,286]);
  axes(ctx,g,p,{dx:1,dy:12,xTitle:"Portionen",yTitle:"Masse in g",size:28});
  const point=x=>g.point(x,x*12),t=m.t;
  for(const x of [1,4,7])dot(ctx,...point(x),9,p.mark,p.paper,3);
  group(ctx,{opacity:m.range(3.9,5)},()=>dot(ctx,...point(0),9,p.mark,p.paper,3));
  const u=m.range(8.8,14.1);
  line(ctx,trace([point(0),point(7.5)],u),p.mark,4);
  if(t>17&&t<24)for(const x of [1,2,3]){
    const a=point(x-1),b=point(x);
    line(ctx,trace([a,[b[0],a[1]],b],m.stagger(x-1,1.7,17.1,1.5)),p.ink,3.8,[7,5]);
  }
  if(t>=25){
    const v=m.range(25.8,32.4);
    line(ctx,trace([g.point(2.5,0),point(2.5),g.point(0,30)],v),p.other,3.2,[7,6]);
    if(v===1){
      dot(ctx,...point(2.5),9,p.other,p.paper,2.4);
      label(ctx,"2,5 Portionen · 30 g",380,78,{size:29,color:p.other});
    }
  }
}
sequence([
  {paint:bowls,paper:"night",lines:[
    [0,"Vier Hände voll Saat. Aber Hände sind verschieden groß. Darum wiegen wir für jede gleich lange Reihe genau dieselbe Menge ab."],
    [9,"Die Saat für vier Reihen wiegt zusammen 48 Gramm, ohne Schalen. Jetzt wollen wir sieben Reihen säen."],
    [17,"Wir suchen zuerst eine einzige Portion. Wie viel Saat aus den vier Schalen gehört zu genau einer Reihe?","48 g : 4 = ?"],
    [26,"48 durch vier ergibt zwölf. Jede Schale enthält also zwölf Gramm Saat.","48 g : 4 = 12 g"],
    [35,"Nun nehmen wir diese Portion siebenmal. Mit jeder neuen Reihe kommt genau eine volle Schale dazu.","7 · 12 g"],
    [43,"Sieben Reihen brauchen 84 Gramm. Das sind 36 Gramm mehr als vorher.","48 g + 36 g = 84 g"]
  ]},
  {paint:ratio,paper:"linen",lines:[
    [49,"Schreibe die beiden Größen untereinander. Von vier Portionen zu einer teilst du oben und unten durch vier."],
    [60,"Von einer Portion zu sieben multiplizierst du beide Werte mit sieben. Den Weg über die Eins nennt man Dreisatz."],
    [67,"Teile die Masse durch die Anzahl der Portionen. Für jede positive Anzahl erhältst du dieselben zwölf Gramm pro Portion.","48 : 4 = 12 : 1 = 84 : 7 = 12"]
  ]},
  {paint:plot,paper:"linen",lines:[
    [77,"Jede Spalte ergibt einen Punkt. Bei null Portionen benötigen wir null Gramm. Darum gehört auch der Ursprung dazu."],
    [85,"Wir können auch halbe oder kleinere Portionen abwiegen. Die passenden Punkte liegen auf einer Geraden durch den Ursprung.","Masse in g = 12 · Portionenzahl"],
    [94,"Für jede Portion nach rechts geht es zwölf Gramm nach oben. Verdoppeln wir die Portionenzahl, verdoppelt sich die Masse."],
    [102,"Wie sieht es bei zweieinhalb Portionen aus? Zwei volle Schalen und eine halbe ergeben 24 Gramm und weitere sechs Gramm.","2,5 · 12 g = 30 g"],
    [112,"Das ist direkte Proportionalität. Jede Menge entsteht aus der Zahl der Portionen mal demselben Faktor.","12 g pro Portion"]
  ]}
],{cover:47});
