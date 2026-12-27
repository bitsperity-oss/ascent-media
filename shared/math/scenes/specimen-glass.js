import { terrarium } from "../material/terrarium.js";
import { unfurl } from "../material/unfurl.js";
import { group,dot,line,label,box } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { decimal } from "../view/plot.js";

// The centre frond is straight. Its tip and ruler share the exact same
// height function. Curled side fronds describe a plant, never a measurement.
export function specimenGlass({scale=91,baseline=318,seed=213}={}){
  const dome=terrarium(seed),height=v=>baseline-scale*v;
  function plant(ctx,x,L,shade,index){
    const y=baseline;
    const r=shade?84:110;
    dot(ctx,x,y-L*.68,r,gradient(ctx.createRadialGradient(x,y-L*.68,2,x,y-L*.68,r),
      shade?"#8adbfa33":"#eeee7a5a","#ffffff00"));
    group(ctx,{opacity:shade?.55:1},()=>{
      for(const d of [-1,1]){
        unfurl(ctx,{x:x+d*4,y,length:L*(.58+d*.064),lean:d*.34,bend:d*.21,stage:Math.min(1,.44+L/445),
          seed:331+index+d,tint:0});
      }
      unfurl(ctx,{x,y,length:L,lean:0,bend:0,stage:1,seed:412+index,tint:shade?1:2});
    });
    if(shade)line(ctx,[[x,y],[x,y-L]],"#c0e8dfb0",1.3,[5,4]);
  }
  function paint(ctx,items,{light=1,mist=.36}={}){
    const slots=[208,353,506];
    if(!items.length||items.length>slots.length||items.some(s=>!(s.height>0&&s.height<=2.86)))
      throw RangeError("Ein bis drei Farnhöhen unter Glas erwartet");
    const filled=slots.slice(3-items.length);
    dome(ctx,{light,mist},()=>{
      for(let j=1;j<=2;j++){
        line(ctx,[[150,height(j)],[607,height(j)]],"#faffd972",1.5,[4,6]);
      }
      for(const [i,s] of items.entries())plant(ctx,filled[i],scale*s.height,i<items.length-1,i);
      for(const [i,s] of items.entries()){
        const x=filled[i],y=height(s.height),ink=i===items.length-1?"#ffed97":"#daf5ee";
        line(ctx,[[x-31,y],[x+31,y]],ink,2.1);
        dot(ctx,x,y,5.5,ink,"#163938",2);
      }
    });
    for(const [i,s] of items.entries()){
      const x=filled[i],focus=i===items.length-1,ink=focus?"#ffdf84":"#def5ed";
      box(ctx,x-62,330,124,62,"#102d2ff5",11,ink);
      label(ctx,s.label,x,347,{size:20,color:ink,max:115,weight:600});
      label(ctx,s.text??decimal(s.height,4),x,374,{size:24,color:ink,max:115,weight:600});
    }
    const a=604;
    box(ctx,a-13,74,63,255,"#173130dc",14,"#d8b576");
    for(let i=0;i<=25;i++){
      const y=height(i*.1);
      line(ctx,[[a-7,y],[a+(i%5===0?12:3),y]],"#ffe6ab",i%5===0?2.3:1.2);
      if(i%10===0)label(ctx,String(i/10),a+27,y,{size:21,color:"#fff0c1"});
    }
  }
  return {paint,height};
}
