import { dotProduct } from "../models/plane.js";

export function clay(rgb=[215,142,71]){
  return (pt,n,part,eye)=>{
    const light=Math.max(0,-.52*n[0]-.43*n[1]+.73*n[2]);
    const edge=1-Math.abs(dotProduct(n,eye));
    const b=.48+.68*light+.19*edge**3;
    return rgb.map((v,i)=>v*b+edge**4*(i+1)*11);
  };
}

// A stack of exact horizontal sections. The angular sweep and height
// limits can be cut independently. The exposed meridians and caps are
// part of the same depth test, even when the viewer looks inside.
export function turned(mesh,body,{origin=[0,0,0],start=0,sweep=2*Math.PI,columns=80,
  rings=30,low=0,high=body.h,lower=true,upper=true,material=clay(),walls=true}={}){
  if(!(sweep>=0&&sweep<=2*Math.PI&&high<=body.h&&low>=0&&high>=low&&
    Number.isInteger(columns)&&columns>=3&&Number.isInteger(rings)&&rings>=1))
    throw RangeError("Drehbereich prüfen");
  const {c,vertex,quad,triangle}=mesh;
  const count=Math.max(1,Math.ceil(columns*sweep/(2*Math.PI)));
  const angles=Array.from({length:count+1},(_,i)=>start+i*sweep/count);
  const levels=Array.from({length:rings+1},(_,i)=>low===0&&high===body.h?body.level(i/rings):
    i===rings?high:low+(high-low)*i/rings);
  const v=(q,n,part)=>vertex(q.map((x,i)=>origin[i]+x),material(q,n,part,c.normal));
  const axis=z=>[0,0,z];
  if(sweep>0&&high>low){
    let before;
    for(const z of levels){
      const ring=angles.map(a=>v(body.point(z,a),body.normal(z,a),"side"));
      if(before)for(let j=1;j<=count;j++)quad(before[j-1],before[j],ring[j],ring[j-1]);
      before=ring;
    }
  }
  for(const [z,d,cap] of [[low,-1,lower],[high,1,upper]]){
    if(!cap||!body.radius(z)||!sweep)continue;
    const n=[0,0,d],part=d>0?"top":"base",hub=v(axis(z),n,part);
    const capRing=angles.map(a=>v(body.point(z,a),n,part));
    for(let i=1;i<=count;i++)triangle(hub,capRing[i-1],capRing[i]);
  }
  if(walls&&sweep<2*Math.PI&&high>low)for(const d of [-1,1]){
    const a=angles[d<0?0:count],n=[-d*Math.sin(a),d*Math.cos(a),0];
    const part=d<0?"front":"back";
    const cap=levels.map(z=>[v(axis(z),n,part),v(body.point(z,a),n,part)]);
    for(let j=1;j<=rings;j++)quad(cap[j-1][0],cap[j-1][1],cap[j][1],cap[j][0]);
  }
}
