import { wingPlate } from "./dragonfly.js";
import { waterImage } from "../models/dragonfly-flight.js";
import { delta3 } from "../models/space-frame.js";
import { dot,line,group } from "../view/draw.js";
import { ellipse,gradient } from "../view/surface.js";

// Both views use the same local points. The reflected surface is
// rendered from below. In particular the other wing can now be nearer.
export function darter(){
  const wings=[wingPlate(false,false),wingPlate(true,false)];
  return (ctx,c,rig,{mirror=false}={})=>{
    const {unit}=c,flip=P=>mirror?waterImage(P):P;
    const project=P=>c.project(flip(P));
    const at=(...args)=>project(rig.point(...args));
    const stroke=(points,ink,width)=>line(ctx,points,ink,width*unit);
    const away=c.depth(flip(rig.side))>0?-1:1;
    const fan=d=>{
      for(const hind of [true,false]){
        const sheet=rig.wing(d,hind);
        const mid=project(sheet.base);
        const axis=(s,t)=>delta3(mid,project(sheet.at(s,t)));
        const U=axis(.01,0),V=axis(0,.01);
        if(Math.abs(U[0]*V[1]-U[1]*V[0])<.00001)continue;
        group(ctx,{},()=>{
          ctx.transform(...U,...V,...mid);
          ctx.drawImage(wings[Number(hind)],0,-22,113,44);
        });
      }
    };
    const blue=mirror?"#3bb9c6":"#67e2e4",ink="#0c2530";
    const limbs=d=>{
      for(let j=0;j<3;j++){
        const a=.87+.065*j;
        stroke([at(a,d*.05),at(a-.032,d*.15,-.11),at(a+(j-1)*.14,d*.1,-.221),at(a+.06+(j-1)*.17,d*.08,-.24)],ink,.016);
      }
    };
    fan(away);limbs(away);
    for(let i=0;i<10;i++){
      const s=.087*i,w=.041+.018*Math.cos(.64*i);
      stroke([at(s),at(s+.089)],ink,w+.016);
      stroke([at(s+.008,0,.006),at(s+.075,0,.006)],i%3?blue:"#2e839a",w);
      stroke([at(s+.01,0,.016),at(s+.058,0,.016)],"#edffe4a6",w*.28);
    }
    const a=at(.92),b=at(1.13);
    const torso=gradient(ctx.createLinearGradient(a[0],a[1]-.12*unit,a[0],a[1]+.11*unit),
      "#0c3f4d",blue,"#106076","#1c2927");
    ellipse(ctx,...a,unit*.168,unit*.104,Math.atan2(b[1]-a[1],b[0]-a[0]));
    ctx.fillStyle=torso;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=1.6;ctx.stroke();
    for(let i=0;i<3;i++)stroke([at(.86+.06*i,-.063,.06),at(.91+.06*i,-.072,-.07)],"#062e36",.021);
    limbs(-away);fan(-away);
    dot(ctx,...at(1.09),.097*unit,ink);
    for(const d of [away,-away]){
      const q=at(1.127,d*.062,.03),r=.068*unit;
      dot(ctx,...q,r,gradient(ctx.createRadialGradient(q[0]+r*.24,q[1]-r*.45,0,...q,r),
        "#efffab","#228871","#063749"),ink,.87);
      dot(ctx,q[0]+.31*r,q[1]-.47*r,.23*r,"#ffffd8");
    }
  };
}
