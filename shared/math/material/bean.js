import { group,dot,line } from "../view/draw.js";
import { gradient,ellipse } from "../view/surface.js";

// Seen from above. The outline fits in a disc of radius r.
// A short groove and individual flecks make the seed recognisable as it travels.
export function bean(ctx,x,y,r,{light=false,id=0}={}){
  const twist=Math.sin(23*id+.67);
  group(ctx,{x,y,sx:r,angle:twist*.76},()=>{
    ellipse(ctx,.05,.13,.86,.61,-.07);
    ctx.fillStyle=gradient(ctx.createRadialGradient(.1,.2,.17,.1,.2,.89),"#2b1d16aa","#2b1d1600");
    ctx.fill();
    ctx.beginPath();ctx.moveTo(-.89,-.06);
    ctx.bezierCurveTo(-.8,-.81,.36,-.94,.83,-.25);
    ctx.bezierCurveTo(1.11,.26,.56,.82,.16,.51);
    ctx.bezierCurveTo(-.25,.18,-.34,.73,-.72,.47);
    ctx.bezierCurveTo(-.86,.36,-.93,.19,-.89,-.06);
    const tones=light?["#fffef0","#fff7d4","#efcf92","#b8844c"]:["#d97a6a","#903332","#682125","#361319"];
    ctx.fillStyle=gradient(ctx.createRadialGradient(-.36,-.34,.06,-.12,-.17,1.05),...tones);
    ctx.fill();ctx.strokeStyle=light?"#94582d":"#3f1520";ctx.lineWidth=.043;ctx.stroke();
    line(ctx,[[-.28,.25],[-.12,.19],[.04,.21],[.18,.27]],light?"#8e572b":"#fff0bd",.1);
    line(ctx,[[-.19,.25],[-.08,.22],[.1,.25]],light?"#faeabb":"#ce703d",.038);
    dot(ctx,.38,-.16,.045,"#71311866");
    dot(ctx,.52,-.08+twist*.16,.064,"#fff9e451");
    dot(ctx,.32,-.303+twist*.08,.044,"#fff9e477");
    ellipse(ctx,-.34,-.42,.238,.084,-.312);ctx.fillStyle="#fffceb64";ctx.fill();
  });
}
