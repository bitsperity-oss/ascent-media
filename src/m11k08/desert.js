import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463;
const oval=(ctx,x,y,rx,ry,color)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fillStyle=color;ctx.fill();};
export const board=ground(W,H);
export const sand=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,W,H),"#f3d6a0","#e5bb7c","#cf9a5c");g.fillRect(0,0,W,H);
  const r=random(6);for(let k=0;k<5;k++){const x=r()*W,y=r()*H,s=200+r()*150,q=g.createRadialGradient(x,y,0,x,y,s);g.fillStyle=gradient(q,k%2?"#fff0c84d":"#b0743c33","#e5bb7c00");g.fillRect(0,0,W,H);}
  for(let k=0;k<150;k++){const x=r()*W,y=r()*H,n=26+r()*46,b=4+r()*5;for(const [d,c] of [[0,"#a96f3a2e"],[3,"#fff3cf59"]]){g.beginPath();g.moveTo(x,y+d);g.quadraticCurveTo(x+n/2,y+d-b*2,x+n,y+d);g.lineWidth=2.4;g.strokeStyle=c;g.stroke();}}
  for(let i=0;i<34;i++){const x=r()*W,y=r()*H,s=2+r()*4;oval(g,x+2,y+2,s*1.3,s*.8,"#8a5a3044");oval(g,x,y,s*1.2,s*.8,"#a9764a");}
  grain(g,9,7);
},1.5);
export const NEST=[210,330];
// The outward run, given as velocity in steps per second towards east and north.
export const RUN=12;
export const east=t=>t<4?52+20*Math.sin(t*2.1):t<6.5?-34-10*Math.sin(t*3):60+22*Math.sin(t*1.7);
export const north=t=>26+34*Math.sin(t*1.25+.6)-(t>8?16:0);
const DT=.02,track=(()=>{const p=[[0,0]];for(let i=0;i<RUN/DT;i++){const t=(i+.5)*DT,[x,y]=p.at(-1);p.push([x+east(t)*DT,y+north(t)*DT]);}return p;})();
export const SCALE=.9;
export function where(t){const s=Math.max(0,Math.min(RUN/DT,t/DT)),i=Math.min(track.length-2,Math.floor(s)),u=s-i;return [0,1].map(c=>track[i][c]+(track[i+1][c]-track[i][c])*u);}
export const spot=([x,y])=>[NEST[0]+x*SCALE,NEST[1]-y*SCALE];
export const trail=t=>[...track.slice(0,Math.floor(t/DT)+1).filter((_,i)=>i%6===0),where(t)].map(spot);
export function nest(ctx,x=NEST[0],y=NEST[1],s=1){group(ctx,{x,y,sx:s,sy:s},()=>{oval(ctx,4,5,40,26,"#8a5a3055");oval(ctx,0,0,37,24,"#dcae70");oval(ctx,0,-2,26,16,"#c08a50");oval(ctx,0,-1,12,8,"#3a2416");});}
export function ant(ctx,x,y,angle,step,s=1,stilts=0){
  group(ctx,{x,y,angle,sx:s,sy:s},()=>{
    oval(ctx,-2,5+stilts*7,27,9,"#6a401e44");
    for(const side of [-1,1])for(let k=0;k<3;k++){
      const w=Math.sin(step+(k+(side>0?1:0))%2*Math.PI)*6,x0=5-k*5,out=17+stilts*13;
      line(ctx,[[x0,side*3],[x0+(1-k)*7+w*.4,side*out*.62],[x0+(1-k)*13+w,side*out]],"#4a2413",2.6);
      if(stilts>0)line(ctx,[[x0+(1-k)*9+w*.6,side*out*.75],[x0+(1-k)*13+w,side*out]],"#fff6de",4);
    }
    oval(ctx,-15,0,11,7.5,"#3a1a10");oval(ctx,0,0,8.5,4.6,"#8c4322");oval(ctx,13,0,7,6,"#7a3a1e");
    for(const side of [-1,1])line(ctx,[[17,side*3],[25,side*8],[33,side*5+Math.sin(step*.5)*2]],"#4a2413",2);
    oval(ctx,-17,-2.5,4,2,"#ffffff55");
  });
}
export { group,line,polygon,dot,box,label,glow,oval };
