import { orbit,brick } from "../view/solid.js";
import { group,dot,polygon,line } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { track,motion } from "../core/motion.js";
import { stackTiles } from "../models/stack.js";
import { mix } from "../core/numbers.js";

const plan={step:2,first:6,second:36};
const center=track([0,[214,200]],[5.75,[380,202]],[54,[380,202]],[64,[380,194]]);
const aim=track([0,[50,50,0]],[24,[50,50,0]],[29,[50,5,.5]],[54,[50,5,.5]],[58,[5,5,5]]);
const size=track([0,3.04],[2.5,2.52],[5.75,4.62],[27,4.62],[34,6.14],[58,6.14],[64,17.4]);
const yaw=track([0,-Math.PI/2],[26,-Math.PI/2],[34,-.16],[54,-.16],[64,-.71]);
const pitch=track([0,Math.PI/2],[5.75,.533],[24,.533],[34,.72],[54,.72],[64,.39]);

// Reduced motion uses whole rows at rest. Snapping the three components
// of each lift separately would show a floating tile without a path.
export function litreView(m){
  const snapped=t=>t<6?t:t<24?6+2*Math.floor((t-6)/2):t<36?t:t<54?36+2*Math.floor((t-36)/2):t;
  const time=m.reduced?motion(snapped(m.t)):m;
  const scale=m.at(size);
  const c=orbit({target:m.at(aim),center:m.at(center),scale,yaw:m.at(yaw),pitch:m.at(pitch)});
  return {c,tiles:stackTiles(time,plan),scale};
}

// Once a row has landed, combine its adjoining faces for the draw call.
// Stroking every sub-pixel seam would hide the height of the whole stack.
export function litreSlabs(tiles){
  if(tiles.some(tile=>tile.at[1]!==0))return tiles;
  const list=tiles.filter(t=>!t.row).map(t=>({...t,size:[10,10,t.col===9?.9:1]}));
  return [...list,tiles[99]];
}

export function paintLitre(ctx,{c,tiles,scale},{mark=true}={}){
  const tint=gradient(ctx.createLinearGradient(98,41,651,342),"#409aae","#a6edd6","#328ba5","#8ce3cb");
  const amber=gradient(ctx.createLinearGradient(187,103,518,242),"#ffbf3c","#fff099","#f59221");
  // For a fixed column the higher row is on top in the first
  // pass. In the second pass the last moving column is always above
  // the existing piles. The marked tile therefore remains traceable.
  const sorted=[...litreSlabs(tiles)].sort((a,b)=>a.at[2]-b.at[2]||c.depth(a.at)-c.depth(b.at));
  for(const tile of sorted){
    const {at,size,col,row}=tile;
    const picked=mark&&row===9&&col===9;
    const colors=picked?["#c97521","#f7a930",amber]:
      col%2?["#359ca9","#66cfc5",tint]:["#15697d","#328da1",tint];
    const edge=picked?"#ffdb76":size[2]>.1?"#144353":"#173e47";
    const point=brick(ctx,c,at,size,{colors,edge,width:picked?2.2:size[2]>.1?1.06:1.52});
    if(size[2]>.1&&scale>10){
      for(let j=1;j<size[2]*10;j++){
        const f=j/(size[2]*10);
        line(ctx,[point([1,0,f]),point([0,0,f]),point([0,1,f])],"#164f5d75",.58);
      }
    }
    if(!picked)continue;
    const face=[[0,0],[1,0],[1,1],[0,1]].map(([x,y])=>point([x,y,1]));
    polygon(ctx,face,null,"#784221",1.58);
    group(ctx,{},()=>{
      polygon(ctx,face);ctx.clip();
      const p=(u,v)=>point([u,v,1]);
      line(ctx,[p(-.05,.34),p(.65,1.05)],"#fff8ca99",scale*.89);
      line(ctx,[p(-.05,.2),p(.81,1.05)],"#fffbdbbb",scale*.22);
      const [x,y]=p(.5,.5);
      dot(ctx,x,y,mix(3.1,8.4,scale/18),"#854324","#fff7c0",1.4);
    });
  }
}
