import { group,dot,box,polygon,line } from "../view/draw.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { orbit } from "../view/solid.js";
import { faceSigns,roundProfile } from "../models/study-solid.js";
import { wood } from "./wood.js";
import { lantern } from "./cottage.js";
import { random } from "../core/numbers.js";

const ink="#211d25",rim="#fce2a1";
function stoneWall(){
  return layer(192,192,c=>{
    wood(c,192,192,471);
    for(let i=0;i<8;i++){
      const y=24*i;
      box(c,0,y,192,23,i%2?"#78331860":"#91442060");
      line(c,[[0,y],[192,y]],"#5b301f",3);
      line(c,[[0,y+2],[192,y+2]],"#f4c783",1.3);
    }
    for(let i=0;i<4;i++){
      const x=49+i%2*94,y=49+Math.floor(i/2)*93;
      box(c,x-29,y-29,58,58,"#462822",3,"#f8cb85");
      box(c,x-22,y-22,44,44,"#ffc24f",1);
      lantern(c,[x,y],51,"#ffc455",1);
      for(const path of [[[x-24,y],[x+24,y]],[[x,y-24],[x,y+24]]])line(c,path,"#5d3522",5);
      box(c,x-35,y+27,70,6,"#452318");
    }
  },1.35);
}
function tiles(){
  const r=random(317);
  return layer(192,192,c=>{
    box(c,0,0,192,192,"#8a3023");
    for(let j=0;j<12;j++)for(let i=-1;i<9;i++){
      const x=i*24+j%2*12,y=j*16;
      box(c,x,y,24,17,["#bd5635","#d47542","#b6472c","#ca6037"][Math.floor(r()*4)],2,"#702918");
      line(c,[[x+2,y+2],[x+20,y+2]],"#efab65",1.8);
    }
  },1.5);
}
// All cameras here are level about the screen vertical and orthographic.
// Each planar texture uses the two material axes of its actual face.
export function studyWorkshop(){
  const pine=layer(226,226,c=>wood(c,226,226,93),1.6);
  const wall=stoneWall(),roof=tiles();
  function paint(ctx,shape,{x=380,y=274,scale=96,yaw=0,pitch=.38,style="pine",silhouette=false,
    edge=ink,weight=2.2,accent=0,hidden=false}={}){
    const c=orbit({center:[x,y],scale,yaw,pitch});
    const {w,h,kind}=shape;
    if(shape.panels){
      const signs=faceSigns(shape,c);
      const visible=i=>signs[i]>1e-8;
      shape.panels.forEach((f,i)=>{
        if(!visible(i))return;
        const pts=f.vertices.map(c.project);
        if(silhouette){polygon(ctx,pts,ink,ink,1);return;}
        const O=c.project(f.at([0,f.h])),U=c.project(f.at([f.w,f.h])),V=c.project(f.at([0,0]));
        const tile=style==="wall"&&Math.abs(f.normal[2])<.001?wall:style==="roof"?roof:pine;
        const along=Math.cos(yaw)*f.normal[0]+Math.sin(yaw)*f.normal[1];
        const shade=.38+(along*.22)-f.normal[2]*.32;
        group(ctx,{},()=>{
          polygon(ctx,pts,"#b3703a");ctx.clip();
          group(ctx,{},()=>{
            ctx.transform(U[0]-O[0],U[1]-O[1],V[0]-O[0],V[1]-O[1],...O);
            ctx.drawImage(tile,0,0,1,1);
          });
          group(ctx,{opacity:shade},()=>polygon(ctx,pts,"#3d1d25"));
          group(ctx,{opacity:accent},()=>polygon(ctx,pts,"#ffd968"));
        });
        polygon(ctx,pts,null,edge,weight);
      });
      if(hidden&&!silhouette){
        for(const e of shape.edges)if(!e.sides.some(visible))
          line(ctx,[e.a,e.b].map(c.project),edge,weight*.87,[6,6]);
      }
      return c;
    }
    const profile=roundProfile(shape,pitch);
    const r=scale*w/2,b=profile.depth*scale,H=profile.rise*scale;
    const paint=colors=>silhouette?ink:gradient(ctx.createLinearGradient(-r,0,r,0),...colors);
    const body=paint(style==="tower"?["#46201a","#b26d37","#f3d288","#bc6d34","#5c3022"]:
      style==="roof"?["#652c2a","#ba5131","#f6aa5d","#aa3922","#491f1b"]:
        ["#713e26","#f2bb67","#ffe099","#d59752","#723a1f"]);
    group(ctx,{x,y},()=>{
      function finish(fill){
        ctx.closePath();ctx.fillStyle=fill;ctx.fill();
        if(silhouette)return;
        if(accent)group(ctx,{opacity:accent},()=>{ctx.fillStyle="#ffcc5e";ctx.fill();});
        ctx.strokeStyle=edge;ctx.lineWidth=weight;ctx.stroke();
      }
      if(kind===6){
        const y0=-r*Math.cos(pitch);
        const sheen=style==="globe"?["#fff6c4","#b5e3b2","#4caca9","#116064","#193d41"]:
          ["#fff4c0","#ffd887","#dd8d47","#95391e","#562620"];
        const mat=gradient(ctx.createRadialGradient(-r*.4,y0-r*.42,r*.04,-r*.13,y0-r*.16,r*1.14),...sheen);
        ellipse(ctx,0,y0,r);finish(silhouette?ink:mat);
      }else if(kind===4){
        ctx.beginPath();ctx.moveTo(-r,-H);ctx.lineTo(r,-H);
        ctx.ellipse(0,0,r,b,0,0,Math.PI);finish(body);
        if(!silhouette&&style==="tower"){
          for(const k of [.13,.84]){
            ctx.beginPath();ctx.ellipse(0,-k*H,r,b,0,0,Math.PI);ctx.strokeStyle="#754226";ctx.lineWidth=2;ctx.stroke();
          }
          for(let j=0;j<10;j++){
            const t=j*Math.PI/5-yaw,cos=Math.cos(t);
            if(cos<.16)continue;
            group(ctx,{x:r*Math.sin(t),y:-H*.5+b*cos,sx:r*.37*cos,sy:H*.37},()=>{
              box(ctx,-.5,-.5,1,1,"#47271d",.09);
              box(ctx,-.34,-.4,.68,.8,"#ffdb68",.06);
              box(ctx,-.06,-.44,.12,.88,"#72361e");
            });
          }
        }
        if(b>.05&&!silhouette){
          ellipse(ctx,0,-H,r,b);
          finish(gradient(ctx.createLinearGradient(-r,-H,r,-H),"#ffe29e","#e8b462","#ae632e"));
        }
      }else{
        const t=profile.tangent;
        if(t===null)ellipse(ctx,0,0,r,b);
        else{
          ctx.beginPath();ctx.moveTo(0,-H);
          ctx.ellipse(0,0,r,b,0,t,Math.PI-t);
        }
        finish(body);
        if(style==="roof"&&!silhouette){
          for(let j=0;j<14;j++){
            const a=j*Math.PI/7+yaw,v=Math.sin(a);
            if(t!==null&&v<Math.sin(t))continue;
            line(ctx,[[0,-H],[r*Math.cos(a),b*v]],"#441c17a3",1.2);
          }
          dot(ctx,0,-H,2.1,rim);
        }
      }
    });
    return c;
  }
  return paint;
}
