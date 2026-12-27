import { random } from "../core/numbers.js";
import { delta3,move3,unit3,shadow3 } from "../models/space-frame.js";
import { cross } from "../models/plane.js";
import { line,group } from "../view/draw.js";

// A rigid axis and short, drooping side shoots in world coordinates.
// The shadow is the projection of these SAME twigs onto z = level.
export function firBough(a,b,{seed=421,level=0}={}){
  const rand=random(seed),v=delta3(a,b),u=unit3(v);
  const side=unit3(cross(Math.abs(u[2])<.9?[0,0,1]:[0,1,0],u));
  const across=unit3(cross(u,side));
  const leaves=[];
  for(let i=0;i<35;i++){
    const along=.09+i*.025,turn=i*2.39;
    const A=move3(a,v,along),scale=.54*(.59+.69*rand())*(1.4-along);
    const dir=move3(move3(u,side,Math.cos(turn)*1.5),across,Math.sin(turn)*1.04);
    dir[2]-=.73;
    const B=move3(A,dir,scale),needles=[];
    for(let j=0;j<68;j++){
      const t=rand(),P=move3(A,dir,t*scale),phi=j*2.4;
      const blade=move3(move3(dir,side,Math.cos(phi)*1.42),across,Math.sin(phi)*1.5);
      const Q=move3(P,blade,(.048+.073*rand())*(1-.46*t));
      const light=Q[2]>P[2];
      needles.push({P,Q,ink:light?["#568338","#91a841","#cabc4d"][j%3]:["#143d31","#214c37","#365c36"][j%3]});
    }
    leaves.push({A,B,turn,needles});
  }
  const trunk=Array.from({length:49},(_,i)=>move3(a,v,i/48));
  return (ctx,c,{shadow=false}={})=>{
    const project=P=>c.project(shadow?shadow3(P,2,level):P);
    const distance=s=>c.depth(s.B);
    const sorted=leaves.toSorted((a,b)=>distance(a)-distance(b));
    const shade="#173127";
    function shoot({A,B,needles}){
      line(ctx,[project(A),project(B)],shadow?shade:"#604320",3.1);
      const groups=new Map();
      for(const {P,Q,ink} of needles){
        const color=shadow?shade:ink;
        if(!groups.has(color))groups.set(color,[]);
        groups.get(color).push([project(P),project(Q)]);
      }
      for(const [color,lines] of groups){
        ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=shadow?1.4:1.75;
        for(const [p,q] of lines){ctx.moveTo(...p);ctx.lineTo(...q);}
        ctx.stroke();
      }
    }
    const front=s=>c.depth(s.B)>c.depth(s.A);
    group(ctx,{},()=>{
      for(const s of sorted)if(!front(s))shoot(s);
      for(let j=1;j<trunk.length;j++){
        const pair=[project(trunk[j-1]),project(trunk[j])];
        const w=(1-j/60)*14+3;
        line(ctx,pair,shadow?shade:"#382515",w+2);
        if(!shadow)line(ctx,pair.map(([x,y])=>[x-1.6,y-1.6]),j%4?"#996235":"#855436",w*.62);
      }
      for(const s of sorted)if(front(s))shoot(s);
    });
  };
}
