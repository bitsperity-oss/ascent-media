import { group,dot,box,label,line } from "./draw.js";
import { layer } from "./surface.js";
import { sprout } from "./garden.js";
import { random } from "../core/numbers.js";
import { grain } from "../material/fibre.js";

// Equal-area sampling frame, drawn from above. Picked cells retain their
// index when their labels change from locations to observations.
export function allotment({cols=6,rows=4,cell=79,left=28,top=43,cover=2,seed=59}={}){
  const point=i=>[left+cell*(i%cols+.5),top+cell*(Math.floor(i/cols)+.5)];
  const cells=Array.from({length:cols*rows},(_,i)=>i);
  const canopy=i=>i%cols<cover;
  const background=layer(cols*cell,rows*cell,ctx=>{
    const rng=random(seed);
    box(ctx,0,0,cols*cell,rows*cell,"#9fba77");
    box(ctx,0,0,cover*cell,rows*cell,"#375746");
    for(let i=0;i<800;i++){
      const x=rng()*cols*cell,y=rng()*rows*cell;
      line(ctx,[[x,y],[x+5*rng(),y-4]],i%2?"#faffbf4d":"#153c2433",1.3);
    }
    for(const i of cells){
      const [x,y]=point(i);
      if(canopy(i)){
        for(let j=0;j<20;j++)sprout(ctx,x-left+(rng()-.5)*cell,y-top+(rng()-.5)*cell,cell*(.22+.27*rng()),i*33+j);
      }else{
        for(let j=0;j<6;j++)dot(ctx,x-left+(rng()-.5)*cell,y-top+(rng()-.5)*cell,2,"#f5e1a3");
      }
    }
    grain(ctx,8,seed);
  },1.5);
  function paint(ctx,p,{chosen=[],show=i=>"",alpha=()=>1}={}){
    ctx.drawImage(background,left,top,cell*cols,cell*rows);
    for(const i of cells){
      const [x,y]=point(i);
      box(ctx,x-cell/2,y-cell/2,cell,cell,null,0,"#fff9d6a5");
      if(!chosen.includes(i))continue;
      group(ctx,{opacity:alpha(i,chosen.indexOf(i))},()=>{
        dot(ctx,x+3,y+3,cell*.305,"#12353377");
        dot(ctx,x,y,cell*.3,"#fffadf","#193838",2.5);
        if(show(i)!=="")label(ctx,show(i),x,y,{color:"#173833",size:cell*.31,max:cell*.54});
        else dot(ctx,x,y,cell*.17,"#498e91");
      });
    }
  }
  return {point,cells,canopy,paint};
}
