import { spaceFrame,unit3,move3,shadow3 } from "../models/space-frame.js";
import { float3 } from "../models/triple.js";
import { commonNormal } from "../models/common-normal.js";
import { line,group,dot,polygon,box } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { rightCorner3 } from "../view/angle-space.js";
import { random } from "../core/numbers.js";
import { lilyPond } from "../material/jetty.js";

// Horizontal decks over a pond. Decks, shadows, nails and the common
// normal all share the same world frame as the centre lines.
export function crossingDecks(g,h,{lengths=[7.8,5.2],width=.48,seed=89}={}){
  const gap=commonNormal(g,h);
  if(gap.kind!=="skew"||g.u[2].n||h.u[2].n)throw RangeError("Zwei windschiefe waagerechte Geraden wählen");
  const pins=[gap.P,gap.Q].map(float3),dirs=[g,h].map(l=>unit3(float3(l.u)));
  const target=move3(pins[0],float3(gap.gap),.5),pond=lilyPond(seed);
  return function(ctx,p,time,{pitch=.42,yaw=-.28,unit=47,texture=1,show=0,marks=0}={}){
    const c=spaceFrame({target,center:[380,204],pitch,yaw,unit}),q=c.project;
    const r=random(seed);
    const deck=i=>{
      const u=dirs[i],v=[-u[1],u[0],0],P=pins[i],L=lengths[i];
      const at=(a,b,z=0)=>q(move3(move3(move3(P,u,a),v,b),[0,0,1],z));
      const plank=(a,b,z)=>[at(a,-width,z),at(b,-width,z),at(b,width,z),at(a,width,z)];
      const points=plank(-L,L,0);
      group(ctx,{opacity:texture},()=>{
        for(const y of [-width*.72,width*.72])for(const x of [-L*.87,-L*.38,L*.38,L*.87]){
          const [a,b]=at(x,y,-P[2]),[u,v]=at(x,y,-.09);
          line(ctx,[[a,b],[u,v]],"#36271d",8);
          line(ctx,[[a-1,b],[u-1,v]],"#b2753c",3.1);
        }
        polygon(ctx,plank(-L,L,-.13),"#55321f");
        for(const k of [-width,width])
          polygon(ctx,[at(-L,k,-.13),at(L,k,-.13),at(L,k),at(-L,k)],"#95542b","#532c21",1.3);
        const steps=Math.ceil(2*L/.24);
        for(let j=0;j<steps;j++){
          const a=-L+2*L*j/steps,b=-L+2*L*(j+1)/steps;
          const path=plank(a,b,0);
          polygon(ctx,path,gradient(ctx.createLinearGradient(...path[0],...path[3]),
            "#b46937",r()<.5?"#eeba7a":"#ffc477","#c47e47"),"#663d27",1.1);
          for(const d of [-1,1])dot(ctx,...at((a+b)/2,d*.74*width),1.25,"#6a402b");
        }
      });
      const ends=[at(-L,0),at(L,0)],ink=i?p.other:p.mark;
      if(show)group(ctx,{opacity:show},()=>{
        line(ctx,ends,p.paper,7.3);
        line(ctx,ends,ink,4.6,i?[12,6]:[]);
      });
      return points;
    };
    group(ctx,{opacity:texture},()=>{
      box(ctx,0,0,760,400,"#1d5352");
      const [x,y]=q(shadow3(target,2));
      const sx=unit/32,sy=sx*Math.sin(pitch);
      if(sy>0){
        const top=y-200*sy,left=x-380*sx;
        const first=Math.max(-7,Math.floor(-top/(400*sy)));
        const last=Math.min(7,Math.floor((400-top)/(400*sy)));
        for(let i=first;i<=last;i++){
          const flip=Math.abs(i)%2;
          group(ctx,{x:left,y:top+(i+flip)*400*sy,sx,sy:(flip?-1:1)*sy},()=>pond(ctx,time));
        }
      }
      for(const [i,P] of pins.entries()){
        const shadow=t=>q(shadow3(move3(P,dirs[i],t),2));
        line(ctx,[shadow(-lengths[i]),shadow(lengths[i])],"#071d2180",width*unit*1.67);
      }
    });
    for(const i of pins[0][2]<pins[1][2]?[0,1]:[1,0])deck(i);
    group(ctx,{opacity:marks},()=>{
      line(ctx,pins.map(q),p.ink,5);
      for(const [i,P] of pins.entries()){
        if(Math.abs(Math.cos(pitch))>.001)rightCorner3(ctx,p,c,move3(P,dirs[i]),P,pins[1-i],{mark:.54});
        dot(ctx,...q(P),7,i?p.other:p.mark,p.paper,2);
      }
    });
    return c;
  };
}
