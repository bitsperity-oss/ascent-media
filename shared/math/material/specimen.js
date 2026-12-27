import { gradient } from "../view/surface.js";
import { group,line,polygon } from "../view/draw.js";

export function specimen(ctx,x,y,r,{red=false,teeth=false,angle=-.6}={}){
  group(ctx,{x,y,sx:r/50,angle},()=>{
    const outline=[];
    const width=t=>29*Math.sin(Math.PI*t)**.77*(1.15-.3*t);
    const n=teeth?16:56;
    for(const dir of [-1,1])for(let i=0;i<=n;i++){
      const t=dir===1?1-i/n:i/n;
      outline.push([t*100-50,dir*width(t)*(teeth&&i%2?.62:1)]);
    }
    const ink=red?"#742110":"#244731";
    const fill=gradient(ctx.createLinearGradient(-40,33,12,-32),...(red?
      ["#a12013","#cd391c","#ff7138","#ffb368"]:["#215437","#4a7b3b","#79a449","#c4d45d"]));
    group(ctx,{y:4},()=>polygon(ctx,outline,"#4533154f"));
    line(ctx,[[-61,2],[-39,0]],"#684521",3.9);
    polygon(ctx,outline,fill,ink,2.1);
    line(ctx,[[-49,0],[44,0]],"#ffde8d",2.4);
    for(let i=1;i<7;i++)for(const d of [-1,1]){
      const t=i/8,u=t*100-50;
      line(ctx,[[u-11,0],[u, d*width(t)*.55]],"#ffe39bac",1.3);
    }
  });
}
