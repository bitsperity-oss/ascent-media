import { orbit,brick,bricks } from "./solid.js";
import { group } from "./draw.js";

// Subdivision preserves one orthographic scale. A temporary gap only
// separates pieces in the exploded view. It is not part of any measurement.
export function cubeScale(ctx,p,{n=5,unit=35,center=[222,199],yaw=-.61,pitch=.47,
  subdivision=1,highlight="unit",gap=0,model=[587,199]}={}){
  if(!(n>0&&n<=12&&Number.isInteger(n)&&gap>=0&&unit>0))throw RangeError("Würfelteilung prüfen");
  const dim=n+gap*(n-1),target=[dim/2,dim/2,dim/2];
  const c=orbit({target,center,scale:unit,yaw,pitch});
  const ochre=["#9a4f24","#d78541","#ffcd77"],base=["#255c51","#478475","#b1d6ac"];
  const edge="#1b433d";
  if(subdivision<1)brick(ctx,c,[0,0,0],[n,n,n],{colors:base,edge,width:2});
  if(subdivision>0)group(ctx,{opacity:subdivision},()=>{
    const list=[];
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){
      const colored=k===n-1&&(highlight==="face"||j===0&&(highlight==="edge"||i===0));
      list.push({at:[i,j,k].map(v=>v*(1+gap)),size:[1,1,1],colors:colored?ochre:base,edge,width:1.55});
    }
    bricks(ctx,c,list);
  });
  const small=orbit({target:[.5,.5,.5],center:model,scale:unit,yaw,pitch});
  brick(ctx,small,[0,0,0],[1,1,1],{colors:ochre,edge});
}
