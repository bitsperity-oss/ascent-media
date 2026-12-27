import { line,group,dot,box } from "../view/draw.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { wood } from "./wood.js";

// Draw a twisted cable at material coordinates. Adjacent ribs stay
// attached to the same part of the cable as its curvature changes.
export function hemp(ctx,at,{width=10,count=108}={}){
  const pts=Array.from({length:count+1},(_,i)=>at(i/count));
  line(ctx,pts,"#4f2b1d",width+3);
  line(ctx,pts,"#df9952",width);
  line(ctx,pts,"#ffdf95",width*.52);
  for(let i=0;i<count;i++){
    const [x,y]=pts[i],[a,b]=pts[i+1];
    const l=Math.hypot(a-x,b-y);
    if(l<1e-6)continue;
    const dx=(b-y)/l*width*.43,dy=(x-a)/l*width*.43;
    line(ctx,[[x+dx,y+dy],[a-dx,b-dy]],"#683512b3",1.5);
    line(ctx,[[x+dx+1.6,y+dy],[a-dx+1.6,b-dy]],"#fff2bc9e",1.6);
  }
  return pts;
}
export function stanchions(seed=718){
  const plank=layer(210,30,g=>wood(g,210,30,seed),1.6);
  return (ctx,base,anchor,{w=26}={})=>{
    const [x,y]=anchor,h=base[1]-y;
    group(ctx,{x,y},()=>{
      group(ctx,{x:-w/2,y:h,angle:-Math.PI/2},()=>{
        ctx.drawImage(plank,0,0,h+31,w);
        box(ctx,0,0,h+31,w,gradient(ctx.createLinearGradient(0,0,0,w),"#341c1b6b","#fff3cc33","#552c18a6"),1,"#61361f");
      });
      ellipse(ctx,0,-31,w/2,w/6);ctx.fillStyle="#f5cb91";ctx.fill();
      for(const dy of [-13,-7,7,13]){
        box(ctx,-w*.58,dy-2.8,w*1.16,5.6,"#ecb866",2,"#733d1b");
      }
      dot(ctx,0,0,7,"#232e2e","#eddb9b",2.4);
    });
  };
}
