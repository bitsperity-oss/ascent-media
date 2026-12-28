import { lilyPond,boards } from "./jetty.js";
import { group,box,line,polygon,dot } from "../view/draw.js";
import { gradient } from "../view/surface.js";

// Both long edges run from the same origin to the same endpoint. Keep
// notch tips, tracks, tools and the camera in board coordinates.
export function measuringPier({seed=673,planks=1}={}){
  const water=lilyPond(seed),length=624,wood=boards(length,134,{planks,seed:seed+7,stain:"#edb6621a"});
  const x=t=>68+length*t,top=133,bottom=267;
  const draw=(ctx,time,{scale=1,center=380}={},onBoard)=>{
    group(ctx,{x:380-scale*center,y:200-scale*200,sx:scale},()=>{
      water(ctx,time);
      box(ctx,70,top+15,length,140,"#08181dc2",5);
      box(ctx,68,top+6,length,135,gradient(ctx.createLinearGradient(68,top,692,bottom),"#6a3915","#774827","#562c0e"),4,"#371905");
      wood(ctx,68,top);
      for(const u of [0,1]){
        for(const y of [145,255]){
          const a=u?680:80;
          dot(ctx,a,y,4.6,"#633519");
          dot(ctx,a-.8,y-.8,4,"#b49b66","#dec787",.8);
          line(ctx,[[a-2.2,y+.6],[a+.9,y-2.4]],"#533725",1.3);
        }
      }
      onBoard?.();
    });
  };
  function kerf(ctx,t,{upper=true,width=5,depth=16,ink="#51280f"}={}){
    const y=upper?top:bottom,u=x(t),tip=y+(upper?depth:-depth);
    polygon(ctx,[[u-width,y],[u,tip],[u+width,y]],ink);
    line(ctx,[[u,tip],[u+width,y]],"#fff2c4",1.15);
  }
  return {x,length,top,bottom,draw,kerf};
}
