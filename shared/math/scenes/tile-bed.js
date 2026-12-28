import { unfold } from "./unfold.js";
import { paving } from "../view/tiling.js";
import { line,trace } from "../view/draw.js";

// Units on both axes are identical. In perimeter mode a single line
// traverses all four edges in proportion to their lengths.
export function tileBed(cols,rows,{unit="cm",perimeter=false,paper="meadow",alt,explain,start,finish,
  side=1}={}){
  if(![cols,rows,side].every(n=>Number.isSafeInteger(n)&&n>0&&n<=20)||side>Math.min(cols,rows))
    throw RangeError("Seitenlängen der Pflasterung prüfen");
  const length=2*(rows+cols),count=rows*cols;
  if(side!==1&&(!finish||!explain))throw Error("Größere Platten und Rest beschreiben");
  const measure=perimeter?"Umfang":"Fläche";
  return unfold({paper,body:291,foot:90,
    alt:alt??"Rechteck mit "+cols+" "+unit+" Breite und "+rows+" "+unit+" Höhe.",
    explain:explain??(perimeter?"Die vier Seiten sind zusammen "+length+" "+unit+" lang.":
      "Die "+rows+" Reihen enthalten je "+cols+" Quadrate mit einer Seitenlänge von 1 "+unit+"."),
    start:start??[measure,"=","?"],
    finish:finish??(perimeter?["2 · ("+cols+" + "+rows+") "+unit,"=",length+" "+unit]:
      [cols+" · "+rows+" "+unit+"²","=",count+" "+unit+"²"]),
    draw({ctx,p,w,h,progress}){
      const cell=Math.min((w-155)/cols,(h-70)/rows,102);
      const u=cols*cell,v=rows*cell,x=(w-u)/2+18,y=50+(h-v-66)/2;
      paving(ctx,p,{cols,rows,side,unit:cell,x,y,progress:perimeter?0:progress,show:progress===1});
      if(perimeter)line(ctx,trace([[x,y],[x+u,y],[x+u,y+v],[x,y+v],[x,y]],progress),p.mark,7);
    }});
}
