import { label,dot,line,box } from "./draw.js";
import { decimal } from "./plot.js";
import { die } from "../material/die.js";

// Plot exactly the displayed observed share after trial k, with a separate
// fixed reference line for the model. Never replace the path by a fitted curve.
export function trialPath(ctx,p,samples,count,model,{x=92,y=70,w=600,h=204,total=samples.length,marks=[total],size=23}={}){
  const pos=i=>x+w*i/total,height=v=>y+h*(1-v);
  for(const n of [0,.5,1]){
    line(ctx,[[x,height(n)],[x+w,height(n)]],p.grid,1.8);
    label(ctx,n*100+" %",x-12,height(n),{color:p.ink,size,align:"right"});
  }
  line(ctx,[[x,y],[x,y+h],[x+w,y+h]],p.ink,2.4);
  for(const i of marks){
    line(ctx,[[pos(i),y+h],[pos(i),y+h+7]],p.ink,2.4);
    label(ctx,i,pos(i),y+h+26,{size,color:p.ink});
  }
  line(ctx,[[x,height(model)],[x+w,height(model)]],p.mark,3,[10,6]);
  const pts=samples.slice(0,count).map(({i,share})=>[pos(i),height(share)]);
  if(pts.length){
    line(ctx,pts,p.other,2.3);
    dot(ctx,...pts.at(-1),6,p.other,p.paper,1.8);
  }
  return {pos,height};
}
export function throws(ctx,p,samples,{x=120,y=89,cols=6,step=102,r=34,show=samples.length,
  shade=true,labels=false}={}){
  for(const [index,{draw,hit,i}] of samples.entries()){
    if(index>=show)break;
    const u=x+index%cols*step,v=y+Math.floor(index/cols)*step;
    die(ctx,draw,u,v,r,{tone:shade&&hit?"blue":"ivory"});
    if(labels)label(ctx,i,u,v+r*1.55,{size:19,color:p.ink});
    if(shade&&hit)box(ctx,u-r*.64,v+r*1.21,r*1.28,5,p.other,2);
  }
}
export function counter(ctx,p,sample,{x=380,y=355,precision=1,ink=p.ink}={}){
  if(!sample)return;
  label(ctx,sample.hits+" von "+sample.i+"    ·    "+decimal(sample.share*100,precision)+" %",x,y,
    {size:32,face:"Fraunces",color:ink,max:674});
}
