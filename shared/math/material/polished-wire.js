import { dotProduct } from "../models/plane.js";
import { move3,unit3 } from "../models/space-frame.js";
import { roundBuffer } from "../view/round-buffer.js";

export const alloys={gold:[236,155,64],copper:[202,95,40],pearl:[242,213,167],teal:[32,170,165],scarlet:[238,67,42],silk:[245,214,129]};
const sun=[0,0,1],rim=unit3([-.89,.17,.48]);

// Project the lights into the orthonormal camera frame once per view.
function finish(c,pixels){
  const axes=[0,1].map(j=>c.directions.map(d=>d[j]/c.unit));
  const project=v=>[dotProduct(v,axes[0]),dotProduct(v,axes[1]),dotProduct(v,c.normal)];
  const [a,b,d]=project(sun),[u,v,w]=project(rim),[l,m,n]=project(unit3(move3(c.normal,sun)));
  const [s,t,h]=project([1,0,0]);
  return ([red,green,blue],alpha)=>(index,x,y,z)=>{
    const up=a*x+b*y+d*z;
    const bright=.21+.59*Math.max(0,up)+.22*Math.max(0,u*x+v*y+w*z)+.28*z;
    const k=Math.max(0,l*x+m*y+n*z),k2=k*k,k4=k2*k2,k8=k4*k4;
    const j=2*z*up-d-.42,side=2*z*(s*x+t*y+h*z)-h+.8;
    const shine=.86*k8*k8*k2+.54/(1+55*j*j)**2+.35/(1+130*side*side)**2;
    const i=index*4;
    pixels[i]=red*bright+255*shine+2;pixels[i+1]=green*bright+240*shine+9;
    pixels[i+2]=blue*bright+201*shine+14;pixels[i+3]=alpha;
  };
}

export function polishedWire({view=[0,0,760,400],density=1.6}={}){
  const [l,t,w,h]=view;
  const canvas=document.createElement("canvas");
  const W=canvas.width=Math.ceil(w*density),H=canvas.height=Math.ceil(h*density);
  const ctx=canvas.getContext("2d"),image=ctx.createImageData(W,H);
  const buffer=roundBuffer(W,H);
  return function(target,c,objects,{ghost=[],opacity=1}={}){
    if(c.oblique)throw RangeError("Senkrechte Kameraprojektion erwartet");
    const scale=c.unit*density;
    const project=q=>{
      const [x,y]=c.project(q);
      return [(x-l)*density,(y-t)*density,c.depth(q)*scale];
    };
    buffer.clear();image.data.fill(0);
    const shade=finish(c,image.data);
    // Ghosting is an editorial fade of the visible shell, not glass.
    // Use the nearest surface at every pixel, including crossings.
    const render=({shape,alloy="gold"},alpha)=>{
      const {path,closed,radius}=shape;
      const ink=shade(alloys[alloy]??alloy,alpha),r=radius*scale;
      const pts=path.map(project);
      if(pts.length===1)buffer.sphere(pts[0],r,ink);
      for(let i=closed?0:1;i<pts.length;i++)buffer.sweep(pts.at(i-1),pts[i],r,ink);
    };
    if(opacity>0)for(const obj of ghost)render(obj,255*opacity);
    for(const obj of objects)render(obj,255);
    ctx.putImageData(image,0,0);
    target.drawImage(canvas,l,t,w,h);
  };
}
