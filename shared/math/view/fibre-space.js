import { spaceFrame,origin } from "../models/space-frame.js";
import { axes3,planeGrid,vector3,spot3 } from "./space.js";
import { group,dot,line } from "./draw.js";
import { haloLabel } from "./halo.js";

// A fibre through (a,b) runs parallel to the kernel, but contains zero
// only for (a,b) = (0,0). The whole line continues beyond the window.
export function fibreSpace({center=[180,214],unit=55,yaw=.59,pitch=.54,
  box=[[-2,3],[-1.6,3],[-2.8,3]]}={}){
  const c=spaceFrame({target:origin,center,box,yaw,pitch,unit});
  function axes(ctx,p,{opacity=1,fill=p.grid}={}){
    group(ctx,{opacity},()=>{
      planeGrid(ctx,p,c,2,{fill,edge:p.grid});
      axes3(ctx,p,c,{originName:"",size:21,steps:null,axisWidth:1.9,ends:22});
    });
  }
  function fibre(ctx,p,[a,b],{t=1,ink=p.mark,name="",heights=[],dash=false,offset=[17,22]}={}){
    const base=[a,b,0],lo=[a,b,c.box[2][0]*t],hi=[a,b,c.box[2][1]*t];
    const pos=c.project(base);
    if(t>0){
      const params={ink,width:3.4,head:12,dash:dash?[6,6]:[]};
      vector3(ctx,p,c,base,hi,params);
      vector3(ctx,p,c,base,lo,params);
    }
    for(const z of heights)spot3(ctx,p,c,[a,b,z],{ink,r:6.4});
    dot(ctx,...pos,8,p.paper,ink,3.8);
    if(name)haloLabel(ctx,p,name,pos[0]+offset[0],pos[1]+offset[1],{color:ink,size:22});
  }
  function drop(ctx,p,q,{progress=1,ink=p.mark,foot=p.other,name=""}={}){
    const [x,y,z]=q,base=[x,y,0],end=[x,y,z*(1-progress)];
    line(ctx,[c.project(q),c.project(base)],ink,2.4,[6,6]);
    spot3(ctx,p,c,base,{ink:foot,r:7});
    spot3(ctx,p,c,q,{ink,r:7,name});
    if(progress>0&&progress<1)spot3(ctx,p,c,end,{ink:p.ink,r:5});
  }
  return {c,axes,fibre,drop};
}
