import { group,dot,line } from "../view/draw.js";
import { gradient,ellipse } from "../view/surface.js";

// Top view, facing to the right. Phase comes from distance along the
// wood. Opposite legs alternate, with the middle leg in the other set.
export function leafBeetle(ctx,x,y,r,{angle=0,path=0,blue=false,feel=0}={}){
  group(ctx,{x,y,sx:r/54,angle},()=>{
    const dark="#191f18";
    const oval=(x,y,w,h,fill,edge=dark)=>{
      ellipse(ctx,x,y,w,h);
      ctx.fillStyle=fill;ctx.fill();
      if(edge){ctx.strokeStyle=edge;ctx.lineWidth=1.5;ctx.stroke();}
    };
    oval(-3,6,56,35,gradient(ctx.createRadialGradient(0,6,16,0,6,51),"#1c1308aa","#1b100300"),null);
    const cycle=path/r*7;
    for(const d of [-1,1]){
      const f=feel?Math.sin(feel*3.1+d*.76)*4:0;
      line(ctx,[[37,d*5],[52,d*9],[63+f,d*(25+f)]],dark,2.4);
      dot(ctx,63+f,d*(25+f),2,dark);
      for(let k=0;k<3;k++){
        const gait=cycle+Math.PI*(k+(d<0?1:0));
        const u=Math.cos(gait),lift=Math.max(0,Math.sin(gait));
        const hip=[22-k*11,d*11];
        const knee=[31-k*20+u*5,d*(30-4*lift)];
        const foot=[47-k*36+u*10,d*(46-7*lift)];
        line(ctx,[hip,knee,foot,[foot[0]+5-4*k,foot[1]+d*2]],dark,3.8);
        line(ctx,[hip,knee],"#714420",1.3);
      }
    }
    oval(32,0,15,16,dark);
    for(const d of [-1,1]){
      dot(ctx,37,11*d,5,"#080f0e");
      dot(ctx,38,11*d-1.6,1.5,"#bad2c8");
    }
    const iridescence=blue?["#6ddce3","#218a94","#143750","#071e31"]:["#ffe69c","#ee7037","#b42c1b","#531416"];
    oval(18,0,16,25,gradient(ctx.createLinearGradient(10,-21,23,27),"#c9efcd","#244841","#0b1417"));
    oval(-13,0,39,33,gradient(ctx.createRadialGradient(-13,-18,2,-13,0,43),...iridescence));
    line(ctx,[[-51,0],[24,0]],"#181d20c9",1.6);
    for(const d of [-1,1]){
      if(blue){
        for(let i=1;i<=5;i++){
          const a=Math.sqrt(1-(i/6)**2);
          line(ctx,[[-12-34*a,i*5*d],[-12+34*a,i*5*d]],"#a7e2d03d",1.7);
        }
      }else for(const [x,y,r] of [[-31,11,6],[-8,21,5],[5,11,6]])dot(ctx,x,y*d,r,dark);
    }
    oval(-23,-21,10,3.2,"#fffced8a",null);
    oval(-35,-16,3,2,"#fffde6ac",null);
  });
}
