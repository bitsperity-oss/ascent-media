import { gradient,layer } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { grain } from "./fibre.js";
import { random } from "../core/numbers.js";

// The stem insertion is fixed at (0,0). The outline and painted blade use
// exactly the same boundary. Area scaling is square-root scaling in both axes.
export function blade(seed=16){
  const half=t=>91*Math.sin(Math.PI*t)**.79*(1.12-.29*t)*(1+.013*Math.sin(161*t));
  const mid=t=>-10*Math.sin(3*t)+6*Math.sin(7*t);
  const at=(t,k=0)=>[400*t,mid(t)+k*half(t)];
  const contour=new Path2D();
  for(let i=0;i<241;i++)contour.lineTo(...at(i/240,-1));
  for(let i=240;i>=0;i--)contour.lineTo(...at(i/240,1));
  contour.closePath();
  const texture=layer(406,230,ctx=>{
    const rand=random(seed);
    ctx.save();ctx.translate(3,115);
    ctx.clip(contour);
    ctx.fillStyle=gradient(ctx.createLinearGradient(36,88,192,-100),"#17372c","#386333","#77a044","#c4d864","#f0e57c");
    ctx.fillRect(-3,-115,406,230);
    for(let i=0;i<180;i++){
      const t=rand(),[x,y]=at(t,rand()*2-1),r=rand()*14;
      dot(ctx,x,y,r,i%2?"#ffeda014":"#22432817");
    }
    for(const dir of [-1,1])for(let i=0;i<15;i++){
      const a=i/16+.01,b=Math.min(.99,a+.15*(1-.38*a));
      const [x,y]=at(a),[u,v]=at(b,dir*.94);
      const X=x+(u-x)*.64,Y=y+(v-y)*.48;
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(X,Y,u,v);
      ctx.strokeStyle="#fff6a87b";ctx.lineWidth=1.6-.7*a;ctx.stroke();
      for(let j=0;j<14;j++){
        const f=.23+j*.05,g=1-f,d=j%2?1:-1;
        const q=[g*g*x+2*f*g*X+f*f*u,g*g*y+2*f*g*Y+f*f*v];
        line(ctx,[q,[q[0]+d*11+9,q[1]+dir*(16-9*d)]],"#edffb952",.63);
      }
    }
    for(let i=0;i<80;i++)line(ctx,[at(i/80),at((i+1)/80)],"#ffe790d9",4-3*i/80);
    ctx.restore();grain(ctx,8,seed);
  },1.8);
  return (ctx,{area=1,angle=0,x=0,y=0,paint=true,edge,dash=[]}={})=>{
    if(!(area>0))throw Error("Blattfläche prüfen");
    const k=Math.sqrt(area);
    group(ctx,{x,y,sx:k,angle},()=>{
      if(paint)ctx.drawImage(texture,-3,-115,406,230);
      if(edge){ctx.strokeStyle=edge;ctx.lineWidth=2.8/k;ctx.setLineDash(dash);ctx.stroke(contour);}
    });
  };
}
