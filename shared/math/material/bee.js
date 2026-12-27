import { group,dot,line } from "../view/draw.js";
import { ellipse,gradient } from "../view/surface.js";
import { random } from "../core/numbers.js";

// Dorsal view facing right. Model the two wing pairs separately so the
// insect can also be shown at rest or at the scale of a single flower.
export function bee(ctx,x,y,r,{angle=0,flight=0}={}){
  const rand=random(805);
  group(ctx,{x,y,sx:r/60,angle},()=>{
    ellipse(ctx,-4,8,55,26);
    ctx.fillStyle="#261c124d";ctx.fill();
    for(const d of [-1,1])group(ctx,{sy:d},()=>{
      for(let j=0;j<3;j++){
        const X=-10+16*j;
        line(ctx,[[X,11],[X+(j-1)*15,26],[X-12+(j-1)*31,40-j*4],[X-18+(j-1)*32,38-j*4]],"#271c15",4);
        if(!j)dot(ctx,-33,31,7,"#ffb22f","#6e3b15");
      }
      line(ctx,[[47,4],[62,20],[72,19]],"#332116",2.5);
    });
    ellipse(ctx,-24,0,35,23);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,-23,0,23),"#854217","#f8b936","#ffc84a","#864719");ctx.fill();
    group(ctx,{},()=>{
      ctx.clip();
      for(let i=0;i<4;i++){
        const x=-55+15*i;
        line(ctx,Array.from({length:24},(_,j)=>[x-5*Math.cos((j-12)/7),2*j-22]),"#321f17",8);
      }
    });
    ellipse(ctx,42,0,15,19);ctx.fillStyle="#302117";ctx.fill();
    for(const d of [-1,1]){
      dot(ctx,45,11*d,7,"#161a15");
      dot(ctx,47,10*d,2,"#b2c5ad");
    }
    dot(ctx,12,0,23,gradient(ctx.createRadialGradient(13,-6,5,12,0,24),"#ca893b","#70401e","#321b10"));
    for(let i=0;i<230;i++){
      const a=rand()*6.28,l=rand()*21,c=Math.cos(a),s=Math.sin(a);
      line(ctx,[[12+l*c,l*s],[12+(l+5)*c,(l+5)*s]],i%2?"#ffd27483":"#34170965",1.3);
    }
    for(const d of [-1,1])group(ctx,{x:10,y:11*d,sy:d},()=>{
      for(let i=0;i<2;i++)group(ctx,{angle:-.23-i*.37-flight*.48,sx:1-i*.17},()=>{
        ellipse(ctx,-30,0,36,13);
        ctx.fillStyle="#eef3dc9c";ctx.fill();
        ctx.strokeStyle="#604b3985";ctx.lineWidth=1.6;ctx.stroke();
        line(ctx,[[0,0],[-38,-4],[-60,4]],"#5748329c",1.2);
        line(ctx,[[-36,-4],[-32,5],[-48,10]],"#5748329c",1.2);
      });
    });
  });
}
