import { label,line,box,group } from "./draw.js";
import { superscript } from "../models/decades.js";

// The comma does not move. Only significant digits travel between places.
// A fractional shift is an intermediate position on the way to an integer.
export function places(ctx,p,q,shift,{first=0,last=-6,cx=380,y=173,w=96,hot,headers=true}={}){
  const cell=n=>cx+((first+last)/2-n)*w;
  const ex=q.exponent+shift;
  for(let n=first;n>=last;n--){
    const x=cell(n);
    const marked=hot===n;
    box(ctx,x-w/2+3,y-51,w-6,102,marked?p.glow:p.soft,10);
    if(headers)label(ctx,"10"+superscript(n),x,y-83,{color:marked?p.mark:p.ink,size:Math.min(w*.45,29)});
    const visibility=Math.max(0,Math.min(1,n<=0?n-ex:0),Math.min(1,n>=0?ex-q.digits.length+1-n:0));
    if(visibility>0)group(ctx,{opacity:visibility},()=>{
      label(ctx,"0",x,y+3,{size:Math.min(w*.78,53),color:p.ink,weight:400});
    });
  }
  if(q.value.n<0n)label(ctx,"−",cell(Math.max(0,ex))-.63*w,y,{color:p.ink,size:w*.45});
  for(const [j,d] of [...q.digits].entries()){
    const x=cell(ex-j);
    if(x>=cell(first)-w*.25&&x<=cell(last)+w*.25)
      label(ctx,d,x,y+3,{size:Math.min(w*.78,56),color:j===0?p.mark:p.other,weight:620});
  }
  if(first>=0&&last<0){
    const x=cell(0)+w/2;
    line(ctx,[[x,y+42],[x-8,y+62]],p.ink,6);
  }
  return cell;
}
export function normalizedText(q,shift=0){
  return q.coefficient+" · 10"+superscript(q.exponent+shift);
}
