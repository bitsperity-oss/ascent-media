import { unfold } from "./unfold.js";
import { strip } from "../view/amount.js";
import { brace,label,line } from "../view/draw.js";
import { frac } from "../view/notation.js";

// Refine the partition of a fixed whole. Neither the coloured region
// nor the unit stretches to suit the answer. The subdivisions can
// stand for measured lengths, portions or percentages.
export function measureStrip({parts,filled,factor=1,whole="1",part,alt,explain,
  paper="tide",start=[frac(filled,parts),"=","?"],finish=[frac(filled,parts),"=",frac(filled*factor,parts*factor)]}){
  if(![parts,filled,factor].every(n=>Number.isSafeInteger(n)&&n>0)||filled>parts||factor*parts>60)
    throw RangeError("Teilung des Streifens prüfen");
  const fine=parts*factor;
  return unfold({alt,explain,body:231,foot:118,paper,start,finish,draw({ctx,p,m,progress,done}){
    const x=62,y=83,w=636;
    const pos=strip(ctx,p,{x,y,parts,unit:w,amount:filled/parts,fine,reveal:progress,height:66});
    brace(ctx,x,x+w,y-8,-20,p.ink,2.4);
    label(ctx,whole,380,y-51,{size:31,color:p.ink,max:550});
    const end=pos(filled/parts);
    if(progress>0){
      const upto=x+(end-x)*m.range(.71,2.33);
      line(ctx,[[x,159],[upto,159]],p.mark,5);
      if(fine<=20)for(let i=0;i<filled*factor;i++){
        const a=pos((i+.5)/fine);
        if(upto>=a)line(ctx,[[a,163],[a,174]],p.mark,3);
      }
    }
    const below=typeof part==="function"?part(done):part;
    if(below)label(ctx,below,Math.max(145,(x+end)/2),202,
      {size:32,max:Math.max(244,end-x+40),color:p.mark});
  }});
}
