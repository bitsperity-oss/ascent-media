import { slat } from "../material/slat.js";
import { group,label,line } from "./draw.js";
import { clamp } from "../core/numbers.js";

// The columns denote terms, not lengths. The same shift also works with
// differences f(k) - f(k+1) and finite telescoping integral sums.
export function cancellation(ctx,p,terms,{names=["S","qS"],copy=1,shift=1,cross=1,
  example="",result="",width=590}={}){
  if(terms.length<2||terms.length>8)throw RangeError("Zwei bis acht Spalten erwartet");
  const unit=width/terms.length,left=722-width,at=i=>left+unit*(i+.5);
  label(ctx,example,380,43,{size:31,color:p.ink,max:688});
  for(let j=0;j<2;j++){
    const y=118+j*106;
    group(ctx,{opacity:j?copy:1},()=>{
      label(ctx,(j?"− ":"")+names[j],left-15,y,{size:30,max:left-35,align:"right",color:p.ink});
      for(let i=0;i<terms.length-1;i++){
        const k=i+j,edge=k===0||k===terms.length-1;
        const cut=edge?0:clamp(cross*(terms.length-2)-(k-1));
        slat(ctx,at(i+j*shift),y,terms[k],{w:unit-9,h:72,seed:281+k,size:35,
          tint:edge?"#fff1a1":"#fff7dd",cut});
      }
    });
  }
  group(ctx,{opacity:cross},()=>{
    line(ctx,[[37,286],[724,286]],p.ink,2.4);
    label(ctx,result,380,342,{color:p.mark,max:682,size:36,face:"Fraunces"});
  });
}
