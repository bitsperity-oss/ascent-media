import { delta3,move3 } from "../models/space-frame.js";
import { dotProduct,cross } from "../models/plane.js";
import { line,group,dot,polygon } from "../view/draw.js";
import { gradient } from "../view/surface.js";

// Four corners live in world space. Rows of warp and weft are sampled
// on the same ruled patch as its edge bands, including edge-on views.
export function loomFrame(ctx,c,O,A,B,{cloth=1,opacity=1,trim=1,steps=28}={}){
  const u=delta3(O,A),v=delta3(O,B);
  const position=(s,t)=>move3(move3(O,u,s),v,t);
  const at=(s,t)=>c.project(position(s,t));
  const points=[at(0,0),at(1,0),at(1,1),at(0,1)];
  group(ctx,{opacity},()=>{
    if(Math.abs(dotProduct(c.normal,cross(u,v)))>1e-8){
      group(ctx,{opacity:cloth},()=>{
        polygon(ctx,points,gradient(ctx.createLinearGradient(...at(.05,.05),...at(.95,.95)),
          "#edd58c","#fcf1c4","#d19a57","#f4e3a9"));
        for(let i=1;i<steps;i++){
          const f=i/steps;
          line(ctx,[at(f,0),at(f,1)],i%3?"#8e5c3357":"#ad743958",i%3?.86:1.75);
          line(ctx,[at(0,f),at(1,f)],i%5?"#fff7e2aa":"#96502188",i%5?1.1:1.65);
        }
        for(const [x,y,a,b] of [[.06,.06,.94,.06],[.06,.94,.94,.94],[.06,.06,.06,.94],[.94,.06,.94,.94]])
          line(ctx,[at(x,y),at(a,b)],"#693c24a1",2.4,[4,5]);
      });
    }
    group(ctx,{opacity:trim},()=>{
      for(let j=0;j<4;j++){
        const a=points[j],b=points[(j+1)%4];
        line(ctx,[a,b],"#4b2c1f",13);
        line(ctx,[a,b],"#a26539",9);
        line(ctx,[a,b].map(([x,y])=>[x-1.6,y-2.1]),"#f6c276",2.5);
      }
      for(const q of points){
        dot(ctx,...q,9,"#d49040","#442c21",2.5);
        dot(ctx,...q,4.7,"#ffeda1","#78421c",1.3);
      }
    });
  });
  return {position,points};
}
