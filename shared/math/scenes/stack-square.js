import { orbit,brick } from "../view/solid.js";
import { group,polygon } from "../view/draw.js";
import { clamp } from "../core/numbers.js";

const tones=[
  ["#246050","#488273","#bddeae"],
  ["#96501c","#ce813d","#ffdf8a"],
  ["#375579","#5088a1","#bde3e1"]
];
// Each unit keeps identical dimensions as the camera tilts. Layers
// arrive in order, never crossing an earlier layer or a hidden cut.
export function stackSquare(ctx,{n=3,rows=n,layers=1,center=[222,210],
  pitch=Math.PI/2,yaw=0,unit=62,lift=.8,highlight=-1}={}){
  if(!Number.isInteger(n)||n<1||n>12||rows<1||rows>n||layers<1||layers>n)
    throw RangeError("Reihen und Schichten prüfen");
  const c=orbit({target:[n/2,n/2,layers/2],center,pitch,yaw,scale:unit});
  const ground=[[0,0],[n,0],[n,rows],[0,rows]].map(([i,j])=>c.project([i,j,0]));
  group(ctx,{x:6,y:9,opacity:.18},()=>polygon(ctx,ground,"#31170d"));
  const list=[];
  for(let k=0;k<layers;k++){
    const u=clamp(layers-k);
    for(let j=0;j<rows;j++){
      const v=clamp(rows-j);
      for(let i=0;i<n;i++){
        // Adjacent faces of complete interior blocks are invisible.
        if(i>0&&i<n-1&&j>0&&j+2<=rows&&k>0&&k+2<=layers)continue;
        const colors=tones[highlight>=0?(highlight===k?1:0):k%3];
        list.push({at:[i,j,k+lift*(1-u*v)**2],size:[1,1,1],
          colors,opacity:clamp(u*v*4),edge:"#193f39",width:n<6?2.45:1.55});
      }
    }
  }
  for(const block of list)block.depth=c.depth(block.at);
  for(const block of list.sort((a,b)=>a.depth-b.depth)){
    if(block.opacity===1)brick(ctx,c,block.at,block.size,block);
    else group(ctx,{opacity:block.opacity},()=>brick(ctx,c,block.at,block.size,block));
  }
  return c;
}
