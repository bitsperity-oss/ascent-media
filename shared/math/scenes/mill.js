import { millwheel } from "../material/wheel.js";
import { landscape } from "../material/valley.js";
import { mirrorWater } from "../material/mirror.js";
import { group,line,box,dot } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { random } from "../core/numbers.js";

const papers=[
 ["#fff4d4","#b22c18","#115757","#52340e2e"],
 ["#132c36","#ffc46b","#a9f3da","#dde7dc29"],
 ["#ffd7bc","#952130","#03485d","#70372a2a"]
];
export const center=[211,205],radius=154;
export function mill(){
  const wheel=millwheel(),sky=landscape(),water=mirrorWater({width:920,height:460,bank:362});
  const rand=random(17);
  const spray=Array.from({length:62},()=>[rand()*235+82,rand(),rand()*4,rand()]);
  return (ctx,drum,{paper=0,index=-1}={})=>{
    const {points,angle,t}=drum.read();
    const [page,red,blue,grid]=papers[paper];
    const [x,y]=center;
    water(ctx,c=>{
      group(c,{x:920,sx:-1,sy:1},()=>sky(c,920,439,paper===1?"night":paper===2?"autumn":"dawn",181));
      for(const x1 of [0,326,370])box(c,x1,260,18,155,"#30271e",2);
      line(c,[[0,274],[380,274]],"#533422",12);
      line(c,[[0,271],[380,271]],"#c18142",2);
      wheel(c,x,y,radius,angle);
    },{time:t,tint:"#196360",wave:.63,opacity:.73});
    for(const [u,z,r,q] of spray){
      const f=(t*.86+z)%1;
      dot(ctx,u+f*10,371+q*30-4*f*(1-f)*38*q,r*(1-f),"#ebfbdcac");
    }
    const start=436,w=444;
    const wood=gradient(ctx.createLinearGradient(0,14,0,403),"#914c23","#ce9246","#5a2a17","#af7033");
    box(ctx,412,16,495,389,"#140e0baa",17);
    box(ctx,407,10,495,389,wood,17,"#331e0f");
    box(ctx,424,24,460,361,page,3);
    group(ctx,{},()=>{
      box(ctx,424,24,460,361);ctx.clip();
      for(let k=0;k<11;k++){
        const u=start+(t%1-k)*w/drum.span+w;
        line(ctx,[[u,27],[u,382]],grid,1.5);
      }
      for(let j=-4;j<=4;j++){
        const v=y+j*radius/4;
        line(ctx,[[425,v],[890,v]],grid,j===0?4:1.55);
      }
      for(const [i,strokes] of drum.traces().entries())for(const curve of strokes)
        line(ctx,curve.map(([k,a])=>[start+k*w,y-radius*a]),i?blue:red,4.7,i?[10,6]:[]);
    });
    for(const u of [421,887]){
      const light=gradient(ctx.createLinearGradient(u-9,0,u+9,0),"#4c2616","#e6a64f","#ffdb74","#815124","#432315");
      box(ctx,u-8,20,16,371,light,6,"#512815");
    }
    for(const [i,[u,v]] of points.entries()){
      const a=x+radius*u,b=y-radius*v,ink=i?blue:red;
      line(ctx,[[a,b],[start,b]],"#fffee8b3",4);
      line(ctx,[[a,b],[start,b]],ink,2.4,i?[8,5]:[]);
      dot(ctx,start,b,7,ink,page,1.8);
      dot(ctx,a,b,i===index?17:13,"#fff9ce","#422411",3.2);
      dot(ctx,a,b,10,ink);
      dot(ctx,a-3,b-3,3,"#fff9ceab");
    }
  };
}
