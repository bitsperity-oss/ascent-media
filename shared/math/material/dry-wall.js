import { box,line,group,dot,label,polygon } from "../view/draw.js";
import { gradient } from "../view/surface.js";

// Top view. Use a single static stippled canopy and stone course so that
// dragging the fence cannot change the arrangement of the background.
export function dryWall(ctx,bank,rand){
  box(ctx,0,0,760,bank,"#153730");
  for(let i=0;i<80;i++){
    const x=rand()*780-10,y=rand()*49-8,r=rand()*18+13;
    group(ctx,{x,y},()=>{
      const ink=gradient(ctx.createRadialGradient(-r*.34,-r*.4,2,0,0,r),"#b9bf5b","#707f34","#3f6425","#132d22");
      dot(ctx,0,0,r,ink);
      for(let j=0;j<90;j++){
        const w=Math.sqrt(rand())*r,a=rand()*2*Math.PI;
        dot(ctx,w*Math.cos(a),w*Math.sin(a),1+rand()*2.2,a<Math.PI?"#1e32243f":"#eec56355");
      }
    });
  }
  box(ctx,0,bank-30,760,30,"#42362b");
  for(let i=0;i<2;i++){
    const y=bank-30+14*i;
    for(let x=-25*i;x<760;){
      const w=23+rand()*37;
      const stone=gradient(ctx.createLinearGradient(x,y,x+w*.17,y+14),"#fce4b7",
        ["#b68864","#b4a07d","#c0a184","#b89d75"][Math.floor(rand()*4)],"#716048");
      polygon(ctx,[[x+2,y],[x+w-5,y+.7],[x+w-1,y+4],[x+w-3,y+13],[x+5,y+13],[x+1,y+9]],stone);
      line(ctx,[[x+2,y+2],[x+w-6,y+1]],"#f9e3b577",1.3);
      for(let j=0;j<14;j++)dot(ctx,x+3+rand()*(w-6),y+rand()*12,.4+rand()*.6,"#4f401b56");
      x+=w;
    }
  }
  box(ctx,192,4,376,39,"#122e27e8",15);
  label(ctx,"Waldmauer",380,24,{size:25,color:"#fff2c6"});
}
