import { ceramic } from "../material/mosaic.js";
import { group,polygon } from "./draw.js";
import { orbit } from "./solid.js";
import { gnomon,staircase } from "../models/figurate.js";

// Draw a full triangle as one rigid group, with its origin at the
// centre of the eventual (n+1)-by-n rectangle. A half turn around this
// origin puts every cell of a copy in its complementary position.
export function stairTiles(ctx,n,{x=380,y=200,unit=47,angle=0,mode="pearl",
  opacity=1,visible=()=>1}={}){
  group(ctx,{x,y,angle,opacity},()=>{
    for(const [i,j] of staircase(n)){
      const u=(i-(n+1)/2)*unit,v=(j-n/2)*unit;
      group(ctx,{x:u,y:v,opacity:visible(i,j)},()=>ceramic(ctx,[[0,0],[unit,0],[unit,unit],[0,unit]],
        {mode:typeof mode==="function"?mode(i,j):mode,shadow:0,seam:1.55}));
    }
  });
}

const colors=["pearl","blue","amber","jade"];
export function tessera(ctx,c,i,j,{z=0,d=.14,mode="pearl",opacity=1,shadow=true}={}){
  const face=h=>[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([x,y])=>c.project([x,y,h]));
  const top=face(z+d),base=face(z);
  group(ctx,{opacity},()=>{
    if(shadow)group(ctx,{x:6+z*8,y:5+z*7},()=>polygon(ctx,face(0),"#1e120d69"));
    for(let k=0;k<4;k++){
      const l=(k+1)%4,[u,v]=top[k],[x,y]=top[l];
      if((x-u)*(base[k][1]-v)-(y-v)*(base[k][0]-u)>0)
        polygon(ctx,[top[k],top[l],base[l],base[k]],k%2?"#7d4429":"#b47346","#4c3019",1.3);
    }
    ceramic(ctx,top,{mode,seam:1.55,shadow:0,edge:"#593821"});
  });
}
export function growSquare(ctx,n,{scale=52,pitch=Math.PI/2,yaw=0,center=[380,200],size=n,
    placed=()=>1,color=k=>colors[(k-1)%4]}={}){
  const c=orbit({pitch,yaw,center,scale,target:[size/2,size/2,.08]});
  const tiles=[];
  for(let k=1;k<=n;k++){
    for(const [j,[x,y]] of gnomon(k).entries()){
      const phase=placed(k,j);
      if(phase<=0)continue;
      const z=1.5*(1-phase)**2;
      tiles.push({x,y,z,mode:color(k,j),opacity:Math.min(1,phase*4),depth:c.depth([x+.5,y+.5,z])});
    }
  }
  for(const tile of tiles.sort((a,b)=>a.depth-b.depth))
    tessera(ctx,c,tile.x,tile.y,{...tile,shadow:pitch<1.52});
  return c;
}
