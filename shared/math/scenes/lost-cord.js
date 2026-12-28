import { recoverWhole } from "../models/equal-parts.js";
import { hemp } from "../material/hemp.js";
import { fieldBook } from "../material/field-book.js";
import { spanMark } from "../view/marks.js";
import { label,box,line,group } from "../view/draw.js";
import { mix } from "../core/numbers.js";

export function lostCord(known,count,parts){
  const q=recoverWhole(known,count,parts);
  if(count>=parts||parts>8)throw RangeError("Das Seil braucht einen Rest");
  const book=fieldBook({seed:853});
  const total=q.unit.number(),rest=total-known;
  const cm=n=>n+" cm";
  return {requireAnswer:true,duration:5,paper:"linen",
    alt:"Ein Stück Seil ist "+cm(known)+" lang. Es sind "+count+"/"+parts+" der ursprünglichen Länge.",
    explain:"Ein Teil ist "+cm(q.piece.number())+" lang. Alle "+parts+" zusammen sind "+cm(total)+", die fehlenden "+(parts-count)+" Teile messen zusammen "+cm(rest)+".",
    paint({ctx,p,m,model}){
      book(ctx);
      const u=model.show?m.range(.1,1.3):0;
      const length=483,unit=length/parts;
      const x=mix(406-unit*count/2,165,u);
      const a=i=>x+i*unit,y=187;
      const section=(i,opacity)=>{
        group(ctx,{opacity},()=>{
          hemp(ctx,t=>[a(i+t),y],{width:24,count:Math.round(unit/8)});
          if(i>=count)box(ctx,a(i),y-13,unit,26,"#e0af66ab");
        });
      };
      for(let i=0;i<parts;i++){
        const f=i<count?1:model.show?m.stagger(i-count,.46,1.7,.45):0;
        section(i,f);
        if(i>0&&u===1&&f===1)line(ctx,[[a(i),y-23],[a(i),y+23]],p.ink,3.8);
      }
      spanMark(ctx,p,a(0),a(count),147,cm(known),{above:true});
      if(!u)label(ctx,count+"/"+parts+" der ganzen Länge",410,268,{color:p.ink,size:35,max:445});
      if(u===1)spanMark(ctx,p,a(0),a(1),217,cm(q.piece.number()),{size:28,max:unit+4});
      if(m.t>=3.3&&model.show){
        spanMark(ctx,p,a(count),a(parts),147,cm(rest),{above:true,color:p.mark});
        spanMark(ctx,p,a(0),a(parts),283,cm(total),{size:36});
      }
    }};
}
