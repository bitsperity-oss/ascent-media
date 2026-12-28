import { random } from "../core/numbers.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { box,line,group,dot } from "../view/draw.js";
import { grain } from "./fibre.js";
import { forestTable } from "./bark.js";

// Straight-sided model loaves. The crust, marks and seeds are painted
// once. Moving a slice crops its exact interval out of the parent texture.
export function loaf({rye=false,seed=rye?891:324}={}){
  const w=780,h=136,r=random(seed);
  const surface=layer(w,h,g=>{
    g.fillStyle=gradient(g.createLinearGradient(0,0,0,h),...(rye?
      ["#492516","#8c481e","#bd7345","#9f572c","#673116","#351706"]:
      ["#773a12","#d2802e","#edaa55","#e49534","#ba5616","#54280f"]));
    g.fillRect(0,0,w,h);
    for(let i=0;i<8500;i++){
      const x=r()*w,y=r()*h,rad=.24+r()**4*3.2;
      dot(g,x,y,rad,i%3?"#ffdea139":"#4d1f1484");
    }
    for(let i=0;i<10;i++){
      const x=i*87+26+r()*12;
      group(g,{x,y:62,angle:-.99+r()*.11},()=>{
        for(let j=6;j>=0;j--){
          const a=j*1.1;
          ellipse(g,0,1.3*a,54+a,7+a);
          g.fillStyle=j?"#56240f4e":rye?"#d39b66":"#ffe6a9";g.fill();
        }
        for(let j=0;j<90;j++)dot(g,r()*95-47,r()*8-4,.3+r()**2*1.8,"#a54a1c7d");
        line(g,[[-44,-4],[-28,-8],[3,-9],[31,-6],[49,-2]],"#fff2c387",2.5);
      });
    }
    for(let i=0;i<(rye?206:90);i++){
      const x=r()*w,y=9+r()*(h-18),a=r()*Math.PI;
      ellipse(g,x+1,y+1.6,4.4,1.88,a);g.fillStyle="#43170ac4";g.fill();
      ellipse(g,x,y,4.1,1.74,a);
      g.fillStyle=i%3?"#fff1c8":rye?"#352418":"#f5cb91";g.fill();
    }
    grain(g,17,seed+7);
  },1.8);
  return (ctx,x,y,length,height,{from=0,to=1,opacity=1,edge=true}={})=>{
    if(!(from>=0&&to<=1&&from<to&&height>0&&length>0))throw RangeError("Schnitt liegt außerhalb des Brotes");
    const width=length*(to-from),depth=.097*height;
    group(ctx,{opacity},()=>{
      box(ctx,x+1.8,y+depth*1.3,width,height,"#2b150c6b",3);
      box(ctx,x,y+depth,width,height,rye?"#68320e":"#9d4c17",3,"#53240c");
      ctx.drawImage(surface,from*surface.width,0,(to-from)*surface.width,surface.height,x,y,width,height);
      if(edge)box(ctx,x,y,width,height,null,2,"#632d10");
    });
  };
}

export function breadBoard({seed=692,width=760,height=400}={}){
  const table=forestTable(),rng=random(seed);
  const canvas=layer(width,height,g=>{
    group(g,{sx:width/760,sy:height/400},()=>table(g));
    const a=width*.038,b=height*.046,w=width-2*a,h=height-2*b;
    box(g,a+4,b+5,w,h,"#28180179",24);
    box(g,a,b,w,h,gradient(g.createLinearGradient(a,b,a+w,b+h),"#ede7ca","#fffae7","#f2deaa"),24,"#a67e48");
    for(let i=0;i<250;i++){
      const x=a+10+rng()*(w-20),y=b+9+rng()*(h-18);
      line(g,[[x,y],[Math.min(a+w-7,x+rng()*79),Math.max(b+7,y-12*rng())]],"#92511a13",1);
    }
    for(let i=0;i<124;i++){
      const x=a+25+rng()*(w-50),y=b+12+rng()*(h-24);
      dot(g,x,y,.5+rng()**4*2,i%2?"#7c431b66":"#f4b65aaa");
    }
    grain(g,8,seed+24);
  },1.65);
  return ctx=>ctx.drawImage(canvas,0,0,width,height);
}
