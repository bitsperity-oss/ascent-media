import { clamp,mix } from "../core/numbers.js";
import { arrow,box,dot,group,label,line } from "./draw.js";
import { haloLabel } from "./halo.js";

// Keep the scale fixed while intervals shrink. A point close to both
// endpoints can still have a large value on a steep graph, so every
// horizontal length here represents an x-distance, not a residual.
export function bracketLadder(ctx,p,brackets,{count=brackets.length-1,root,center=false,showBound=false,
  from=0,left=85,right=677,top=69,bottom=307,format=x=>String(x).replace("-","−")}={}){
  const first=brackets[0];
  if(!first?.width.n||!Number.isFinite(count)||count<0||count>brackets.length-1)
    throw RangeError("Intervallschachtelung prüfen.");
  const x=v=>mix(left,right,v.sub(first.a.x).div(first.width).number());
  const scale=(right-left)/first.width.number();
  const y=i=>mix(top,bottom,i/Math.max(1,brackets.length-1));
  for(const z of [first.a,first.b]){
    line(ctx,[[x(z.x),top-12],[x(z.x),bottom+10]],p.grid,2);
    label(ctx,format(z.x),x(z.x),top-38,{color:p.ink,size:25,weight:600});
  }
  if(root!==undefined){
    const u=left+scale*(root-first.a.x.number());
    line(ctx,[[u,top-22],[u,bottom+24]],p.mark,2.4,[6,7]);
    haloLabel(ctx,p,"ξ",u,top-37,{size:31,color:p.mark});
  }
  const ends=({a,b})=>[x(a.x),x(b.x)];
  for(let i=0;i<=Math.ceil(count);i++){
    const row=brackets[i],old=brackets[Math.max(0,i-1)],f=clamp(count+1-i);
    const v=y(i),[l,r]=ends(row),[a,b]=ends(old);
    group(ctx,{opacity:f},()=>{
      if(i){
        const d=y(i-1);
        for(const z of [l,r])line(ctx,[[z,d+9],[z,v-9]],p.ink+"66",1.9,[5,6]);
      }
      label(ctx,String(from+i),33,v,{color:p.ink,size:25,weight:600});
      const u=mix(a,l,f),w=mix(b,r,f);
      if(w>u)box(ctx,u,v-10,w-u,20,p.other+"3b",4);
      line(ctx,[[u,v],[w,v]],p.other,4.7);
      if(!row.root){
        for(const [j,z] of [u,w].entries()){
          dot(ctx,z,v,7.5,p.other,p.paper,2.3);
          haloLabel(ctx,p,(j?row.b:row.a).y.n>0n?"+":"−",z+(j?23:-23),v,{size:27,color:p.ink});
        }
      }else dot(ctx,u,v,10,p.glow,p.ink,3.2);
      if(center)dot(ctx,(u+w)/2,v,5,p.mark,p.paper,1.8);
    });
  }
  const i=Math.floor(count),[a,b]=ends(brackets[i]),mid=(a+b)/2;
  if(showBound&&a<b){
    const v=y(i)+35;
    line(ctx,[[mid,y(i)],[mid,v+6]],p.mark,2.2);
    for(const z of [a,b])arrow(ctx,[mid,v],[z,v],p.mark,2.9,10);
  }
  return {a,b,mid,y:y(i),x};
}
