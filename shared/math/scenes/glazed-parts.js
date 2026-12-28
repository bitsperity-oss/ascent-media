import { ceramic,moss } from "../material/mosaic.js";
import { group,label } from "../view/draw.js";
import { unfold } from "./unfold.js";

// A rigid rectangular dissection. The same scale applies to both
// directions. A label can describe a symbolic length rather than the
// illustrative positive value that gives the plate its proportions.
export function glazedParts(columns,rows,{widths=columns,heights=rows,areas,covered=false,alt,explain,start,finish,seed=116}){
  if(![columns,rows].every(q=>q.length&&q.length<=3&&q.every(n=>n>0&&Number.isFinite(n)))||
    widths.length!==columns.length||heights.length!==rows.length||
    areas&&(areas.length!==rows.length||areas.some(r=>r.length!==columns.length)))throw RangeError("Teilflächen prüfen");
  const sum=q=>q.reduce((s,n)=>s+n,0),w=sum(columns),h=sum(rows);
  const s=Math.min(480/w,221/h);
  if(s*Math.min(...columns,...rows)<40)throw RangeError("Teilflächen für die Beschriftung zu klein");
  let ground;
  return unfold({paper:"dusk",body:333,start,finish,alt,explain,
    draw({ctx,p,progress,done,h:body}){
      ground??=moss(seed);
      group(ctx,{},()=>{
        ctx.beginPath();ctx.rect(0,0,760,body);ctx.clip();ground(ctx);
      });
      const gap=progress*24;
      const left=400-(w*s+(columns.length-1)*gap)/2,top=185-(h*s+(rows.length-1)*gap)/2;
      for(const [j,r] of rows.entries())for(const [i,c] of columns.entries()){
        const x=left+s*sum(columns.slice(0,i))+gap*i,y=top+s*sum(rows.slice(0,j))+gap*j;
        const u=x+c*s,v=y+r*s;
        ceramic(ctx,[[x,y],[u,y],[u,v],[x,v]],{mode:["pearl","blue","amber","jade"][(i+j)%4],shadow:5});
        const text={size:32,weight:570,color:p.ink,halo:"#133637"};
        if(!j&&(!covered||done))label(ctx,widths[i],(x+u)/2,y-30,{...text,max:c*s-6});
        if(!i&&(!covered||done))label(ctx,heights[j],x-24,(y+v)/2,{...text,max:85,align:"right"});
        if(done)label(ctx,areas?.[j]?.[i]??c*r,(x+u)/2,(y+v)/2,
          {size:36,weight:600,face:"Fraunces",color:"#14352c",halo:"#fff5d5",haloWidth:5,max:c*s-12});
      }
    }});
}
