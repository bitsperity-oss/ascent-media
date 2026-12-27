import { orientedView } from "../models/oriented-view.js";
import { landscape } from "../material/valley.js";
import { sail } from "../material/sail.js";
import { gradient } from "../view/surface.js";
import { group,polygon,line,dot } from "../view/draw.js";
import { affineNet } from "../view/affine-net.js";
import { random } from "../core/numbers.js";
import { rightCorner3 } from "../view/angle-space.js";
import { spot3 } from "../view/space.js";

export function fieldTent(T){
  const sky=landscape(),r=1.11;
  const corners=Array.from({length:6},(_,i)=>T.pointAt(r*Math.cos(i*Math.PI/3),r*Math.sin(i*Math.PI/3)));
  return (ctx,p,{cut=0,turn=0}={})=>{
    const c=orientedView(T.F,T,{center:[380,259],yaw:.25+.62*turn,pitch:.42,unit:184});
    const rand=random(72);
    group(ctx,{opacity:1-cut},()=>{
      sky(ctx,760,327,"dawn",246);
      polygon(ctx,[[0,190],[433,159],[760,186],[760,400],[0,400]],gradient(ctx.createLinearGradient(0,177,0,400),"#adc284","#74864c","#314533"));
      for(let j=0;j<860;j++){
        const x=760*rand(),y=199+201*rand();
        line(ctx,[[x,y],[x+(rand()-.5)*12,y-11*rand()]],j%3?"#dce78055":"#31482f55",1.3);
      }
    });
    group(ctx,{opacity:cut},()=>affineNet(ctx,p,c,T.F,T.u,T.v,{step:.25,s:[-1.42,1.42],t:[-1.25,1.25]}));
    const base=corners.map(c.project);
    polygon(ctx,base,"#0a1a1c5f");
    const rank=i=>c.depth(corners[i])+c.depth(corners[(i+1)%6]);
    for(const i of [0,1,2,3,4,5].sort((a,b)=>rank(a)-rank(b))){
      const A=corners[i],B=corners[(i+1)%6],tip=c.project(T.P);
      sail(ctx,[c.project(A),c.project(B),tip],{shade:i%2?"#9f411f":"#cc7930",light:i%2?"#ffcf74":"#fee7b5",opacity:1-.86*cut,edge:1.55});
      const peg=c.project(T.pointAt(1.43*Math.cos(i*Math.PI/3),1.43*Math.sin(i*Math.PI/3)));
      line(ctx,[base[i],peg],"#533d22",2.4);
      dot(ctx,...peg,3,"#2f2418");
    }
    group(ctx,{opacity:cut},()=>{
      line(ctx,[c.project(T.F),c.project(T.P)],p.mark,5);
      rightCorner3(ctx,p,c,T.P,T.F,T.pointAt(1),{mark:.16});
      spot3(ctx,p,c,T.F,{ink:p.ink,name:"F",offset:[-22,17]});
      spot3(ctx,p,c,T.P,{ink:p.mark,name:"P",offset:[9,-23]});
    });
  };
}
