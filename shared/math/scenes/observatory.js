import { revolution } from "../models/revolution.js";
import { landscape } from "../material/valley.js";
import { meshLayer } from "../view/mesh-buffer.js";
import { turned,clay } from "../view/turned.js";
import { orbit } from "../view/solid.js";
import { ellipse } from "../view/surface.js";
import { line,box,label } from "../view/draw.js";

// A geometric study of the envelope. Lights and ribs are surface
// markings and do not cut holes in the idealised measurement model.
export function observatory(){
  const sky=landscape(),render=meshLayer([80,12,348,369],1.6);
  const base=revolution("cylinder",3,5),roof=revolution("hemisphere",3);
  const shell=clay([204,226,217]),sand=clay([195,156,107]);
  function patina(q,n,part,eye){
    if(part==="base")return [248,198,98];
    const a=Math.atan2(q[1],q[0]);
    const v=Math.abs(Math.sin(a*7));
    const b=.06*Math.cos(q[2]*24+a)+.02*Math.sin(a*76);
    const tint=v<.05?.53:v<.14?1.12:.9;
    return shell(q,n,part,eye).map((x,i)=>x*(tint+b)*(i?.92:.65)+12);
  }
  function wall(q,n,part,eye){
    if(part==="top")return [250,188,82];
    const a=Math.atan2(q[1],q[0])+.22;
    const z=q[2];
    if(z>4.65||z<.42||Math.abs(z-2.4)<.085)return [79,79,67];
    if(Math.cos(a*11)>.48&&((z>3.1&&z<4.2)||(z>.95&&z<1.88)))
      return Math.cos(a*11)>.82?[255,223,131]:[255,175,67];
    return sand(q,n,part,eye).map(x=>x*(.79+.02*Math.cos(23*a)));
  }
  return (ctx,{gap=0,labels=true,pitch=.29}={})=>{
    sky(ctx,760,400,"night",77);
    const c=orbit({yaw:.25,pitch,scale:32,center:[254,331]});
    ellipse(ctx,254,339,151,38);ctx.fillStyle="#04141491";ctx.fill();
    render(ctx,c,mesh=>{
      turned(mesh,base,{material:wall,columns:132,rings:47});
      turned(mesh,roof,{material:patina,columns:140,rings:27,origin:[0,0,5+gap]});
    });
    if(!labels)return;
    const edge="#f7eccc";
    const low=c.project([0,0,0])[1],high=c.project([0,0,5])[1];
    line(ctx,[[388,low],[388,high]],edge,2.4);
    for(const y of [low,high])line(ctx,[[376,y],[399,y]],edge,2.4);
    box(ctx,422,210,239,125,"#0b2529db",12);
    label(ctx,"h = 5 m",539,246,{size:31,color:edge});
    label(ctx,"r = 3 m",539,300,{size:31,color:edge});
  };
}
