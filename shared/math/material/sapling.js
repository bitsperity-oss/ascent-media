import { gradient,layer,ellipse } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { random } from "../core/numbers.js";

export function soil(seed=45){
  const rand=random(seed),field=layer(760,92,c=>{
    c.fillStyle=gradient(c.createLinearGradient(0,0,0,92),"#5d361f","#a25b35","#68361f");
    c.fillRect(0,0,760,92);
    for(let i=0;i<2000;i++){
      ellipse(c,rand()*760,rand()*92,1+rand()**3*5,1+rand()**4*3,rand()*3);
      c.fillStyle=i%3?"#361b1071":"#edbc7e5d";c.fill();
    }
  },1.5);
  return (ctx,y=335)=>ctx.drawImage(field,0,y,760,92);
}

// The top of the terminal bud stays on the gauge. Lateral leaves
// develop below it. A common height represents a common measurement.
export function sapling(ctx,x,y,h,seed=30){
  if(!(h>0))return;
  const rand=random(seed);
  group(ctx,{x,y,angle:0},()=>{
    const r=Math.min(1,h/175);
    const stalk=u=>[Math.sin(u*6)*5*r,-h*u];
    const stem=Array.from({length:36},(_,i)=>stalk((1-6*r/h)*i/35));
    line(ctx,stem,"#33523a",7*r);
    line(ctx,stem,"#719347",3*r);
    for(let i=0;i<6;i++){
      const side=i%2?-1:1,step=.21+.112*i;
      const origin=stalk(step),l=(.76+rand()*.36)*h*(.35-.018*i);
      group(ctx,{x:origin[0],y:origin[1],sx:side,sy:1,angle:side*(-.16-.07*i)},()=>{
        ctx.beginPath();ctx.moveTo(0,0);
        ctx.bezierCurveTo(.29*l,-.29*l,.54*l,-.47*l,l,0);
        ctx.bezierCurveTo(.7*l,.13*l,.43*l,.37*l,0,0);
        ctx.fillStyle=gradient(ctx.createLinearGradient(l/2,-.3*l,l/2,.27*l),"#93af45","#40743b","#225441");ctx.fill();
        line(ctx,[[0,0],[.5*l,-.06*l],[l,0]],"#dfd981bb",1.3);
        for(let j=2;j<7;j++){
          const a=j*.115;
          for(const d of [-1,1])line(ctx,[[a*l,-l*.045],[(a+.14)*l,d*(.15-.04*a)*l-.045*l]],"#c1c77680",.9);
        }
      });
    }
    const tip=stalk(1)[0];
    ellipse(ctx,tip,-h+6*r,4*r,6*r);
    ctx.fillStyle="#a65f20";ctx.fill();
    dot(ctx,tip,-h+4*r,2*r,"#fbd687");
  });
}
