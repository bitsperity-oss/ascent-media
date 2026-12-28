import { orbit } from "../view/solid.js";
import { group,dot,line,label,polygon,box } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { rightMark } from "../view/angles.js";
import { landscape } from "../material/valley.js";
import { frond } from "../material/botany.js";
import { glow } from "../material/fireflies.js";
import { hemp,stanchions } from "../material/hemp.js";
import { random,clamp } from "../core/numbers.js";
import { rope } from "../models/rope.js";

export function ropeField({span=10,length=10.2,seed=263}={}){
  const rig=rope(span,length),post=stanchions(seed+5),sky=landscape(),rng=random(seed);
  const base=layer(1150,400,g=>{
    sky(g,1150,400,"autumn",seed);
    const lawn=gradient(g.createLinearGradient(0,239,0,400),"#70653b","#827840","#384329","#163232");
    polygon(g,[[0,223],[335,229],[651,219],[1032,235],[1150,227],[1150,400],[0,400]],lawn);
    for(let i=0;i<1900;i++){
      const x=rng()*1150,y=220+190*rng(),h=(y-210)*.075*rng();
      line(g,[[x,y],[x+5*rng(),y-h]],i%2?"#fcec9470":"#31513474",1+rng());
    }
    for(let i=0;i<130;i++){
      const x=rng()*1150,y=237+165*rng();
      dot(g,x,y,(y-220)*.018,i%4?"#f8d68b":"#e67c34");
    }
  },1.65);
  const foreground=layer(840,400,g=>{
    for(const [x,a,k] of [[-14,-.99,225],[850,-2.36,180],[847,-1.77,195]])frond(g,x,418,k,a,seed+k);
  },1.65);
  return (ctx,p,{turn=1,lift=0,baseLine=0,altitude=0,diagram=0,dimensions=false}={})=>{
    const c=orbit({yaw:-.98*(1-turn),pitch:.31*(1-turn),scale:603/span,center:[380,201]});
    const height=lift<=0?rig.rest:lift>=1?rig.lift:rig.rest+(rig.lift-rig.rest)*lift;
    const pose=rig.pose(height);
    const at=u=>{
      const [x,h]=pose.at(u);
      return c.project([x,0,h]);
    };
    const A=at(0),B=at(1),H=c.project([0,0,0]),C=at(.5);
    ctx.drawImage(base,-364+142*turn,0,1150,400);
    const feet=[-rig.x,rig.x].map(x=>c.project([x,0,-span*.19]));
    for(const q of feet)line(ctx,[q,[q[0]-84,q[1]+24]],"#241f1b58",18);
    box(ctx,0,0,760,400,"rgba(7,28,33,"+clamp(.19+.62*diagram)+")");
    post(ctx,feet[0],A);post(ctx,feet[1],B);
    if(pose.taut){
      group(ctx,{opacity:diagram},()=>{
        polygon(ctx,[A,H,C],"#ffc56c70");
        polygon(ctx,[H,B,C],"#7edada65");
      });
    }
    group(ctx,{opacity:baseLine},()=>line(ctx,[A,B],"#fefbd7",3,[10,7]));
    line(ctx,[[C[0],-2],C],"#55321f",5);
    line(ctx,[[C[0],-2],C],"#ffcea2",2);
    hemp(ctx,at,{width:9-4*diagram});
    glow(ctx,...C,36,"#ffaa5a");
    dot(ctx,...C,11,"#ab4529","#ffda86",3);
    dot(ctx,C[0]-3,C[1]-3,3,"#ffeab0");
    if(pose.taut&&altitude>0){
      const q=[C[0],C[1]+altitude*(H[1]-C[1])];
      line(ctx,[C,q],"#fdfbe0",3);
      if(altitude===1){
        dot(ctx,...H,4.5,p.ink);
        rightMark(ctx,p,A,H,C,{size:17,ink:p.ink,weight:2.5});
        rightMark(ctx,p,B,H,C,{size:17,ink:p.ink,weight:2.5});
      }
    }
    if(dimensions&&pose.taut){
      for(const i of [-1,1]){
        label(ctx,"5 m",380+153*i,239,{color:p.ink,size:30});
        label(ctx,"5,1 m",380+154*i,119,{color:p.mark,size:30});
      }
      label(ctx,"h",405,168,{color:p.ink,size:24,halo:p.paper});
    }
    ctx.drawImage(foreground,-80*turn,0,840,400);
    return {A,B,C,H,pose};
  };
}
