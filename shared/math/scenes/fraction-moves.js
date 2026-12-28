import { sharedUnit } from "../models/shared-unit.js";
import { equalParts } from "../models/equal-parts.js";
import { unfold } from "./unfold.js";
import { label,box,line,group,arrow } from "../view/draw.js";
import { notation,frac } from "../view/notation.js";
import { clamp,mix } from "../core/numbers.js";

// A length travels as a single piece. The new partition can be
// requested independently of the direction of travel. For subtraction
// the second piece ends on the right boundary of the first.
export function fractionMove(first,last,{subtract=false,alt,explain,start,finish}={}){
  const pair=sharedUnit([first,last]),[a,b]=pair.counts,{n}=pair;
  if((subtract&&a<b)||n>72||Math.max(a,b)>2*n)throw RangeError("Strecke und Einteilung prüfen");
  const count=a+(subtract?-b:b),end=equalParts(count,n),sign=subtract?"−":"+";
  const length=Math.ceil(Math.max(a,b,count)/n)||1;
  const x=58,to=702,step=(to-x)/(length*n),at=i=>x+i*step;
  const scale=frac(String(end.ratio.n),String(end.ratio.d));
  return unfold({alt,explain,body:267,foot:111,develop:3.2,
    start:start??[frac(...first),sign,frac(...last)],
    finish:finish??[frac(a,n),sign,frac(b,n),"=",end.ratio.d===1n?String(end.ratio.n):scale],
    draw({ctx,p,progress,done}){
      const cut=clamp(3*progress),slide=clamp(3*progress-1),join=clamp(3*progress-2);
      const u=mix(0,subtract?a-b:a,slide),top=96,bottom=mix(196,subtract?165:top,join);
      for(let j=0;j<=length;j++){
        const px=at(j*n);
        line(ctx,[[px,50],[px,230]],p.ink,2.4,[4,6]);
        label(ctx,j,px,26,{color:p.ink,size:30});
      }
      function bar(left,k,y,ticks,ink){
        if(!k)return;
        box(ctx,at(left),y-23,k*step,46,ink,3,p.ink);
        for(let i=1;i<k;i++){
          const px=at(left+i);
          group(ctx,{opacity:i%ticks===0?1:cut},()=>line(ctx,[[px,y-21],[px,y+21]],"#fff2d6",i%ticks===0?3.5:1.9));
        }
      }
      bar(0,a,top,n/first[1],"#1b6354");
      bar(u,b,bottom,n/last[1],"#aa5027");
      if(done){
        const y=subtract?228:168;
        if(count>0)arrow(ctx,[x,y],[at(count),y],p.mark,4,Math.min(14,step*count*.42));
        line(ctx,[[at(count),top+25],[at(count),y+9]],p.ink,2);
        if(!subtract)notation(ctx,p,frac(count,n),380,218,{size:35,width:132,height:78});
      }
    }});
}
