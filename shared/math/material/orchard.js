import { gradient,ellipse } from "../view/surface.js";
import { group,dot,line,polygon } from "../view/draw.js";
import { random } from "../core/numbers.js";

export function apple(ctx,x,y,r,seed=12){
  const rand=random(seed);
  group(ctx,{x,y,sx:r/50,angle:.32*(rand()-.5)},()=>{
    ctx.beginPath();ctx.moveTo(0,-39);
    ctx.bezierCurveTo(-78,-68,-48,66,0,45);
    ctx.bezierCurveTo(47,64,80,-65,0,-39);
    ctx.fillStyle=gradient(ctx.createRadialGradient(-21,-29,3,4,0,55),
      "#ffdd7d","#f9802d","#c33120","#71191e","#562313");
    ctx.fill();ctx.strokeStyle="#77341c";ctx.lineWidth=1.5;ctx.stroke();
    group(ctx,{},()=>{
      ctx.clip();
      for(let j=0;j<90;j++)dot(ctx,rand()*99-49,rand()*99-49,.4+rand(),"#fff2a45e");
    });
    line(ctx,[[1,-32],[-3,-50],[-9,-61]],"#58341e",4.4);
    ellipse(ctx,13,-57,22,9,-.38);
    ctx.fillStyle=gradient(ctx.createLinearGradient(-1,-55,18,-64),"#324d2f","#6e923a","#b9c84e");ctx.fill();
    line(ctx,[[-3,-49],[29,-63]],"#f9ea926e",1.3);
    dot(ctx,-25,-23,6,"#fffde497");
  });
}
export function basket(ctx,x,y,w=124){
  group(ctx,{x,y,sx:w/124},()=>{
    ellipse(ctx,0,-38,62,15);
    ctx.fillStyle="#54341e";ctx.fill();
    for(const [i,[a,b,r]] of [[-21,-64,21],[14,-66,21],[40,-43,18],[-40,-42,20],[0,-42,23]].entries()){
      apple(ctx,a,b,r,i*137+87);
    }
    const rim=[[-63,-39],[-23,-33],[23,-33],[63,-39],[49,0],[-49,0]];
    polygon(ctx,rim,"#a5632a","#65321e",2);
    ctx.clip();
    for(let i=0;i<17;i++)line(ctx,[[(i-8)*8,-39],[(i-8)*6,2]],"#f1be66",3.1);
    for(let j=0;j<7;j++){
      const v=-38+j*5.7;
      line(ctx,[[-69,v-3],[0,v+2],[69,v-3]],j%2?"#834214":"#e7a74f",3.5);
    }
  });
}
