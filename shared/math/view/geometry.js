import { line, dot, label, polygon, group } from "./draw.js";
import { cross, dotProduct, interpolate } from "../models/plane.js";

export function arc(ctx,center,r,start,end,color,width=2,dash=[]) {
  if(!(r>0)) return;
  ctx.save();
  ctx.strokeStyle=color;
  ctx.lineWidth=width; ctx.setLineDash(dash); ctx.beginPath();
  ctx.arc(...center,r,start,end,end<start);
  ctx.stroke();
  ctx.restore();
}

export function triangle(ctx,points,p,{fill=p.soft,names=["A","B","C"],size=18,edges=true,right=-1}={}) {
  polygon(ctx,points,fill,edges?p.ink:null,2);
  const [x,y]=points.reduce(([x,y],[a,b])=>[x+a/3,y+b/3],[0,0]);
  points.forEach(([a,b],i)=>{
    const d=Math.hypot(a-x,b-y);
    if(!d) return;
    if(names[i]) label(ctx,names[i],a+size*(a-x)/d,b+size*(b-y)/d,{size,color:p.ink});
    if(i===right){
      const theta=Math.atan2(points[(i+1)%3][1]-b,points[(i+1)%3][0]-a);
      const u=points[(i+2)%3];
      const side=Math.sign((u[1]-b)*Math.cos(theta)-(u[0]-a)*Math.sin(theta));
      group(ctx,{x:a,y:b,angle:theta},()=>{
        const r=size*0.68;
        line(ctx,[[r,0],[r,r*side],[0,r*side]],p.ink,1.8);
      });
    }
  });
}

export function segmentMarks(ctx,a,b,color,n=1,size=6) {
  const center=interpolate(a,b,0.5);
  const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
  group(ctx,{x:center[0],y:center[1],angle},()=>{
    for(let i=0;i<n;i++){
      const d=(i-(n-1)/2)*5;
      line(ctx,[[d,-size],[d,size]],color,2);
    }
  });
}

// A ruled outline of a solid. Convex polyhedra use outward-oriented face vertices.
// Front-facing edges are continuous, back edges are drawn dashed before the faces.
export function polyhedron(ctx,cam,vertices,faces,p,{colors=[p.soft,p.glow,p.paper],hidden=true}={}){
  const projected=vertices.map(cam.project);
  const edges=new Map();
  const sub=(a,b)=>a.map((v,i)=>v-b[i]);
  const visible=[];
  faces.forEach((face,index)=>{
    const [a,b,c]=face.map(i=>vertices[i]);
    const front=dotProduct(cross(sub(b,a),sub(c,a)),cam.normal)>1e-10;
    if(front) visible.push(index);
    face.forEach((v,i)=>{
      const w=face[(i+1)%face.length];
      const key=[Math.min(v,w),Math.max(v,w)].join("/");
      if(front || !edges.has(key)) edges.set(key,{a:projected[v],b:projected[w],front});
    });
  });
  for(const i of visible) polygon(ctx,faces[i].map(v=>projected[v]),colors[i%colors.length]);
  if(hidden) for(const {a,b,front} of edges.values()) if(!front) line(ctx,[a,b],p.ink+"91",1.3,[5,6]);
  for(const {a,b,front} of edges.values()) if(front) line(ctx,[a,b],p.ink,2.1);
  return projected;
}
export function compass(ctx,center,end,sweep,p){
  const [x,y]=center;
  const len=Math.hypot(end[0]-x,end[1]-y);
  const start=Math.atan2(end[1]-y,end[0]-x);
  arc(ctx,center,len,start,start+sweep,p.mark,2);
  line(ctx,[center,[x+Math.cos(start+sweep)*len,y+Math.sin(start+sweep)*len]],p.ink,1.4,[4,3]);
  dot(ctx,x,y,3.8,p.ink);
}
