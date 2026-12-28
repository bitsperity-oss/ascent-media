import { haloLabel } from "../view/halo.js";
import { axial } from "../view/axial.js";
import { meshLayer } from "../view/mesh-buffer.js";
import { turned } from "../view/turned.js";
import { landscape } from "../material/valley.js";
import { dotProduct } from "../models/plane.js";
import { powerHorn } from "../models/power-tail.js";
import { gradient,layer } from "../view/surface.js";
import { box,line,polygon,dot,group,arrow } from "../view/draw.js";

const pi=Math.PI;
function brass(light,mark){
  return ([x,y,z],n,part,eye)=>{
    const facing=dotProduct(n,eye);
    const u=facing<0?n.map(v=>-v):n;
    const dark=facing<0?.55:1;
    const shine=Math.max(0,dotProduct(u,[-.62,-.69,-.38]))**16;
    const stripe=.51+.18*Math.cos(11*u[0]-.2*light+.28*z)+.15*Math.sin(6*u[1]+u[2])+.05*Math.sin(15*z);
    const rim=(1-Math.abs(facing))**3;
    const H=dark*(stripe-.28*u[0]-.18*u[2])+.54*rim;
    const pulse=mark==null?0:Math.exp(-((z-mark)**2)*73);
    return [243*H+shine*130,147*H+shine*147+80*pulse,61*H+shine*207+121*pulse+37*rim];
  };
}

// A finite window with a visible continuation. The blue cross-section
// is computed by the same radius function as both rims of the horn.
export function hornStage(){
  const sky=landscape(),render=meshLayer([],1.35);
  const air=layer(760,400,ctx=>{
    sky(ctx,760,400,"night",819);
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,400),"#08192200","#0f253850","#040f1db7"));
  },1.6);
  return (ctx,p,t,{pitch=-.4,scale=133,origin=[128,195],a=1,x,open=false,fade=.92,
    radiusTrail=false,axis=true,sweep=2*pi,cut=false}={})=>{
    ctx.drawImage(air,0,0,760,400);
    const end=1+(842-origin[0])/(scale*Math.cos(pitch));
    const horn=powerHorn(end,a),z=x===undefined?undefined:x-1;
    const c=axial({length:horn.h,pitch,scale,focus:0,center:origin});
    const from=cut&&x?z:0;
    const material=brass(t,z);
    const segment=(mesh,low,high)=>turned(mesh,horn,{low,high,rings:70,columns:58,start:0,
      sweep,lower:false,upper:false,material});
    if(cut&&x){
      group(ctx,{opacity:.19},()=>render(ctx,c,mesh=>segment(mesh,from,horn.h)));
      if(z>0)render(ctx,c,mesh=>segment(mesh,0,z));
    }else render(ctx,c,mesh=>segment(mesh,0,horn.h));
    line(ctx,c.ring(0,1,0,sweep),"#ffdc87",2.4);
    if(axis){
      const start=c.at(-.6*origin[0]/scale),end=[730,origin[1]];
      line(ctx,[start,end],"#0a1f2eb5",5.2,[8,7]);
      line(ctx,[start,end],"#fffdde",2.2,[8,7]);
      arrow(ctx,[703,origin[1]],end,p.ink,3.2,12);
      haloLabel(ctx,p,"x",726,origin[1]-34,{size:25,halo:"#0a2432",width:6});
    }
    if(x!==undefined){
      const s=horn.section(z),pt=c.at(z),q=c.at(z,s.r);
      if(radiusTrail){
        const trail=Array.from({length:101},(_,i)=>c.project(horn.point(z*i/100,pi)));
        line(ctx,trail,"#ffdd7973",10);line(ctx,trail,"#fff4ba",3.1);
      }
      const ring=c.ring(z,s.r);
      if(!open)polygon(ctx,ring,"#72efda85");
      line(ctx,ring.slice(0,49),"#aafff5",2.3,[5,5]);
      line(ctx,ring.slice(48),"#aafff5",3.3);
      if(fade>0)group(ctx,{opacity:fade},()=>{
        line(ctx,[pt,q],"#3f210f",6.4);line(ctx,[pt,q],"#ffe172",3.5);
        dot(ctx,...pt,4.7,"#ffedab","#473229",2);dot(ctx,...q,5.4,"#ffe172","#4f3012",2);
      });
    }
    return {c,horn};
  };
}
