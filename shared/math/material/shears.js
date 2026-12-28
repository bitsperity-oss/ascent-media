import { group,dot,line,polygon } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { rad } from "../models/geometry.js";

// Each moving part includes the opposite handle. The tips and the
// centre of the pin stay exactly on the model rays at every angle.
export function shears(ctx,x,y,degrees,{length=225,tilt=0}={}){
  if(!(degrees>=0&&degrees<=100&&length>=98))throw RangeError("Öffnung oder Klingenlänge prüfen");
  const metal="#222b29",gold="#e2ac50";
  function arm(left){
    const L=length;
    const steel=gradient(ctx.createLinearGradient(0,-22,5,19),"#253237","#cedad4","#f8fbef","#738788","#334144");
    group(ctx,{angle:-rad(tilt+left*degrees/2),sy:left,sx:1},()=>{
      const loop=Array.from({length:73},(_,j)=>{
        const a=j*Math.PI/36;return [-133+47*Math.cos(a),30*Math.sin(a)];
      });
      const shaft=[[-91,0],[-65,-6],[-15,-.5],[1,0]];
      for(const path of [loop,shaft]){
        line(ctx,path,metal,25);
        line(ctx,path,gradient(ctx.createLinearGradient(-161,-40,-133,19),
          "#fcce71","#a56827","#f4bf53","#764214","#d78731"),20);
        line(ctx,path.map(([u,v])=>[u,v-4]),"#fff2ac9c",3.1);
      }
      polygon(ctx,[[-31,-8],[-1,-18],[L*.64,-11],[L,0],[L-33,6],[9,17],[-12,14],[-38,6]],steel,metal,2.4);
      line(ctx,[[12,14],[L-32,3.8],[L-2,0]],"#ffffea",2.5);
      line(ctx,[[22,-13],[L*.65,-8],[L-11,-2]],"#405351",2);
    });
  }
  group(ctx,{x,y},()=>{
    arm(-1);arm(1);
    dot(ctx,0,0,19,gradient(ctx.createRadialGradient(-7,-8,3,0,0,19),"#fff5b1",gold,"#925014"),metal,3);
    dot(ctx,0,0,10,"#74431e",gold,1.8);
    line(ctx,[[-6,-4],[7,4]],"#f9d986",3);
  });
}
