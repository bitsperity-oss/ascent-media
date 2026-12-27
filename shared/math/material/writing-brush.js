import { gradient,layer } from "../view/surface.js";
import { group,line,polygon,box,dot } from "../view/draw.js";
import { random } from "../core/numbers.js";

// The local origin stays at the wet tip, including while the shaft
// pivots. A cached lacquered handle and individual hairs share the nib.
export function writingBrush(ink="#1a423d",seed=701){
  const r=random(seed);
  const handle=layer(64,246,c=>{
    c.translate(32,242);
    const metal=gradient(c.createLinearGradient(-14,0,14,0),"#693f29","#ffe5a0","#a9642c","#552a21");
    const wood=gradient(c.createLinearGradient(-12,0,12,0),"#391910","#a24b25","#752c18","#331712");
    box(c,-10,-233,20,169,wood,8,"#452318");
    for(let i=0;i<27;i++){
      const x=r()*17-8.5;
      line(c,[[x,-78-r()*60],[x+.6,-154-r()*68]],i%2?"#ffd69822":"#2c0e0e59",.8);
    }
    for(const y of [-226,-213,-103,-92,-78])box(c,-10.7,y,21.4,4,metal,1);
    const hair=gradient(c.createLinearGradient(0,-71,0,-12),"#4c2418","#d2a261","#efe0bd",ink);
    c.beginPath();c.moveTo(0,0);c.bezierCurveTo(0,-21,-28,-36,-12,-72);
    c.lineTo(12,-72);c.bezierCurveTo(28,-38,3,-23,0,0);c.fillStyle=hair;c.fill();c.strokeStyle="#33150a";c.lineWidth=1;c.stroke();
    for(let i=0;i<48;i++){
      const x=22*r()-11;
      c.beginPath();c.moveTo(x,-68);
      c.bezierCurveTo(2.2*x,-34,.08*x,-25,.3*x,-r()*17-2);
      c.strokeStyle=i%2?"#fff1c53d":"#2f150e66";c.lineWidth=.71;c.stroke();
    }
    box(c,-13.6,-85,27.2,22,metal,2,"#381f12");
    for(const y of [-81,-68])line(c,[[-13,y],[13,y]],"#50271b",1.3);
    dot(c,0,-73,3.8,ink,"#ffe6b7",.9);
  },2);
  return (ctx,tip,{angle=.7,scale=.65,lift=0}={})=>{
    const [x,y]=tip;
    group(ctx,{x,y:y-lift,angle,sx:scale},()=>{
      polygon(ctx,[[-10,-32],[8,-35],[2,0],[0,2]],ink);
      ctx.drawImage(handle,-32,-242,64,246);
    });
  };
}
