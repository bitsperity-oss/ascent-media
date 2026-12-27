import { gradient,layer,ellipse } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { grain } from "./fibre.js";
import { random } from "../core/numbers.js";

// The exact outer radius of each annual band is independent of the bark.
// Rays, pores and cracks supply texture without displacing a boundary.
export function treeRings(radii,seed=113){
  if(!radii.length||radii.length>80||radii.some((r,i)=>!Number.isFinite(r)||r<=(radii[i-1]??0)))
    throw RangeError("Zunehmende Radien für den Stammquerschnitt angeben");
  const rand=random(seed),size=282,unit=size/radii.at(-1),center=size+16;
  const faces=layer(2*center,2*center,c=>{
    c.translate(center,center);
    for(let i=radii.length-1;i>=0;i--){
      const r=unit*radii[i],inner=unit*(radii[i-1]??0);
      const ink=c.createRadialGradient(0,0,inner,0,0,r);
      for(const [k,v] of [[0,"#dfa35d"],[.11,"#ffdb98"],[.46,"#f7c276"],[.83,"#d98d49"],[.96,"#ab5028"],[1,"#72361a"]])ink.addColorStop(k,v);
      dot(c,0,0,r,ink,"#642415",1.3);
      for(let j=0;j<90;j++){
        const a=rand()*Math.PI*2,u=inner+(r-inner)*rand();
        const length=rand()*.28;
        c.beginPath();c.arc(0,0,u,a,a+length);c.strokeStyle=j%3?"#fffa952e":"#671b152d";c.lineWidth=.5+rand()*1.7;c.stroke();
      }
    }
    for(let i=0;i<580;i++){
      const a=rand()*Math.PI*2,u=Math.cos(a),v=Math.sin(a);
      const start=rand()*size*.9,end=Math.min(size,start+8+rand()*184);
      line(c,[[start*u,start*v],[end*u,end*v]],i%2?"#5c24082f":"#fffa9930",rand()*1.9);
    }
    for(let i=0;i<14;i++){
      const a=rand()*Math.PI*2,u=Math.cos(a),v=Math.sin(a),s=size*(.35+.46*rand());
      line(c,[[s*u,s*v],[(s+9)*u+4,(s+9)*v],[size*u,size*v]],"#68270673",1.4);
    }
    dot(c,0,0,4.7,"#682e13");
    grain(c,19,seed,2);
  },1.7);
  return (ctx,x,y,n,scale,{light=false,highlight=0}={})=>{
    if(!Number.isInteger(n)||n<0||n>=radii.length||!(scale>0))throw Error("Jahreszahl und Maßstab prüfen");
    const r=radii[n]*scale;
    group(ctx,{x,y},()=>{
      ellipse(ctx,2,7,r+12,r+9);ctx.fillStyle="#130c0b94";ctx.fill();
      dot(ctx,0,0,r+7,"#3b1b10","#251711",3);
      const bark=random(seed+61);
      for(let i=0;i<Math.ceil(r*3.1);i++){
        const t=i*2.39,u=Math.cos(t),v=Math.sin(t),s=r+4+5*bark();
        line(ctx,[[r*u,r*v],[s*u,s*v]],i%3?"#895030":"#c8874c",2.5);
      }
      group(ctx,{},()=>{
        ellipse(ctx,0,0,r);ctx.clip();
        const d=center*scale/unit;
        ctx.drawImage(faces,-d,-d,2*d,2*d);
        if(light)dot(ctx,0,0,r,gradient(ctx.createLinearGradient(-r,-r,r,r),"#fff0aa50","#fff0aa00","#401a0b8d"));
        if(highlight>0&&n>0){
          const u=radii[n-1]*scale;
          group(ctx,{opacity:highlight},()=>dot(ctx,0,0,(r+u)/2,null,"#ffff9a88",r-u));
        }
      });
      dot(ctx,0,0,r,null,"#40150e",1.6);
    });
  };
}
