import { line,polygon } from "../view/draw.js";

// A steady stream in a vertical plane. Equal time steps sample a ballistic
// path. Cross section narrows as speed grows (constant discharge along it).
// The reservoir tracks transfer without a transit delay.
export function waterJet(ctx,[x,y],[a,b],time,width,{glint="#e8fff3",ink="#247988",bend}={}){
  if(width<=0||b<=y)return;
  const dx=a-x,dy=b-y,k=bend??(dx?1:.8);
  const at=t=>[x+t*dx,y+dy*((1-k)*t+k*t*t)];
  const source=Math.hypot(dx,dy*(1-k));
  const edge=(t,f)=>{
    const u=dy*(1-k+2*k*t),v=Math.hypot(dx,u),r=f*width*.5*Math.sqrt(source/v);
    const [X,Y]=at(t);
    return [X-u*r/v,Y+dx*r/v];
  };
  const path=d=>Array.from({length:37},(_,i)=>edge(i/36,d));
  polygon(ctx,[...path(-1),...path(1).reverse()],ink,"#103b4679",1.3);
  line(ctx,path(.38),glint,Math.max(.7,width*.12));
  for(let i=0;i<5;i++){
    const t=(time*1.72+i/5)%1;
    line(ctx,[edge(t,-.42),edge(Math.min(1,t+.055),-.42)],"#c8fffaee",Math.max(.8,width*.17));
  }
}
