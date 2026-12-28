import { label,box,line,polygon,dot,group } from "../view/draw.js";
import { wovenScale } from "../view/woven-scale.js";
import { boards } from "../material/jetty.js";
import { alignedGrid } from "../models/aligned-grid.js";

// The wood is fixed. Each pin is an old mark projected vertically
// onto the new grid. Filled circles meet a grid line, open diamonds miss.
export function gauge(){
  const width=624,x=68;
  const plate=boards(668,91,{planks:1,seed:775});
  return (ctx,p,a,b,n,{reveal=1,words=true}={})=>{
    const g=alignedGrid(a,b,n);
    plate(ctx,46,155);
    group(ctx,{opacity:reveal},()=>{
      for(let j=0;j<=n;j++){
        const u=x+j*width/n;
        line(ctx,[[u,158],[u,243]],"#522e16",j===0||j===n?4:2.6);
        line(ctx,[[u+2,158],[u+2,243]],"#fff2b9bc",1.3);
      }
    });
    for(const [k,r] of [g.first,g.second].entries()){
      const y=k?298:63,t=k?246:154;
      const ink=k?"#a64221":"#196454";
      if(words)label(ctx,r.d+" gleiche Teile",380,k?368:34,{size:31,color:p.ink});
      wovenScale(ctx,p,x,y,width,39,{parts:r.d,ink});
      for(const mark of r.marks){
        const u=x+mark.ratio*width,v=t+(k?20:-20);
        line(ctx,[[u,k?y:y+39],[u,t]],p.ink,2.7,[5,6]);
        if(mark.j===0||mark.j===r.d)continue;
        group(ctx,{opacity:reveal},()=>{
          if(mark.hit)dot(ctx,u,v,10,"#155746",p.ink,2.4);
          else polygon(ctx,[[u,v-12],[u+12,v],[u,v+12],[u-12,v]],p.paper,"#9d2d18",4);
        });
      }
    }
    return g;
  };
}
