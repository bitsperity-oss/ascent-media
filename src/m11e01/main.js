import { sequence } from "../../shared/math/stage/sequence.js";
import { plane } from "../../shared/math/models/plane.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { derivative } from "../../shared/math/models/derivative.js";
import { ridgeline } from "../../shared/math/material/ridgeline.js";
import { line,arrow,dot,group,label,box } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { track } from "../../shared/math/core/motion.js";


const g=plane([-1.42,4.27],[-5.7,9.5],[0,0,760,400]);
const f=schoolPolynomial("x³−x^4/4"),d=derivative(f),sky=ridgeline(g,f.value,{seed:4111});
const position=track([0,-1.34],[9,-.35],[13,0],[20,0],[27,.83],[34,1.96],[39,2.63],[43,3],[50,3],[58,3.98],[62,4.17]);
const increasing="#ffd76f",decreasing="#65f0ee",flat="#fffbea";
const at=x=>g.point(x,f.value(x));
const color=x=>d.value(x)>0?increasing:d.value(x)<0?decreasing:flat;
function lamp(ctx,q,c,v){
  dot(ctx,...q,v,gradient(ctx.createRadialGradient(...q,1,...q,v),c+"d8",c+"3a",c+"00"));
  dot(ctx,...q,7,c,"#112d2b",3);
}
function guide(ctx,x,k){
  const q=at(x),a=-Math.atan(g.sy/g.sx*d.value(x)),c=color(x);
  group(ctx,{x:q[0],y:q[1],angle:a,opacity:k},()=>{
    line(ctx,[[-59,0],[59,0]],"#0f2427",9);
    arrow(ctx,[-59,0],[63,0],c,4,14);
  });
}
function paint({ctx,m}){
  const x=m.at(position),u=m.reduced?0:m.t;
  sky(ctx,u);
  const pts=Array.from({length:Math.ceil((x+1.42)*120)+1},(_,i)=>at(Math.min(-1.42+i/120,x)));
  line(ctx,pts,"#102931",11);
  for(const [a,b,c] of [[-1.42,0,increasing],[0,3,increasing],[3,4.27,decreasing]]){
    const t=Math.min(b,x);
    if(t<=a)continue;
    const n=Math.ceil((t-a)*150);
    line(ctx,Array.from({length:n+1},(_,j)=>at(a+(t-a)*j/n)),c,5.6);
  }
  for(const [start,stop] of [[13,0],[43,3]]){
    const v=m.range(start,start+2);
    group(ctx,{opacity:v},()=>{
      guide(ctx,stop,.61+.39*m.range(61,64));
      lamp(ctx,at(stop),flat,29);
    });
  }
  const fade=1-m.range(58,62);
  guide(ctx,x,fade);
  group(ctx,{opacity:fade},()=>{
    lamp(ctx,at(x),color(x),51+4*Math.sin(u*2));
    const text=d.value(x)>0?"↗   steigend":d.value(x)<0?"↘   fallend":"→   waagerecht";
    box(ctx,246,325,268,57,"#0c2628e6",17);
    label(ctx,text,380,354,{size:29,color:color(x)});
  });
  group(ctx,{opacity:m.range(62,65)},()=>{
    for(const [j,z] of [[0,0],[1,3]]){
      const [x,y]=at(z);
      line(ctx,[[x,y+21],[x,303]],"#fff2cebc",1.9,[6,6]);
      box(ctx,x-103,302,206,68,"#0f272dea",15);
      for(const [k,s] of ["+","0",j?"−":"+"].entries()){
        label(ctx,s,x+53*(k-1),335,{size:37,color:!k||k===2&&!j?increasing:k===2?decreasing:flat});
      }
    }
  });
}
sequence([{paint,paper:"night",lines:[
  [0,"Am frühen Morgen läuft ein Licht den Grat hinauf. Ein kurzer Pfeil zeigt, in welche Richtung der Weg gerade weist."],
  [7,"Die goldene Spur wird flacher. Jeder weitere Schritt nach rechts bringt weniger Höhe als der vorige."],
  [14,"Hier liegt der Pfeil genau waagerecht. Die Steigung ist null. Ist der höchste Punkt erreicht?"],
  [21,"Gleich dahinter zieht der Weg wieder an. Die Spur bleibt auf beiden Seiten des weißen Lichts golden."],
  [29,"Jetzt gewinnt der Weg rasch an Höhe. Noch ein Grat liegt vor uns."],
  [37,"Wieder nimmt die Steigung ab. Der Gipfel scheint zum Greifen nah."],
  [44,"Auch hier liegt die Tangente genau waagerecht. Für sich betrachtet gibt sie dieselbe Auskunft wie am ersten Licht."],
  [51,"Erst dahinter ändert die Spur ihre Farbe. Der Weg fällt, die Steigung ist negativ."],
  [60,"Links von beiden Lichtern geht es hinauf. Den Unterschied macht die rechte Seite."],
  [68,"Zweimal eine Null. Einmal bleibt das Plus. Einmal wechselt das Vorzeichen. Nur dort wartet der Gipfel."]
]}],{cover:70});
