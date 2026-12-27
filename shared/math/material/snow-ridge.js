import { gradient,layer } from "../view/surface.js";
import { group,dot,line,polygon,box } from "../view/draw.js";
import { grain } from "./fibre.js";
import { random } from "../core/numbers.js";

const rock=[
  ["#f1dab9","#d59b83","#a96964","#673b51","#fff6d8"],
  ["#cdd7db","#849db5","#4c637e","#233b52","#fff5de"],
  ["#8ab4bc","#476c7a","#224957","#102f40","#c9eef1"]
];

// Sample the supplied profile in world coordinates exactly once. Slide
// each cached sheet by the SAME camera offset to preserve equal abscissae.
export function snowRidge(profile,{width=1100,height=560,seed=332,depth=0}={}){
  const r=random(seed),[lit,face,shade,base,ice]=rock[depth];
  const points=Array.from({length:width+1},(_,x)=>[x,profile(x)]);
  const layerOfRock=layer(width,height,ctx=>{
    group(ctx,{},()=>{
      polygon(ctx,[[0,height],...points,[width,height]],gradient(ctx.createLinearGradient(0,51,0,323),lit,face,shade,base));
      ctx.clip();
      for(let x=0;x<width;){
        const w=Math.min(width-x,8+Math.floor(r()*42)),y=profile(x),end=profile(x+w);
        const ridge=[x+w*(.1+.65*r()),y+32+r()*86];
        polygon(ctx,[[x,y],[x+w,end],ridge],end<y?lit:shade);
        polygon(ctx,[[x,y],ridge,[x+70*r()-25,height]],r()<.4?base+"66":shade+"72");
        polygon(ctx,[[x,y],[x+w,end],[x+w*.85,end+7],[x+w*.51,y+5+r()*26],[x+w*.2,y+7]],ice+"db");
        line(ctx,[[x,y],ridge,[ridge[0]-19,height]],ice+"30",1.3);
        x+=w;
      }
      for(let i=0;i<1000;i++){
        const x=width*r(),y=profile(x)+r()*114;
        line(ctx,[[x,y],[x+r()*6-2,y+r()*17]],i%2?"#1a313b25":"#feedd522",r()*1.8);
      }
      line(ctx,points,ice,9);
    });
    grain(ctx,10,seed+7);
  },1.65);
  return (ctx,pan,shift)=>ctx.drawImage(layerOfRock,-pan,shift,width,height);
}

export function snowLight(seed=663){
  const r=random(seed);
  const sky=layer(760,400,ctx=>{
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,242),"#45617b","#e6a184","#ffd7a3","#fff0ca"));
    dot(ctx,577,80,163,gradient(ctx.createRadialGradient(577,80,20,577,80,163),"#ffe793aa","#ffebae00"));
    dot(ctx,577,80,37,"#fff4c4");
    for(let i=0;i<47;i++)box(ctx,r()*829-134,32+r()*121,15+r()*155,1+r()*3,"#fff5b92b",6);
    grain(ctx,9,seed);
  },1.8);
  const snow=Array.from({length:95},()=>[r()*835,r()*465,r()*1.6+.5]);
  return (ctx,t)=>{
    ctx.drawImage(sky,0,0,760,400);
    for(const [x,y,a] of snow)dot(ctx,(x+t*a*4)%835-30,(y+t*a*8)%465-29,a,"#fffdda7c");
  };
}
