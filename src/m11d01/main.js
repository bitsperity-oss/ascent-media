import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { plane } from "../../shared/math/models/plane.js";
import { brushTrail } from "../../shared/math/view/brush-trail.js";
import { inkWash } from "../../shared/math/material/ink.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";

const end=4*Math.PI,range=[0,end];
const top=plane(range,[-1.42,1.42],[63,26,635,162]);
const bottom=plane(range,[-1.42,1.42],[63,209,635,162]);
const green="#154137",red="#a13620",scene=inkWash(435);
const high=brushTrail(top,Math.sin,{ink:green,width:9.5});
const low=brushTrail(bottom,Math.cos,{ink:red,width:9,seed:218});
const progress=track([0,0],[3,.08],[12,.5,linear],[17,.5],[25,1],[35,1.5],[39,1.5],
  [48,2],[57,2.5],[61,2.5],[67,3,linear],[73,3.5,linear],[78,4]);
function paint({ctx,m}){
  const u=m.at(progress),x=u*Math.PI,xx=top.x(x);
  group(ctx,{opacity:.43},()=>scene(ctx,760,400));
  box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,400),"#fff5d714","#fff9e451","#fff9e4ad","#fff9e475"));
  for(const [grid,text,color] of [[top,"H",green],[bottom,"m",red]]){
    const y=grid.y(0);
    line(ctx,[[54,y],[711,y]],color+"a3",1.9,[9,5]);
    label(ctx,text,28,y,{color,size:28,face:"Fraunces"});
  }
  const up=top.point(x,Math.sin(x)),down=bottom.point(x,Math.cos(x));
  const pen=1-m.range(77,79);
  group(ctx,{opacity:pen},()=>{
    line(ctx,[up,down],"#30231b8a",2,[5,6]);
    const dy=top.sy/top.sx*Math.cos(x),reach=Math.min(62,xx-12,746-xx);
    line(ctx,[[xx-reach,up[1]+reach*dy],[xx+reach,up[1]-reach*dy]],"#222522",3.1);
  });
  const lift=9*(1-pen);
  high(ctx,x,{tip:pen,lift,angle:1.16-.17*Math.cos(x),scale:.49});
  low(ctx,x,{tip:pen,lift,angle:.7+.1*Math.sin(x),scale:.55});
  for(let j=0;j<4;j++){
    const t=j+.5;
    if(u<t)continue;
    const k=top.x(t*Math.PI),a=top.y(j%2?-1:1),b=bottom.y(0);
    group(ctx,{opacity:.48+.52*m.range(76,80)},()=>{
      line(ctx,[[k,a],[k,b]],"#6d3e2d",1.9,[4,6]);
      dot(ctx,k,a,7,"#ffefb7",green,2);
      dot(ctx,k,b,7,"#ffefb7",red,2);
    });
  }
}
sequence([{paper:"linen",paint,lines:[
  [0,"Hoch über dem Wald zieht ein Pinsel eine grüne Spur. Unter ihm beginnt eine zweite in Zinnoberrot."],
  [7,"Beide Pinsel wandern gleich weit nach rechts. Der grüne steigt. Der rote sinkt."],
  [13,"Am ersten Gipfel ruht die grüne Spur für einen Augenblick waagerecht. Die rote trifft genau ihre Nulllinie."],
  [19,"Jetzt fällt die grüne Linie. Die rote bewegt sich unterhalb der Mitte."],
  [26,"Am steilsten Stück erreicht der rote Pinsel seinen tiefsten Stand. Oben beginnt die Kurve schon wieder abzuflachen."],
  [35,"Im Tal ist die Richtung wieder waagerecht. Der rote Pinsel kreuzt die Nulllinie diesmal von unten."],
  [41,"Jetzt steigen beide. Die obere Spur zeigt eine Höhe. Die untere bewahrt die jeweilige Steigung als eigene Höhe auf."],
  [50,"Oben steigt der Weg immer noch. Unten fällt die Linie bereits, weil der Anstieg schwächer wird."],
  [58,"Beim nächsten Gipfel liegt die rote Spur wieder genau auf null."],
  [64,"Ein zweites Tal. Wieder markiert die untere Spur den Moment, in dem das Fallen zum Steigen wird."],
  [74,"Die beiden Linien gehören zusammen. Jede der vier Markierungen verbindet dieselbe waagerechte Stelle."],
  [80,"Wenn nur die rote Spur bliebe, wie viel von der grünen ließe sich zurückgewinnen?"]
]}],{cover:60});
