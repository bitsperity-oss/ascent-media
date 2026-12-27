import { group,line,box,label } from "./draw.js";
import { ceramic } from "../material/mosaic.js";
import { orbit,bricks } from "./solid.js";

// Anchor at the bottom-left. Keeping unit fixed makes the order of areas
// visible as inclusion. A fractional final row doesn't become a whole tile.
export function mosaic(ctx,p,{x=80,y=340,unit=32,w,h=w,mode="pearl",grid=false,
    rows=Infinity,caption="",size=31,opacity=1}){
  if(!(unit>0&&w>0&&h>0))throw Error("Ungültiges Rechteck");
  const width=unit*w,height=unit*h;
  group(ctx,{x,y,opacity},()=>{
    ceramic(ctx,[[0,0],[width,0],[width,-height],[0,-height]],{mode,edge:p.ink});
    if(grid){
      for(let i=1;i<w;i++)line(ctx,[[i*unit,0],[i*unit,-height]],p.ink+"77",1.3);
      for(let i=1;i<h;i++)line(ctx,[[0,-unit*i],[width,-unit*i]],p.ink+"77",1.3);
    }
    if(rows<h){
      const cover=height-unit*rows;
      box(ctx,0,-height,width,cover,p.paper+"ea");
      line(ctx,[[0,-unit*rows],[width,-unit*rows]],p.mark,3);
    }
    if(caption){
      box(ctx,width*.12,-height*.5-size*.89,width*.76,size*1.78,p.paper+"ea",12);
      label(ctx,caption,width/2,-height*.5,{color:p.ink,size,max:width*.69});
    }
  });
  return {x,y,width,height};
}
export function crystal(ctx,{n=3,scale=54,separation=0,center=[202,197],yaw=-.65,pitch=.46,visible=n}={}){
  if(!Number.isInteger(n)||n<1||n>10)throw new RangeError("Würfelgitter prüfen");
  const c=orbit({target:[n/2,n/2,(n+(n-1)*separation)/2],center,scale,yaw,pitch});
  const tiles=[];
  const bands=[["#287779","#60a89f","#b8e4d7"],["#b3753e","#dfac6b","#ffdda1"],["#467252","#74a16d","#c0dda7"]];
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<Math.min(n,visible);k++)
    tiles.push({at:[i,j,k*(1+separation)],size:[1,1,1],colors:bands[k%bands.length],edge:"#244134",width:1.55});
  bricks(ctx,c,tiles);
  return c;
}
