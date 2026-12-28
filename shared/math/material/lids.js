import { gradient,layer } from "../view/surface.js";
import { tray } from "./wood.js";
import { dot,box,group,label } from "../view/draw.js";
import { frond } from "./botany.js";
import { aperture } from "../view/aperture.js";
import { clamp } from "../core/numbers.js";

// Three measurement wells. Values are omitted from the drawing until
// their lid moves. The same renderer handles a mask or a filmed reveal.
export function lids(){
  const X=j=>150+230*j;
  const board=tray(748,388,1.8,[0,1,2].map(i=>({x:X(i)-6,y:218,rx:104,ry:104})));
  const lid=layer(232,232,ctx=>{
    const brass=gradient(ctx.createLinearGradient(10,45,210,174),"#5b3321","#ffe394","#a66322","#ffe2a0","#71371d");
    dot(ctx,116,116,108,brass,"#59321d",3);
    dot(ctx,116,116,95,gradient(ctx.createLinearGradient(60,12,175,199),"#75a496","#275555","#183c3d"),"#603317",3);
    for(const n of [84,88])dot(ctx,116,116,n,null,"#d4c784a1",1.3);
    for(let i=0;i<5;i++){
      const a=i/5*Math.PI*2;
      dot(ctx,116+Math.cos(a)*76,116+Math.sin(a)*76,3.8,brass);
    }
    frond(ctx,60,158,138,-.71,111);
    dot(ctx,117,131,32,"#0c1a17a3");
    dot(ctx,116,116,27,brass,"#402b16",3);
    dot(ctx,116,116,12,"#532b1a","#f1bd72",2);
  },1.8);
  return (ctx,rows,{unit="cm²",open=[1,1,0]}={})=>{
    ctx.drawImage(board,6,6,748,388);
    rows.forEach(([title,value],i)=>{
      const x=X(i),u=clamp(open[i]??0);
      if(u>0&&value!=null){
        dot(ctx,x,224,91,"#ffefcc","#cf964f",4);
        // No part of the hidden measurement leaks before the lid clears
        // the number. Its unit becomes visible at the same instant.
        aperture(ctx,[x-103,341-u*165,206,174],fits=>{
          if(!fits(x,213,158,46))return;
          label(ctx,value,x,213,{size:46,color:"#183831",weight:600,max:158,face:"Fraunces"});
          label(ctx,unit,x,266,{size:24,color:"#753b1b",max:132});
        });
      }
      group(ctx,{x,y:224-u*165},()=>{
        dot(ctx,4,9,108,"#30180759");
        ctx.drawImage(lid,-116,-116,232,232);
      });
      box(ctx,x-85,329,170,45,"#193a34",14);
      label(ctx,title,x,351,{size:24,color:"#fff2d6",max:145});
    });
  };
}
