import { box,line,group,dot } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { shadow } from "./bench.js";

// A straight sided glass, in elevation. Values refer to the central
// liquid level. Rim highlights, meniscus and handle add no capacity.
export function juiceGlass(ctx,x,y,{w,h,amount=0,steps=0,sub=1,reveal=0,handle=false,lifted=false,juice="apple"}){
  if(!(amount>=0&&amount<=1&&w>0&&h>0))throw RangeError("Füllstand prüfen");
  const a=x-w/2,b=x+w/2,top=y-h,level=y-h*amount;
  const dark="#244240",cream="#ffffe9";
  if(!lifted)shadow(ctx,x+5,y+7,w*.83,12);
  if(handle){
    const grip=[[b-4,top+11],[b+29,top+11],[b+43,top+27],[b+43,y-39],[b+25,y-18],[b-3,y-18]];
    line(ctx,grip,dark,17);line(ctx,grip,"#b6d2c1",13);line(ctx,grip,cream,4);
  }
  box(ctx,a-3,top,w+6,h+6,gradient(ctx.createLinearGradient(a,top,b,y),"#a1c9bfdd","#fff9d6d4","#d0ddd4bc","#93b7aadd"),6,dark);
  if(amount>0){
    const tones=juice==="apple"?["#a84e19","#ffc64f","#ffe58c","#eba32a","#b34e0b"]:
      ["#74302c","#bf4e42","#e58250","#b84123","#692935"];
    box(ctx,a,level,w,y-level,gradient(ctx.createLinearGradient(a,0,b,0),...tones),1);
    line(ctx,[[a,level],[b,level]],tones[0],2.7);
    line(ctx,[[a+2,level+1.3],[b-2,level+1.3]],"#fff2ac",1.3);
    if(y-level>14)for(let k=0;k<8;k++){
      const left=a+w*(.1+(.43*k%1)*.8);
      dot(ctx,left,level+(y-level)*(.1+.8*(.297*k%1)),1.6,"#fff4c087");
    }
  }
  line(ctx,[[a+1,top],[a+1,y],[b-1,y],[b-1,top]],dark,2.4);
  line(ctx,[[a+6,top+5],[a+6,y-7]],"#ffffffb5",3.3);
  line(ctx,[[b-6,top+6],[b-6,y-8]],"#fffef788",1.7);
  for(let i=1;i<steps*sub;i++){
    const big=i%sub===0;
    group(ctx,{opacity:big?1:reveal},()=>{
      const v=y-h*i/(steps*sub);
      line(ctx,[[a+1,v],[b-1,v]],dark,big?2.3:1.75,big?[]:[4,3]);
    });
  }
  line(ctx,[[a-5,top],[b+5,top]],dark,5);
  line(ctx,[[a-5,top-1],[b+5,top-1]],cream,2.3);
  return level;
}

export function spout(ctx,x,y,open){
  box(ctx,x-8,y,16,19,gradient(ctx.createLinearGradient(x-8,0,x+8,0),"#644421","#eaba5e","#fff1a7","#72411d"),2,"#543917");
  dot(ctx,x,y+7,7.5,"#385f55","#fee7aa",1.5);
  group(ctx,{x,y:y+7,angle:open*Math.PI/2},()=>line(ctx,[[-10,0],[10,0]],"#ffda89",4.1));
}
