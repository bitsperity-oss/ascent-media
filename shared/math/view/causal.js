import { arrow,box,label } from "./draw.js";

// Proposed mechanisms, never inferred automatically from the points.
export function causes(ctx,p,[left,right],{direction=0,common="",progress=1}={}){
  const node=(x,y,text,ink)=>{
    box(ctx,x-133,y-44,266,88,ink,25);
    label(ctx,text,x,y,{color:p.paper,size:33,max:243});
  };
  node(178,281,left,p.other);node(582,281,right,p.mark);
  if(direction){
    const u=direction>0?316:444;
    arrow(ctx,[u,281],[u+128*Math.sign(direction)*progress,281],p.ink,5,20);
  }
  if(common){
    node(380,84,common,p.ink);
    for(const s of [-1,1])arrow(ctx,[380+s*51,134],[380+s*(51+106*progress),134+98*progress],p.ink,5,19);
  }
}
