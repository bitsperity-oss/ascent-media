import { group,line,polygon,dot,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { random } from "../../shared/math/core/numbers.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463,N=400,RATE=15,SECONDS=44,FALCON=20;
export const board=ground(W,H);
export const dusk=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#2a3a6e","#6d5f8f","#d98a78","#f7c98a");g.fillRect(0,0,W,H);
  glow(g,640,400,260,.8,"255,226,160");
  const r=random(21);for(let k=0;k<3;k++){const y=404+k*18;polygon(g,[[0,H],...Array.from({length:45},(_,i)=>[i*20,y-(8-k*2)*Math.sin(i*.31+k*2)-r()*(k?7:3)]),[W,H]],["#7a5a72","#4d3f5c","#2a2a42"][k]);}
},1.5);
const STEPS=RATE*SECONDS;
const turn=(x,limit,hold)=>Math.abs(x)>limit?(x-Math.sign(x)*limit)*hold:0;
// One step for every bird: three arrows from its seven nearest neighbours, added up.
// Far from the roost each bird also turns back, so the flock stays in the picture.
function flight(){
  const all=new Float32Array((STEPS+1)*N*3),hawk=new Float32Array((STEPS+1)*3),r=random(5),p=new Float32Array(N*3),v=new Float32Array(N*3),near=new Int16Array(N*7),dt=1/RATE,d=new Float64Array(7),f=[-14,2.4,-1];let g=[6,0,0];
  for(let i=0;i<N;i++){p[3*i]=(r()-.5)*17;p[3*i+1]=(r()-.5)*7;p[3*i+2]=(r()-.5)*8;const q=r()*6.283;v[3*i]=Math.cos(q)*3;v[3*i+1]=(r()-.5)*1.4;v[3*i+2]=Math.sin(q)*3;}
  all.set(p,0);hawk.set(f,0);let s=0;
  // The film asks for a moment, and only the steps up to there are worked out.
  const until=goal=>{while(s<goal){s++;
    // Last time's neighbours bound the search, so most birds are ruled out by one coordinate.
    if(s%5===1)for(let i=0;i<N;i++){
      const o=i*7,x=p[3*i],y=p[3*i+1],z=p[3*i+2];let far=1e9;
      if(s>1){far=0;for(let k=0;k<7;k++){const j=3*near[o+k],ex=p[j]-x,ey=p[j+1]-y,ez=p[j+2]-z;far=Math.max(far,ex*ex+ey*ey+ez*ez);}far+=1e-4;}
      d.fill(far);
      for(let j=0;j<N;j++){
        const ex=p[3*j]-x;if(ex*ex>=d[6]||j===i)continue;const ey=p[3*j+1]-y,ez=p[3*j+2]-z,q=ex*ex+ey*ey+ez*ez;if(q>=d[6])continue;
        let k=6;while(k>0&&d[k-1]>q){d[k]=d[k-1];near[o+k]=near[o+k-1];k--;}d[k]=q;near[o+k]=j;
      }
    }
    const t=s*dt,old=v.slice(),wake=Math.min(1,Math.max(.05,(t-3)/7));
    if(t>FALCON){
      if(t<FALCON+2.6){const m=[0,0,0];for(let i=0;i<N*3;i++)m[i%3]+=p[i]/N;const e=m.map((q,c)=>q-f[c]),n=Math.hypot(...e)||1;g=g.map((q,c)=>q*.82+e[c]/n*6.6*.18);}
      if(t>FALCON+2.6){g[1]+=5*dt;g[0]+=3*dt;}
      for(let c=0;c<3;c++)f[c]+=g[c]*dt;
    }
    hawk.set(f,s*3);
    for(let i=0;i<N;i++){
      const o=3*i,x=p[o],y=p[o+1],z=p[o+2];let ax=0,ay=0,az=0,mx=0,my=0,mz=0,vx=0,vy=0,vz=0;
      for(let k=0;k<7;k++){
        const j=3*near[i*7+k],ex=p[j]-x,ey=p[j+1]-y,ez=p[j+2]-z,q=Math.max(.02,ex*ex+ey*ey+ez*ez);
        mx+=ex/7;my+=ey/7;mz+=ez/7;vx+=old[j]/7;vy+=old[j+1]/7;vz+=old[j+2]/7;
        if(q<.7){const w=(.7/q-1)*2.6;ax-=ex*w;ay-=ey*w;az-=ez*w;}
      }
      ax+=wake*((vx-old[o])*2.4+mx*.9);ay+=wake*((vy-old[o+1])*2.4+my*.9);az+=wake*((vz-old[o+2])*2.4+mz*.9);
      const ex=x-f[0],ey=y-f[1],ez=z-f[2],q=ex*ex+ey*ey+ez*ez,flee=t>FALCON&&q<7?30*(1-q/7)/Math.sqrt(q+.1):0;
      v[o]+=(ax+ex*flee-turn(x,3.6,1.1))*dt;v[o+1]+=(ay+ey*flee-turn(y,.9,3))*dt;v[o+2]+=(az+ez*flee-turn(z,2.4,1.4))*dt;
      const n=Math.sqrt(v[o]**2+v[o+1]**2+v[o+2]**2),l=Math.min(flee?5.5:3.6,Math.max(1.8,n))/(n||1);
      for(let c=0;c<3;c++){v[o+c]*=l;p[o+c]+=v[o+c]*dt;}
    }
    all.set(p,s*N*3);
  }};
  return {all,hawk,until};
}
let sky;
function sample(name,step,at,t){
  sky??=flight();const s=Math.min(STEPS-.001,Math.max(0,t*RATE)),k=Math.floor(s),u=s-k,o=k*step+at;sky.until(k+1);const list=sky[name];
  return [0,1,2].map(c=>list[o+c]+(list[o+step+c]-list[o+c])*u);
}
export const place=(i,t)=>sample("all",N*3,i*3,t);
export const falcon=t=>sample("hawk",3,0,t);
export function project([x,y,z]){const s=52*15/(15+z);return [W/2+x*s,205-y*s,s/52];}
export function bird(ctx,x,y,s,angle,flap,color){
  group(ctx,{x,y,angle,sx:s,sy:s},()=>{for(const q of [-1,1])polygon(ctx,[[3.4,0],[1.6,q*4*flap+q],[-3.2,q*(11*flap+1.5)],[-1.6,q*3.6*flap+q*.6],[-3,0]],color);polygon(ctx,[[7,0],[4.6,-1.5],[0,-1.8],[-5,-.9],[-9.5,-2.3],[-8.4,0],[-9.5,2.3],[-5,.9],[0,1.8],[4.6,1.5]],color);});
}
export function flock(ctx,t,copies=1,color="#1c1f38"){
  const r=random(77);
  for(let i=0;i<N;i++){
    const a=place(i,t),b=place(i,t+.08),[x,y,s]=project(a),[u,v]=project(b),turn=Math.atan2(v-y,u-x),phase=r()*6.283;
    for(let c=0;c<copies;c++){const dx=c?(r()-.5)*42:0,dy=c?(r()-.5)*32:0;bird(ctx,x+dx*s,y+dy*s,s*(copies>1?.62:.86),turn,.35+.65*Math.abs(Math.sin(t*9+phase+c)),color);}
  }
}
export { group,line,polygon,dot,label,glow };
