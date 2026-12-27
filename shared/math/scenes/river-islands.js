import { layer,gradient } from "../view/surface.js";
import { patchBetween,hatching } from "../view/between.js";
import { pieces } from "../models/plane.js";
import { group,dot,box,line,label } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { grain } from "../material/fibre.js";
import { pebble } from "../material/stone.js";
import { frond } from "../material/botany.js";
import { bloom } from "../material/flower.js";
import { decimal } from "../view/plot.js";

export function riverIslands(g,seed=218){
  const r=random(seed);
  const stones=layer(760,400,ctx=>{
    box(ctx,0,0,760,400,"#97663c");
    for(let i=0;i<2700;i++)pebble(ctx,i%11,r()*760,r()*400,3+r()*13);
    for(let i=0;i<2400;i++)dot(ctx,r()*760,r()*400,1+r()*2,i%2?"#402b135b":"#fff1c65d");
    grain(ctx,11,seed);
  },1.65);
  const water=layer(760,400,ctx=>{
    ctx.drawImage(stones,0,0,760,400);
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(53,0,676,400),
      "#0c2e38fc","#357c78ee","#135462f2","#51928de6","#183834fb"));
    for(let i=0;i<465;i++){
      const x=r()*830-70,y=r()*400,w=7+78*r();
      line(ctx,[[x,y],[x+w*.57,y+4*r()-2],[x+w,y+2*r()-1]],i%2?"#bafff732":"#0c394449",.5+r()*2);
    }
    for(const [x,y,a] of [[-5,30,.63],[21,-16,.98],[774,397,-2.62],[710,420,-2.2],[15,426,-.97],[715,-10,2.52]]){
      for(let j=0;j<20;j++)pebble(ctx,j%8,x+108*r()-54,y+98*r()-49,8+14*r());
      frond(ctx,x,y,93+77*r(),a,seed+Math.floor(87*r()));
    }
    for(const [x,y,s] of [[63,54,23],[710,347,31],[668,371,15]])bloom(ctx,x,y,s,{n:11,color:"pearl"});
    grain(ctx,10,seed+4);
  },1.7);
  const inks=["#ffe892","#a1fff5"];
  return (ctx,system,{marks=[],meters=true}={})=>{
    ctx.drawImage(water,0,0,760,400);
    const {parts,f,g:h,cuts}=system;
    for(const v of parts){
      patchBetween(ctx,g,f,h,v,(a,b)=>{
        ctx.drawImage(stones,0,0,760,400);
        box(ctx,a,0,b-a,400,v.top>0?"#fbe3989e":"#4f93829b");
        hatching(ctx,[a,b,0,400],"#12383186",{pitch:12+v.i*3,angle:v.top*.63,width:2.6});
      });
    }
    for(const [i,fn] of [f,h].entries()){
      const pts=pieces(g,fn)[0];
      line(ctx,pts,"#102d32",9);
      line(ctx,pts,inks[i],4.7,i?[10,6]:[]);
    }
    for(const x of cuts)dot(ctx,...g.point(x,f(x)),6,"#fff9e6","#1a3230",3);
    for(const [i,{at:[x,y]}] of marks.entries()){
      dot(ctx,x,y,21,inks[i],"#182f31",4);
      label(ctx,i?"B":"A",x,y+1,{color:"#102b2b",weight:650,size:23});
    }
    if(meters)for(const [i,[name,v]] of [["Bilanz",system.balance],["Fläche",system.area]].entries()){
      const x=380+(i?129:-129);
      box(ctx,x-117,335,234,50,"#0a2833eb",14);
      label(ctx,name+"  ≈  "+decimal(v,2),x,360,{size:25,color:"#fff1ca",max:208});
    }
  };
}
