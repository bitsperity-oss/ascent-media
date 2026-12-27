import { group,label } from "../view/draw.js";
import { ellipse,gradient } from "../view/surface.js";

// Counting tokens rather than reproductions of currency. Use a constant value
// within one row. A stack is a discrete count, never a rounded measurement.
export function token(ctx,x,y,r,{text="",aspect=1,silver=false}={}){
  group(ctx,{x,y,sx:r/50,sy:r/50*aspect},()=>{
    const [rim,shade,light,face]=silver?["#354a58","#778c90","#fcfcf1","#c5d6d2"]:
      ["#703a1a","#b26b21","#ffed9f","#edb447"];
    ellipse(ctx,0,4/aspect,49);
    ctx.fillStyle=shade;ctx.fill();ctx.strokeStyle=rim;ctx.lineWidth=1.5;ctx.stroke();
    ellipse(ctx,0,0,49);
    ctx.fillStyle=gradient(ctx.createLinearGradient(-38,-40,41,40),face,light,face,shade);
    ctx.fill();ctx.strokeStyle=rim;ctx.stroke();
    for(let i=0;i<60;i++){
      const a=i/30*Math.PI,c=Math.cos(a),s=Math.sin(a);
      ctx.beginPath();ctx.moveTo(c*43,s*43);ctx.lineTo(c*48,s*48);
      ctx.strokeStyle=i%2?light:shade;ctx.stroke();
    }
    ellipse(ctx,0,0,39);
    ctx.strokeStyle=shade;ctx.lineWidth=1.6;ctx.stroke();
    if(text)label(ctx,text,0,1,{color:rim,face:"Fraunces",size:49,max:65});
  });
}
