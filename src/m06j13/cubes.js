import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { cottage } from "../../shared/math/material/cottage.js";
import { grain } from "../../shared/math/material/fibre.js";

export const W=880,H=463,GROUND=410;
export const floor=layer(W,H,g=>{g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#17233f","#2b3f63","#1f3350");g.fillRect(0,0,W,H);dot(g,440,GROUND-10,420,gradient(g.createRadialGradient(440,GROUND-10,20,440,GROUND-10,420),"#ffdf9c33","#ffdf9c00"));grain(g,8,19);},1.4);
const A=[.84,.27],B=[-.84,.27];
// A cuboid of nx by ny by nz cubes with edge s in pixels. The lowest corner stands at (x,y).
export function block(ctx,x,y,s,[nx,ny,nz],{lines=1}={}){
  const p=(a,b,c)=>[x+s*(a*A[0]+b*B[0])-s*(nx*A[0]+ny*B[0]),y+s*(a*A[1]+b*B[1])-s*(nx*A[1]+ny*B[1])-s*c];
  polygon(ctx,[p(0,0,nz),p(nx,0,nz),p(nx,ny,nz),p(0,ny,nz)],"#ffe3a6","#7a4a22",1.4);
  polygon(ctx,[p(0,ny,0),p(nx,ny,0),p(nx,ny,nz),p(0,ny,nz)],gradient(ctx.createLinearGradient(0,y-s*nz,0,y),"#efb45c","#cf8a3c"),"#7a4a22",1.4);
  polygon(ctx,[p(nx,0,0),p(nx,ny,0),p(nx,ny,nz),p(nx,0,nz)],gradient(ctx.createLinearGradient(0,y-s*nz,0,y),"#bd7434","#8d4f26"),"#5d3318",1.4);
  if(lines<=0||s<4)return;
  const c="#5d331866",w=Math.min(2,.6+s/40);
  group(ctx,{opacity:Math.min(1,lines*(s-4)/8)},()=>{
    for(let i=1;i<nx;i++){line(ctx,[p(i,0,nz),p(i,ny,nz)],c,w);line(ctx,[p(i,ny,0),p(i,ny,nz)],c,w);}
    for(let j=1;j<ny;j++){line(ctx,[p(0,j,nz),p(nx,j,nz)],c,w);line(ctx,[p(nx,j,0),p(nx,j,nz)],c,w);}
    for(let k=1;k<nz;k++){line(ctx,[p(0,ny,k),p(nx,ny,k)],c,w);line(ctx,[p(nx,0,k),p(nx,ny,k)],c,w);}
  });
}
// A person of 1.45 m next to a cube, drawn by height in pixels.
export function person(ctx,x,y,h){
  group(ctx,{x,y,sx:h/145},()=>{
    for(const s of [-1,1]){line(ctx,[[s*8,-66],[s*8,-5]],"#375f93",13);line(ctx,[[s*16,-108],[s*24,-66]],"#e8b48c",8);box(ctx,s*8-8,-7,16,8,"#f0ead8",3);}
    box(ctx,-18,-116,36,56,"#e5705a",9);dot(ctx,0,-131,15,"#5a3423");dot(ctx,0,-128,12,"#efbd96");
    polygon(ctx,[[-13,-131],[-8,-143],[8,-143],[13,-131],[0,-136]],"#5a3423");
  });
}
// A house of three storeys, nine metres to the eaves.
export function house(ctx,x,y,m){
  group(ctx,{x,y,sx:m},()=>{
    box(ctx,-5,-9,10,9,"#d9c3a0");polygon(ctx,[[-5.8,-9],[0,-12.4],[5.8,-9]],"#9c4a35");
    for(let f=0;f<3;f++)for(const q of [-3.4,-.7,2])if(f||q!==-.7)box(ctx,q,-8.2+f*3,1.4,1.6,"#ffe6a0");
    box(ctx,-.8,-2.4,1.6,2.4,"#6b4028");
  });
}
export { group,line,box,label,dot };
