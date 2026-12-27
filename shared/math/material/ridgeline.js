import { random } from "../core/numbers.js";
import { group,dot,polygon,line,box } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { pine } from "./valley.js";
import { grain } from "./fibre.js";

// Distant stone, clouds and the foreground contour use separate depth
// layers. The mathematical profile is the actual edge of the foreground.
export function ridgeline(g,f,{seed=11,sun=[289,93],air="#7d95aa"}={}){
  const rand=random(seed),[u,v]=sun;
  const sky=layer(760,400,ctx=>{
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,-24,0,258),air,"#f8bd91","#ffe2ae","#f2bb8b"));
    dot(ctx,u,v,192,gradient(ctx.createRadialGradient(u,v,36,u,v,192),"#ffe399b0","#ffe5ae00"));
    dot(ctx,u,v,37,"#fff3c0");
    for(let i=0;i<53;i++){
      const x=760*rand()-40,y=27+114*rand();
      box(ctx,x,y,18+164*rand(),.5+3*rand(),i%2?"#fff1c233":"#ffc99826",3);
    }
    const colors=["#bc847d","#9f6667","#785466","#4a465b","#283f48"];
    for(const [j,color] of colors.entries()){
      const pts=[];
      for(let i=0;i<=190;i++){
        const x=4*i,z=x/760;
        const y=141+33*j+49*Math.sin(z*8+j*4)+19*Math.sin(z*18+j*6.2)+10*Math.sin(z*39+j*3)+8*rand();
        pts.push([x,y]);
        if(j>=3&&rand()<.76)pine(ctx,x,y+5,9+rand()*39,color,j*91+i);
      }
      polygon(ctx,[[0,400],...pts,[760,400]],color);
      for(let k=0;k<76;k++){
        const [x,y]=pts[Math.floor(rand()*pts.length)];
        polygon(ctx,[[x,y],[x+18*rand(),y+16],[x+37*rand(),y+78]],k%3?"#ffeda40d":"#1c102216");
      }
    }
    grain(ctx,11,seed+291,.9);
  },1.8);
  const pts=Array.from({length:761},(_,x)=>{
    const t=g.model(x,0)[0];return [x,g.y(f(t))];
  });
  const land=layer(760,400,ctx=>{
    group(ctx,{},()=>{
      polygon(ctx,[[0,400],...pts,[760,400]],gradient(ctx.createLinearGradient(380,0,380,395),"#51725b","#203d36","#0a252b"));ctx.clip();
      for(let i=0;i<780;i++){
        const x=760*rand(),y=pts[Math.floor(x)][1]+18+330*rand()**1.5;
        const h=14+76*rand();
        pine(ctx,x,y,h,i%2?"#0a1f2b50":"#14192b85",i+seed);
      }
      line(ctx,pts,"#f9d48867",14);
      line(ctx,pts,"#fdde96",5);
    });
    for(let j=0;j<320;j++){
      const [x,y]=pts[Math.floor(rand()*pts.length)];
      const h=2+rand()**5*11;
      line(ctx,[[x,y+1],[x+3,y-h]],"#233b2c",1.3);
      if(h>7)dot(ctx,x+3,y-h,1.8,"#ffdd8f");
    }
  },2);
  return (ctx,t=0)=>{
    ctx.drawImage(sky,0,0,760,400);
    for(let i=0;i<12;i++){
      const x=(97*i+t*(1+i%3)*1.3)%1050-160,y=157+19*Math.sin(i+3);
      group(ctx,{x,y,sy:.083,sx:1},()=>dot(ctx,0,0,180,gradient(ctx.createRadialGradient(0,0,2,0,0,180),"#fff0c936","#ffe0ba00")));
    }
    ctx.drawImage(land,0,0,760,400);
  };
}
