import { seedbed } from "../material/seedbed.js";
import { box,line,group,label } from "../view/draw.js";
import { fractionMark } from "../view/marks.js";

// Crop complete columns out of the same planted bed so changing one
// boundary never resizes a square or swaps a flower on the inside.
export function bedPlan(){
  const side=40;
  const beds=[seedbed(12,3,i=>i%3<2?"pearl":"empty",{side}),seedbed(7,5,i=>i%5<3?"sky":"empty",{side,seed:103})];
  return (ctx,p,{a,b,first,last,left,right},{show=false}={})=>{
    for(const [i,q] of [first,last].entries()){
      const x=139,y=i?182:17;
      const w=(i?b:a)*side,h=q.parts*side;
      box(ctx,x-4,y-4,w+8,h+8,"#a36b3c",3,"#643d20");
      group(ctx,{x,y},()=>{
        ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();beds[i].draw(ctx);
        line(ctx,[[0,q.count*side],[w,q.count*side]],"#ffe9af",3,[7,6]);
      });
      label(ctx,i?"B":"A",37,y+h/2,{size:35,color:p.ink,weight:570});
      fractionMark(ctx,p,q.count,q.parts,93,y+h/2,{size:39,width:61});
      if(show)label(ctx,(i?right:left)+" m²",x+w+67,y+side*q.count/2,
        {color:p.ink,size:30,max:108,weight:580});
    }
  };
}
