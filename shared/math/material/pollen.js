import { gradient,layer } from "../view/surface.js";
import { group,dot,line,polygon,box } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { grain } from "./fibre.js";

// A stippled sphere under low light. The envelope (not a decorative
// halo) is the diameter used for measurement. Stable even on reverse seek.
export function pollen(seed=734){
  const r=random(seed);
  const texture=layer(320,320,g=>{
    g.translate(160,160);
    dot(g,0,0,150,gradient(g.createRadialGradient(-52,-65,15,0,0,150),
      "#fff589","#fccc3e","#efa02c","#b3601c","#874316","#efb73b"));
    const N=1520,points=[];
    for(let i=0;i<N;i++){
      const z=1-(i+.5)/N;
      const a=i*Math.PI*(3-Math.sqrt(5))+.018*r();
      const f=Math.sqrt(1-z*z),x=Math.cos(a)*f,y=Math.sin(a)*f;
      points.push({x,y,z,light:-.36*x-.57*y+.74*z,dm:3+r()*2.2});
    }
    for(const {x,y,z,light,dm} of points.reverse()){
      const a=Math.atan2(y,x);
      group(g,{x:x*145,y:y*145,angle:a,sx:dm*Math.max(.17,z),sy:dm},()=>{
        dot(g,.29,.26,1.12,"#64320f68");
        dot(g,0,0,1,light<.24?"#d27820":light<.64?"#fabb33":"#ffe163","#82441391",.13);
        dot(g,-.34*Math.cos(a)-.32*Math.sin(a),.34*Math.sin(a)-.32*Math.cos(a),.48,
          light>.35?"#fffab7da":"#ffdf655c");
        dot(g,.08,.08,.36,"#97490a96");
      });
    }
    for(let j=0;j<620;j++){
      const a=r()*Math.PI*2,l=Math.sqrt(r())*147;
      dot(g,l*Math.cos(a),l*Math.sin(a),.55+r()*.72,"#803b1273");
    }
  },1.7);
  return (ctx,x,y,radius,angle=0)=>group(ctx,{x,y,angle,sx:radius/150},()=>{
    ctx.drawImage(texture,-160,-160,320,320);
  });
}

// The same vein, with extra cellular detail at each magnification.
// Lengths are expressed in the model's 20 mm field of view.
export function veinField(level,seed=81){
  const zoom=10**level,r=random(seed+level);
  const body=layer(760,400,g=>{
    box(g,0,0,760,400,gradient(g.createLinearGradient(0,0,650,420),"#46662f","#84923d","#4f7731","#293e25"));
    group(g,{x:380,y:200,angle:-.22},()=>{
      for(let j=-4;j<=4;j++){
        const x=zoom*(155*j+92);
        for(const sig of [-1,1]){
          line(g,[[x,0],[x+129*zoom,sig*93*zoom],[x+209*zoom,sig*247*zoom]],"#ebf3919a",8*zoom);
          for(let k=0;k<8;k++){
            const t=k/8;
            line(g,[[x+129*t*zoom,sig*93*t*zoom],[x+(129*t+20)*zoom,sig*(93*t+77)*zoom]],"#d6ed6192",1.3*zoom);
          }
        }
      }
      const d=24*zoom;
      box(g,-500,-d/2,1000,d,gradient(g.createLinearGradient(0,-d/2,0,d/2),
        "#729034","#cae460","#e3e979","#bec953","#899437","#48642c"));
      for(let i=0;i<42;i++){
        const y=(r()-.5)*d;
        line(g,[[-495,y],[0,y+1],[486,y-1]],i%2?"#ffff922f":"#34481d23",.6*zoom);
      }
    });
    const s=[4,19,104][level];
    const cell=(i,j)=>[s*(i+(j%2)*.5),s*j*.89];
    for(let j=-2;j<402/s+3;j++)for(let i=-1;i<760/s+2;i++){
      const [x,y]=cell(i,j);
      const points=Array.from({length:6},(_,k)=>{
        const a=k*Math.PI/3+Math.PI/6;
        return [x+s*.55*Math.cos(a),y+s*.55*Math.sin(a)];
      });
      polygon(g,points,r()>.5?"#edf58013":"#23581e10","#37522238",s*.045);
      if(s>6)for(let k=0;k<7;k++)dot(g,x+(r()-.5)*s*.66,y+(r()-.5)*s*.6,r()*s*.05,"#8596484a");
    }
    grain(g,12,seed);
  },1.7);
  return ctx=>ctx.drawImage(body,0,0,760,400);
}
