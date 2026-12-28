import { gradient,layer } from "../view/surface.js";
import { group,dot,line,polygon } from "../view/draw.js";
import { grain } from "./fibre.js";
import { random } from "../core/numbers.js";
import { blade } from "./leaf.js";
import { frond } from "./botany.js";
const finishes={
  pearl:["#fffde6","#f9e8c1","#c8a572"],
  blue:["#e2feec","#90dbcb","#53979d"],
  amber:["#ffeec7","#efb06b","#b46446"],
  jade:["#cfedab","#a0be78","#5e985d"]
};
const glaze=new Map();
function enamel(mode){
  if(glaze.has(mode))return glaze.get(mode);
  const surface=layer(286,286,g=>{
    const seed=Object.keys(finishes).indexOf(mode)+340,r=random(seed);
    g.fillStyle=gradient(g.createLinearGradient(36,-10,178,300),...finishes[mode]);
    g.fillRect(0,0,286,286);
    for(let i=0;i<900;i++){
      const radius=.5+r()**3*3,x=r()*286,y=r()*286;
      dot(g,x,y,radius,i%3?"#fffae633":"#3f351c15");
    }
    for(let i=0;i<9;i++){
      const x=r()*280;
      line(g,[[x,0],[x-85,286]],"#ffffff1c",r()*12+1);
    }
    grain(g,8,seed);
  },1.5);
  glaze.set(mode,surface);return surface;
}
// The contour, bevel and ceramic texture share one rigid transformation.
export function ceramic(ctx,points,{mode="pearl",shadow=6,edge="#724627",seam=2}={}){
  const xs=points.map(a=>a[0]),ys=points.map(a=>a[1]);
  const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
  if(shadow)group(ctx,{x:2,y:shadow},()=>polygon(ctx,points,"#001c1a68"));
  group(ctx,{},()=>{
    polygon(ctx,points);
    ctx.clip();
    ctx.drawImage(enamel(mode),x,y,w,h);
    polygon(ctx,points,null,"#ffffd78f",seam*4.5);
  });
  polygon(ctx,points,null,edge,seam);
}
export function moss(seed=94,{inset=0}={}){
  const leaf=blade(seed);
  const rug=layer(760,400,g=>{
    const r=random(seed);
    g.fillStyle=gradient(g.createRadialGradient(359,204,5,351,213,411),"#447461","#1d4b44","#09262d");
    g.fillRect(0,0,760,400);
    for(let i=0;i<500;i++)dot(g,r()*760,r()*400,1+r()*11,"#b2c67b13");
    for(const [x,y,a,l] of [[-25,178,-.69,162],[653,431,-.69,197],[778,179,-2.16,185],[-8,318,.31,124]])
      frond(g,x,y,l,a,seed+l);
    for(const [x,y,a,k] of [[-51,-4,.56,.52],[-30,78,1.21,.36],[785+inset,434,-2.56,.54],[720+inset,407,-2.91,.36]])
      leaf(g,{x,y,angle:a,area:k*k});
    grain(g,18,seed);
  },1.7);
  return ctx=>ctx.drawImage(rug,0,0,760,400);
}
