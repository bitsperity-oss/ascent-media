import { random } from "../core/numbers.js";
import { plane } from "../models/plane.js";
import { landscape } from "../material/valley.js";
import { gradient,layer } from "../view/surface.js";
import { clipped,shade,curve } from "../view/plot.js";
import { box,line,dot,group } from "../view/draw.js";

// A luminous envelope in front of the ridge. Every strand ends on
// the same density curve later drawn on the calibrated axes.
export function bellField(seed=531){
  const sky=landscape(),r=random(seed);
  const backdrop=layer(760,400,ctx=>{
    sky(ctx,760,400,"night",seed);
    box(ctx,0,131,760,269,gradient(ctx.createLinearGradient(0,131,0,400),
      "#08202a00","#08202a8b","#071d24ed"));
  },1.65);
  const stems=Array.from({length:235},(_,i)=>({x:(i+r())/235,delay:5*r(),k:.6+r()*.4}));
  const g=plane([-10,10],[0,.49],[0,19,760,333]);
  return (ctx,p,X,time,{fade=0}={})=>{
    group(ctx,{opacity:1-fade},()=>{
      ctx.drawImage(backdrop,0,0,760,400);
      const tint=gradient(ctx.createLinearGradient(0,94,0,351),"#ffc571a8","#5aecbf74","#50967517");
      shade(ctx,g,X.height,-10,10,tint);
      clipped(ctx,g,()=>{
        for(const s of stems){
          const x=s.x*760,y=g.y(X.height(20*s.x-10)),b=352-y;
          const lean=8*Math.sin(time*1.32-x/95)*b/150;
          ctx.beginPath();ctx.moveTo(x,352);ctx.bezierCurveTo(x+lean,352-b*.33,x+lean,y+b*.31,x,y);
          ctx.strokeStyle=s.k>.82?"#cbfc9a72":"#77d1ad94";ctx.lineWidth=1.2*s.k;ctx.stroke();
          if(b>7){
            const u=(time/8+s.delay)%1;
            dot(ctx,x+3*u*(1-u)*lean,352-b*u,1.9*s.k,"#ffe5a8bf");
          }
        }
      });
      curve(ctx,g,X.height,"#ffd78733",{width:13});
      curve(ctx,g,X.height,p.mark,{width:3.3});
      line(ctx,[[0,352],[760,352]],p.other,1.6);
    });
  };
}
