import { gradient } from "./surface.js";
import { group,dot,line,label,box } from "./draw.js";
import { decimal } from "./plot.js";
import { closeUp } from "../models/close-up.js";

// The inset is a new drawing in world coordinates. Only the optics and
// the engraved scale live in screen coordinates. No bitmap enlargement.
export function fieldGlass(ctx,center,unit,render,{x=573,y=189,r=155,measure=true,
  cross=true,format=n=>decimal(n,6)+" m"}={}){
  const g=closeUp(center,unit,[x-r,y-r,2*r,2*r]);
  const brass=gradient(ctx.createLinearGradient(x-r,y-r,x+r,y+r),
    "#774520","#f4cd76","#fff9cc","#865120","#5d3618","#f4c975","#7e4c20");
  dot(ctx,x+5,y+10,r+14,"#170e0963");
  dot(ctx,x,y,r+15,brass,"#482c1b",2);
  dot(ctx,x,y,r+5,"#402d1f","#ffdda1",2);
  for(let i=0;i<60;i++){
    const a=2*Math.PI*i/60;
    const at=v=>[x+Math.cos(a)*v,y+Math.sin(a)*v];
    line(ctx,[at(r+7),at(r+(i%5?10:13))],"#5c361c",1.3);
  }
  group(ctx,{},()=>{
    dot(ctx,x,y,r,"#fff8dc");ctx.clip();
    render(g);
    dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x,y,r*.76,x,y,r),"#fff0c000","#54260012","#160b053c"));
    if(cross){
      for(const [a,b] of [[0,1],[1,0]])for(const s of [-1,1]){
        const point=t=>[x+s*t*a,y+s*t*b];
        line(ctx,[point(9),point(32)],"#102622",4);
        line(ctx,[point(9),point(32)],"#ffefb9",1.8);
      }
      dot(ctx,x,y,5,"#fff1c1","#2e251a",2.4);
    }
    if(measure){
      const max=1.02*r/unit,base=10**Math.floor(Math.log10(max));
      const length=(max>=5*base?5:max>=2*base?2:1)*base;
      const half=length*unit/2,b=y+.57*r;
      box(ctx,x-.61*r,b-22,1.22*r,61,"#102323d4",9);
      line(ctx,[[x-half,b-7],[x-half,b],[x+half,b],[x+half,b-7]],"#fff2d6",2.4);
      label(ctx,format(length),x,b+21,{color:"#fff7d9",size:21,max:1.04*r});
    }
  });
  return g;
}
