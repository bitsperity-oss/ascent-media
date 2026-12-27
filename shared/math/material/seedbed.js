import { random } from "../core/numbers.js";
import { layer } from "../view/surface.js";
import { group,dot,box,line } from "../view/draw.js";
import { sprout } from "../view/garden.js";
import { bloom } from "./flower.js";

// Cache one textured planting bed. Column-first order makes each vertical cut
// a prefix. A fixed place can be vacant, seeded, green or flowering.
export function seedbed(cols,rows,kind,{seed=48,side=52}={}){
  const w=cols*side,h=rows*side;
  const center=i=>[(Math.floor(i/rows)+.5)*side,(i%rows+.5)*side];
  const base=layer(w,h,ctx=>{
    const rand=random(seed);
    box(ctx,0,0,w,h,"#59391f");
    for(let i=0;i<cols*rows;i++){
      const state=kind(i);
      group(ctx,{x:center(i)[0],y:center(i)[1],sx:side/52},()=>{
        box(ctx,-25,-25,50,50,rand()>.5?"#8b5834":"#86532e",5);
        for(let j=0;j<46;j++)dot(ctx,rand()*48-24,rand()*48-24,rand()*2,
          j%2?"#ffd59b3d":"#28190b69");
        if(state==="empty")return;
        if(state==="seed"){
          group(ctx,{angle:rand()*1.7},()=>{
            box(ctx,-11,-6,22,12,"#f2cd88",6,"#60371f");
            line(ctx,[[-7,1],[9,0]],"#a66232",1.3);
          });
          return;
        }
        sprout(ctx,0,0,25,seed+i);
        if(state!=="green")bloom(ctx,0,0,21,{color:state,n:7,rotation:rand()*1.2});
      });
    }
  },1.8);
  return {w,h,side,center,draw:ctx=>ctx.drawImage(base,0,0,w,h)};
}
