import { gradient,ellipse,layer } from "../view/surface.js";
import { group,dot,line,label,box } from "../view/draw.js";
import { random } from "../core/numbers.js";
// A sack stands for a labelled mass. Incidental kernels only texture the surface.
export function cereal(ctx,x,y,r,angle=0){
  group(ctx,{x,y,angle,sx:r},()=>{
    ellipse(ctx,0,0,1,.48);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,-.5,.1,.5),"#fff0aa","#dfad58","#b46526");
    ctx.fill();ctx.strokeStyle="#8a5123";ctx.lineWidth=.06;ctx.stroke();
    line(ctx,[[-.82,0],[.68,.04]],"#985c2b",.08);
  });
}
let sack;
export function seedSack(ctx,x,y,{scale=1,text}={}){
  sack??=layer(280,300,g=>{
    const r=random(183);
    ellipse(g,140,263,128,26);
    g.fillStyle="#54301f4b";g.fill();
    g.save();
    g.beginPath();
    g.moveTo(48,67);
    g.bezierCurveTo(87,151,15,139,28,246);
    g.bezierCurveTo(28,289,254,286,254,242);
    g.bezierCurveTo(265,139,205,157,233,67);
    g.closePath();
    g.fillStyle=gradient(g.createLinearGradient(15,100,267,142),"#7e5834","#cf985b","#f9d59e","#bf8f51","#876136");g.fill();g.clip();
    for(let i=0;i<120;i++){
      const v=i*3;
      line(g,[[v,40],[v-12,311]],"#59341f37",.8);
      line(g,[[0,v],[290,v+13]],"#fff2d230",1.3);
    }
    for(let i=0;i<460;i++)dot(g,r()*270,86+r()*194,r()*1.8,"#683f2826");
    line(g,[[40,245],[138,268],[238,242]],"#99602d",3,[6,7]);
    g.restore();
    ellipse(g,141,67,98,37);
    g.fillStyle="#603823";g.fill();g.strokeStyle="#e1af72";g.lineWidth=12;g.stroke();
    for(let i=0;i<285;i++){
      const a=2*Math.PI*r(),d=Math.sqrt(r());
      cereal(g,141+d*84*Math.cos(a),57+33*d*Math.sin(a),6+r()*6,r()*Math.PI);
    }
    g.beginPath();g.ellipse(141,67,98,37,0,0,Math.PI);
    g.strokeStyle="#ebb977";g.lineWidth=11;g.stroke();
    g.beginPath();g.ellipse(141,71,98,37,0,0,Math.PI);
    g.strokeStyle="#8c5225";g.lineWidth=2;g.stroke();
  },1.65);
  group(ctx,{x,y,sx:scale},()=>{
    ctx.drawImage(sack,-140,-268,280,300);
    if(text){
      box(ctx,-87,-121,174,67,"#fff4d9",8,"#775128");
      label(ctx,text,0,-88,{size:35,face:"Fraunces",max:154,color:"#433122"});
    }
  });
}
