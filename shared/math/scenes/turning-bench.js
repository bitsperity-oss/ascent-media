import { readout } from "../view/readout.js";
import { haloLabel } from "../view/halo.js";
import { orbit } from "../view/solid.js";
import { meshLayer } from "../view/mesh-buffer.js";
import { turnedShell } from "../view/turned-shell.js";
import { forestTable } from "../material/bark.js";
import { chuck } from "../material/lathe.js";
import { group,dot,line,label,box,arrow,polygon } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { decimal } from "../view/plot.js";

const tau=2*Math.PI,gold="#ffcf68",ice="#91ffe9",dark="#112e2c";
export function turningBench({h=4,scale=65,pitch=.36}={}){
  const c=orbit({yaw:0,pitch,scale,target:[0,0,h/2],center:[210,199]});
  const center=z=>c.project([0,0,z]),[x,y]=center(0);
  const surface=meshLayer([12,3,401,387],1.45),table=forestTable();
  const edge=(cup,z)=>c.project(cup.point(z,0));
  const probe=z=>[39,center(z)[1]];
  const axial=v=>(y-v)/(scale*Math.cos(pitch));
  const radius=u=>(u-x)/scale;
  const outline=(cup,a)=>Array.from({length:91},(_,i)=>c.project(cup.point(cup.level(i/90),a)));
  function draw(ctx,cup,{turn=0,z=2,open=true,edit=false,read=true,hide=false,axis=true,title="Querschnitt",slice=true}={}){
    const s=cup.section(z),base=center(-.19);
    table(ctx);
    box(ctx,0,0,760,400,"#091e1acc");
    chuck(ctx,base[0],base[1]+3,94,Math.sin(pitch));
    surface(ctx,c,mesh=>turnedShell(mesh,cup,{turn,sweep:open?Math.PI:tau,water:slice?z:0}));
    // The rotation axis is x in the formula. Its hidden portion is dashed.
    if(axis){
      for(const [color,width] of [[dark,5.4],["#fff3c8",2.4]]){
        line(ctx,[center(-.26),center(h+.65)],color,width,[7,6]);
        arrow(ctx,center(h+.23),center(h+.65),color,width,10+width);
      }
    }
    if(open)for(const a of [0,Math.PI]){
      const arm=outline(cup,a);
      line(ctx,arm,"#673211",6.5);
      line(ctx,arm,gold,3.8);
    }
    if(slice){
      const ring=Array.from({length:97},(_,i)=>c.project(cup.point(z,i*tau/96)));
      const o=center(z),u=edge(cup,z);
      if(open)polygon(ctx,ring,"#66fff239");
      line(ctx,ring.slice(0,49),ice,2.4,open?[]:[4,6]);
      line(ctx,ring.slice(48),ice,2.8,[7,5]);
      for(const [w,col] of [[5,dark],[2.5,ice]])line(ctx,[o,u],col,w);
      dot(ctx,...o,4.4,ice,dark,1.8);
      line(ctx,[u,[404,u[1]],[466,181]],ice,1.7,[5,6]);
      const [a,b]=probe(z);
      line(ctx,[[a,b],[x-scale*s.r,b]],ice,2,[5,4]);
      line(ctx,[probe(0),probe(h)],ice+"ab",2.2);
      dot(ctx,a,b,15,ice,dark,2.4);
      label(ctx,"↕",a,b,{size:24,color:dark,weight:600});
    }
    if(axis)haloLabel(ctx,{ink:"#fff2c1",paper:dark},"x",x-22,19,{size:25,width:6});
    if(open&&edit)for(const z of [h/2,h]){
      const u=edge(cup,z);
      dot(ctx,...u,17,gold,dark,2.8);
      label(ctx,"↔",...u,{color:dark,size:26,weight:600});
    }
    haloLabel(ctx,{ink:ice,paper:dark},readout(z,2,{name:"x",unit:"cm"}),13,383,{size:25,width:6,weight:500,align:"left"});
    if(!hide){
      box(ctx,432,14,310,372,"#0c2928d9",28,"#f7cf7240");
      label(ctx,title,587,43,{size:27,color:"#fff3c7",face:"Fraunces",max:283});
      const cx=587,cy=182,k=47;
      for(const r of [.5,1,1.5,2,2.5])dot(ctx,cx,cy,r*k,null,"#dff4e843",1.3);
      dot(ctx,cx,cy,cup.r*k,null,"#efbe68",2.4);
      if(s.r){
        const tint=gradient(ctx.createRadialGradient(cx-12,cy-26,1,cx,cy,123),"#ecf9cc","#81e3cf","#26837c");
        dot(ctx,cx,cy,s.r*k,tint,ice,2.2);
        line(ctx,[[cx,cy],[cx+s.r*k,cy]],dark,3.7);
        dot(ctx,cx+s.r*k,cy,4.3,dark,ice);
      }
      dot(ctx,cx,cy,4.6,gold,dark,2);
      if(read){
        label(ctx,"r ≈ "+decimal(s.r,3)+" cm",cx,323,{color:"#fff4d8",size:25});
        label(ctx,"A ≈ "+decimal(s.area,3)+" cm²",cx,360,{color:ice,size:24});
      }
    }
    return s;
  }
  return {draw,center,probe,edge,axial,radius,c};
}
