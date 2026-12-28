import { growSquare } from "../view/figurate.js";
import { gnomon } from "../models/figurate.js";
import { label,box } from "../view/draw.js";
import { layer } from "../view/surface.js";
import { clamp } from "../core/numbers.js";

// The unfilled outline is part of the task. The gold border only appears
// after a correct response. Its corner is visited exactly once.
export function squareBorder(n,{first=5*Math.floor((n-1)/5)+1,rows=5,blank=[n]}={}){
  const count=gnomon(n).length,unit=320/n;
  let cache;
  return {duration:4.7,requireAnswer:true,paper:"linen",
    alt:"Ein Quadrat mit Seite "+(n-1)+" soll auf "+n+" wachsen. Oben und rechts ist Platz für einen neuen Rand. "+
      Array.from({length:rows},(_,j)=>first+j).map(k=>k+" zum Quadrat "+(blank.includes(k)?"gesucht":"ist "+k*k)).join(". "),
    explain:"Aus "+(n-1)**2+" Plättchen werden "+n*n+". Der Rand hat "+n+" oben und "+(n-1)+" weitere rechts.",
    paint({ctx,p,m,model}){
      cache??=layer(368,368,g=>{
        for(const [a,b] of gnomon(n))box(g,24+a*unit,344-(b+1)*unit,unit,unit,"#f7e9bf",0,"#a28856");
        growSquare(g,n-1,{scale:unit,size:n,center:[184,184],color:k=>k%2?"blue":"jade"});
      },1.65);
      ctx.drawImage(cache,19,3,368,368);
      const built=count*m.range(.22,2.77);
      if(built>0)growSquare(ctx,n,{scale:unit,center:[203,187],color:()=>"amber",
        placed:(k,j)=>k===n?clamp(built-j):0});
      const show=model.show&&built===count;
      const title=show?(n-1)**2+" + "+count+" = "+n*n:(n-1)+"² → "+n+"²";
      label(ctx,title,553,51,{size:35,color:p.ink,max:346,weight:580});
      for(let j=0;j<rows;j++){
        const k=first+j,y=222+53*(j-(rows-1)/2);
        const focus=blank.includes(k);
        if(focus)box(ctx,406,y-24,302,47,p.glow,7);
        label(ctx,k+"²",483,y,{color:p.ink,size:36});
        label(ctx,"=",551,y,{color:p.ink,size:35});
        label(ctx,focus&&!show?"?":k*k,631,y,{color:focus?p.mark:p.ink,size:36,weight:580});
      }
    }};
}
