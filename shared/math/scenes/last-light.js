import { mountainAir } from "../material/valley.js";
import { mirrorWater } from "../material/mirror.js";
import { glow } from "../material/fireflies.js";
import { crystal } from "../material/crystal.js";
import { random } from "../core/numbers.js";
import { globeView } from "../view/globe.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { dot,polygon,line,group,box } from "../view/draw.js";

export function lastLight(seed=916){
  const pool=mirrorWater({bank:246,seed});
  const sky=layer(760,246,g=>mountainAir(g,760,246,"night",seed),1.6);
  const drawAir=(ctx,t=0)=>pool(ctx,g=>g.drawImage(sky,0,0,760,246),{time:t,tint:"#1c5453",wave:.34,opacity:.66});
  const environment=layer(760,400,ctx=>drawAir(ctx),1.4);
  const glass=crystal(environment),rand=random(seed);
  const sparks=Array.from({length:64},()=>[rand()*760,rand()*376,rand()*6.28,rand()]);
  return (ctx,p,time,{height=0,pitch=.27,yaw=.22,unit=133,center=[380,207],plate=1,normal=0,ray=0,calm=false}={})=>{
    const t=calm?0:time;
    const G=globeView(...center,1,height,{unit,pitch,yaw});
    const {x,y,level,section}=G;
    drawAir(ctx,t);
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,400),"#08182b52","#0c283036","#04162595"));
    for(const [a,b,z,r] of sparks){
      const f=.55+.35*Math.sin(z+1.4*t);
      if(r>.82)glow(ctx,a+3*Math.sin(z+t*.12),b+4*Math.cos(z+t*.41),5+r*6,"#ffdf89",.43*f);
      else dot(ctx,a,b,r*1.6,"#ffe7aaa1");
    }
    group(ctx,{x,y:366,sx:1,sy:.14},()=>{
      dot(ctx,0,0,1.44*unit,gradient(ctx.createRadialGradient(0,0,.17*unit,0,0,1.44*unit),"#061322eb","#09192b56","#09202f00"));
      ellipse(ctx,0,3,unit*.68,unit*.48);ctx.strokeStyle="#b9ece526";ctx.lineWidth=7;ctx.stroke();
    });
    dot(ctx,x,y,unit+2,"#071824");
    glass(ctx,x,y,unit);
    dot(ctx,x,y,unit,null,"#d1fff6ca",1.4);
    G.paintPlate(ctx,()=>group(ctx,{opacity:plate},()=>{
      const frame=[[-1.95,-1.21],[1.95,-1.21],[1.95,1.21],[-1.95,1.21]].map(q=>level(...q));
      const sheen=gradient(ctx.createLinearGradient(...frame[0],...frame[2]),"#ebb56773","#d1f6cf32","#e6efb85c","#ffffcf9b");
      polygon(ctx,frame,sheen,"#ffdd8fdd",1.75);
      line(ctx,frame.slice(0,2),"#fff0acdd",3.3);
      for(const j of [1,-1]){
        for(let i=0;i<21;i++){
          const a=j*(1.9-.04*i),b=i%5?.136:.069;
          line(ctx,[level(a,-1.21),level(a,-1.21+b)],"#fff8beae",1.6);
        }
      }
    }));
    group(ctx,{opacity:plate},()=>{
      if(section.kind==="circle"){
        group(ctx,{},()=>{
          ctx.shadowColor="#ffba32";ctx.shadowBlur=15;
          G.rim(ctx,{ink:"#fff5a6",back:"#ffdb8d",halo:"#ffbd414f",weight:4,hidden:.84,dash:[7,5],fill:"#ffe04319"});
        });
        const angle=.76*t;
        const P=G.project(section.point(angle));
        glow(ctx,...P,19,"#ffd34c",.92);
      }
      if(normal>0)group(ctx,{opacity:normal},()=>{
        const [u,v]=G.center,s=unit*.4,a=.13*unit;
        line(ctx,[G.origin,G.center],"#1b262f",6.4);
        line(ctx,[G.origin,G.center],"#fff3ba",3.5);
        dot(ctx,...G.origin,5.6,"#fffce0","#593718",2);
        // The horizontal line is the screen-right unit direction in the
        // cutting plane, perpendicular to the normal also in 3D.
        line(ctx,[[u-s,v],[u+s,v]],"#fff2a1",2.3);
        const b=a*Math.cos(pitch);
        line(ctx,[[u,v+b],[u+a,v+b],[u+a,v]],"#fff3b6",2.8);
      });
      if(ray>0&&section.kind==="circle"){
        const angle=yaw;
        const q=G.project(section.point(angle));
        group(ctx,{opacity:ray},()=>{
          line(ctx,[G.origin,G.center,q,G.origin],"#fff6ce",2.9);
          dot(ctx,...G.origin,4.7,"#ffefa9");dot(ctx,...q,4.5,"#fffaba");
        });
      }
      if(section.kind==="tangent"){
        glow(ctx,...G.center,52+3*Math.sin(t*1.5),"#ffba3d",.86);
        dot(ctx,...G.center,5.7,"#fffde4");
      }
    });
    return G;
  };
}
