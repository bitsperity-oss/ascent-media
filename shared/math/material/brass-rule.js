import { gradient,layer } from "../view/surface.js";
import { group,dot,box,line,label,polygon } from "../view/draw.js";
import { grain } from "./fibre.js";
import { decimal } from "../view/plot.js";

// Fixed engraved ticks. The needle has a continuous world coordinate.
// A display value and its capture interval are explicitly separate.
export function brassRule(min,max,{width=656,major=1,minor=10,seed=51}={}){
  const n=(max-min)/major;
  if(![min,max,width,major].every(Number.isFinite)||min>=max||major<=0||width<=0||
    !Number.isInteger(min/major)||Math.abs(n-Math.round(n))>1e-8||!Number.isInteger(minor)||minor<1||n*minor>1000)
    throw RangeError("Skala prüfen");
  const x=v=>width*((v-min)/(max-min)-.5);
  const plate=layer(width+64,166,ctx=>{
    ctx.translate(32+width/2,80);
    const l=-width/2-29;
    box(ctx,l,-60,width+58,136,"#683a1e",11,"#42271b");
    box(ctx,l,-65,width+58,135,gradient(ctx.createLinearGradient(0,-64,0,66),
      "#fff1bd","#dca45d","#f0c77b","#bd783a","#edb66a"),11,"#4a2d18");
    line(ctx,[[l+6,-59],[-l-6,-59]],"#fff2d6",1.9);
    for(let i=0;i<=Math.round(n*minor);i++){
      const v=min+i*major/minor,X=x(v),big=i%minor===0;
      line(ctx,[[X,-52],[X,big?8:2*i%minor===0?-12:-30]],"#4d2a12",big?3.2:1.55);
      if(big)label(ctx,decimal(v),X,36,{size:27,color:"#342214",weight:600,max:.95*width/n});
    }
    for(const a of [-1,1]){
      const X=a*(width/2+15);
      dot(ctx,X,-30,6,"#a36a39","#624323",1.5);
      line(ctx,[[X-3,-33],[X+3,-27]],"#f9d79c",1.6);
    }
    ctx.translate(-32-width/2,-80);
    grain(ctx,11,seed,1.3);
  },1.8);
  function paint(ctx,cx,cy,value,{lo,hi,readout,ink="#ac3e21",caption,yShift=0}={}){
    group(ctx,{x:cx,y:cy},()=>{
      ctx.drawImage(plate,-width/2-32,-80,width+64,166);
      if(lo!==undefined&&hi>=lo){
        const a=x(lo),b=x(hi);
        box(ctx,a,-58,b-a,118,ink+"47");
        for(const z of [a,b])line(ctx,[[z,-65],[z,62]],ink,2.4,[5,6]);
      }
      if(value!==undefined){
        const X=x(value);
        box(ctx,X-13,-124,26,38,"#263d35",5,"#fbd596");
        polygon(ctx,[[X-17,-97],[X+17,-97],[X,-49]],ink,"#ffeab1",2.3);
        line(ctx,[[X,-46],[X,11]],ink,2.8);
        dot(ctx,X,-110,6.6,"#ffc46d","#442919",1.5);
      }
      if(readout!==undefined){
        box(ctx,-142,89+yShift,284,68,"#172f2f",11,"#eeb977");
        label(ctx,String(readout),0,123+yShift,{size:36,color:"#ffe6a4",max:259,weight:600});
      }
      if(caption)label(ctx,caption,0,-169,{size:28,color:"#fff2d1",max:width,weight:550});
    });
  }
  return {x,paint};
}
