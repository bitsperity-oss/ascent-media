import { blade } from "./leaf.js";
import { drop,rings } from "./ripple.js";
import { group,dot,line,polygon } from "../view/draw.js";
import { gradient,layer,ellipse } from "../view/surface.js";
import { random } from "../core/numbers.js";
import { grain } from "./fibre.js";
import { frond } from "./botany.js";

export function beech(edges,seed=94){
  const leaf=blade(seed);
  const air=layer(760,400,ctx=>{
    const rng=random(seed);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,40,632,420),"#1c413b","#49816f","#c4d2a4");
    ctx.fillRect(0,0,760,400);
    for(let i=0;i<32;i++){
      const x=rng()*786-26;
      line(ctx,[[x+rng()*34,-30],[x,410]],"#112e3738",10+rng()*43);
    }
    for(let i=0;i<128;i++)dot(ctx,rng()*800-20,rng()*360,3+rng()*22,"#ffeab418");
    for(let i=0;i<75;i++){
      const x=760*rng(),y=rng()*324;
      line(ctx,[[x,y],[x,y+8+rng()*24]],"#bce4e443",1.3);
    }
    polygon(ctx,[[-31,347],[128,303],[380,337],[550,313],[810,351],[810,440],[-31,440]],"#32574a");
    for(let i=0;i<8;i++)frond(ctx,50+107*i,404,76+rng()*65,-.89-rng(),i+23);
    for(let j=0;j<320;j++){
      const x=rng()*765,y=336+rng()*82;
      line(ctx,[[x,y],[x+5+rng()*24,y]],j%3?"#e6d09c4f":"#1c2a2588",1+rng()*3);
    }
    leaf(ctx,{x:179,y:-68,area:.52,angle:.47});
    leaf(ctx,{x:-62,y:51,area:.48,angle:.03});
    for(const [x,y] of edges){
      const a=.43,scale=.84;
      leaf(ctx,{x:x-400*Math.cos(a)*scale,y:y-400*Math.sin(a)*scale,area:scale**2,angle:a});
      for(let j=1;j<=6;j++)drop(ctx,x-31*rng()-j*17,y-j*9-19*rng(),2+rng()*4);
    }
    grain(ctx,9,83);
  },1.65);
  return ctx=>ctx.drawImage(air,0,0,760,400);
}
export function catcher(ctx,x,y,v,{half=54}={}){
  group(ctx,{x,y},()=>{
    ellipse(ctx,0,69,76,15);
    ctx.fillStyle="#132b33a8";ctx.fill();
    const shape=()=>{ctx.beginPath();ctx.moveTo(-half,0);ctx.lineTo(-42,59);
      ctx.quadraticCurveTo(0,83,42,59);ctx.lineTo(half,0);};
    shape();
    ctx.fillStyle=gradient(ctx.createLinearGradient(-half,0,half,0),"#abcbba","#548888","#c3d6c3","#7ca09b");
    ctx.fill();ctx.strokeStyle="#f1deb2";ctx.lineWidth=3;ctx.stroke();
    group(ctx,{},()=>{
      shape();ctx.clip();
      const level=62-.88*Math.min(60,v);
      ctx.fillStyle=gradient(ctx.createLinearGradient(0,level,0,75),"#80e5d7","#258a9c","#115074");
      ctx.fillRect(-half,level,half*2,88);
      ellipse(ctx,0,level,42+v*.16,6);
      ctx.fillStyle="#c7fff2";ctx.fill();
      line(ctx,[[-38,15],[-32,51]],"#fffff1aa",4);
      for(let i=0;i<5;i++)line(ctx,[[21,56-i*10],[37,56-i*10]],"#18313c",2.4);
    });
    ellipse(ctx,0,0,half,10);ctx.fillStyle="#153838bc";ctx.fill();
    ctx.lineWidth=4;ctx.strokeStyle="#f8e6b5";ctx.stroke();
  });
}
export function rainfall(ctx,rain,x,t,{half=54,y=293}={}){
  const v=rain.catchment(x,half,t);
  catcher(ctx,x,y,v,{half});
  for(const e of rain.events){
    const u=(t-e.t)/e.fall+1;
    const caught=Math.abs(e.x-x)<=half;
    const r=5*Math.cbrt(e.volume);
    if(u<0&&u>-.67&&e.volume>1)drop(ctx,e.x,e.y+5,r*(1+u));
    if(u<0||u>2.2)continue;
    const end=caught?y:368;
    if(u<1)drop(ctx,e.x,e.y+(end-e.y)*u*u,r,{stretch:1+.16*u});
    else if(caught)rings(ctx,e.x,y,r*3.1,t-e.t,{duration:.45});
    else rings(ctx,e.x,end,29,t-e.t,{duration:.35,color:"#fdffe7a9"});
  }
}
