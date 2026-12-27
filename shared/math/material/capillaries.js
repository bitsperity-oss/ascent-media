import { gradient } from "../view/surface.js";
import { group,dot,box,line,label } from "../view/draw.js";
import { ticks } from "../models/plane.js";
import { decimal } from "../view/plot.js";

// All the columns and the average use a common affine scale. Keep the
// meniscus at y(value), including when averaging while the level changes.
export function capillaries([low,high],{view=[77,77,626,186],major=2}={}){
  const marks=ticks(low,high,major),[l,t,w,h]=view;
  if(!(low<high&&w>0&&h>0))throw RangeError("Skala prüfen");
  const y=value=>t+h*(high-value)/(high-low);
  const x=(i,n)=>l+(i+.5)*w/n;
  function paint(ctx,values,{title,legend,guide,accent="#ffb751"}={}){
    const n=values.length;
    if(!n||!values.every(v=>Number.isFinite(v)&&v>=low&&v<=high))
      throw RangeError("Eine Messung liegt außerhalb der Skala");
    const r=Math.min(w/n/4.2,13);
    if(title)label(ctx,title,l+w/2,t-48,{size:29,color:"#ffedcc",max:w+42,face:"Fraunces"});
    for(const z of marks){
      line(ctx,[[l-7,y(z)],[l+w+3,y(z)]],"#a4d3c86b",1.3,[5,6]);
      label(ctx,decimal(z),l-15,y(z),{align:"right",color:"#c8ebe3",size:21});
    }
    for(const [i,v] of values.entries())group(ctx,{x:x(i,n)},()=>{
      const base=t+h+2*r;
      const glass=gradient(ctx.createLinearGradient(-r,0,r,0),"#d2f3e6ba","#effdfc58","#122a2bb5","#3f7b7daa");
      const dye=gradient(ctx.createLinearGradient(-.64*r,0,.64*r,0),"#ff9b35","#ffce68","#d95f2a");
      box(ctx,-r,t-13,r*2,h+2*r+16,glass,r,"#c0e0cdac");
      box(ctx,-.64*r,y(v),1.28*r,base-y(v)+.55*r,dye,1.8);
      dot(ctx,0,base+1.15*r,1.49*r,"#b8461a","#c6e7dc",1.6);
      dot(ctx,-.16*r,base+.9*r,1.06*r,"#f2752a");
      dot(ctx,-.49*r,base+.43*r,.47*r,"#ffe4a3");
      line(ctx,[[-.56*r,t-5],[-.56*r,base-r]],"#fffff799",1.6);
      line(ctx,[[-.58*r,y(v)],[.58*r,y(v)]],"#fff2ad",2.4);
    });
    if(guide!==undefined){
      line(ctx,[[l-3,y(guide)],[l+w+10,y(guide)]],"#062721",6.4);
      line(ctx,[[l-3,y(guide)],[l+w+10,y(guide)]],accent,3.8);
      dot(ctx,l+w+10,y(guide),7.3,accent,"#062721",2.3);
    }
    if(legend)label(ctx,legend,380,359,{size:27,color:accent,weight:600,max:695});
  }
  return {x,y,paint};
}
