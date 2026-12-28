import { specimen } from "../material/specimen.js";
import { fieldBook } from "../material/field-book.js";
import { line,box,label,group,dot } from "../view/draw.js";
import { notation,frac } from "../view/notation.js";
import { mix } from "../core/numbers.js";
import { equalParts } from "../models/equal-parts.js";

// Length is measured from the base of the blade to its tip. The stalk
// and decorative shadow are excluded. Both copies use one fixed zero.
export function leafScale(n,d){
  const q=equalParts(n,d,12),after=q.total.number();
  if(n>5||d>4||after>16)throw RangeError("Maßstab im Heft prüfen");
  const book=fieldBook({ruled:true}),x=178,len=224;
  const factor=d===1?n:frac(n,d);
  const title=d===1?String(n):n+"/"+d;
  return {duration:3.8,alt:"Oben das zwölf Zentimeter lange Blatt ohne Stiel. Unten eine Kopie mit dem Längenfaktor "+title+".",
    explain:"Die Kopie hat vom Stielansatz bis zur Spitze eine Länge von "+after+" cm.",
    paint({ctx,p,m,model}){
      book(ctx);
      const u=model.show?m.range(.6,2.4):0;
      const run=mix(len,len*after/12,u);
      const plant=(w,y)=>{
        if(w>0)specimen(ctx,x+w/2,y,w/2,{angle:0,teeth:true});
        line(ctx,[[x,y],[x+w,y]],"#fff2d6",2.3);
        for(const z of [x,x+w])dot(ctx,z,y,5,"#5a2410","#fff2d6",2);
      };
      for(const z of [x,x+len])line(ctx,[[z,44],[z,353]],p.ink,2.1,[4,6]);
      plant(len,103);
      label(ctx,"12 cm",576,102,{size:35,color:p.ink});
      group(ctx,{opacity:model.show?1:.14},()=>plant(run,286));
      if(!model.show)label(ctx,"?",576,286,{size:40,color:p.mark});
      if(u===1)label(ctx,after+" cm",576,286,{size:35,color:p.mark});
      box(ctx,465,155,223,88,"#fff7dd",11,p.ink);
      notation(ctx,p,[factor,"·",12,"=",u===1?after:"?"],576,199,{size:35,width:204,height:72});
    }};
}
