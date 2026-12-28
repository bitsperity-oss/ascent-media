import { endBed } from "../models/end-bed.js";
import { seedbed } from "../material/seedbed.js";
import { gardenFloor } from "./tied-bed.js";
import { layer } from "../view/surface.js";
import { line,box,group,dot,label,trace } from "../view/draw.js";
import { arc } from "../view/geometry.js";

const cream="#fff7d4",gold="#ffcb64",mint="#aaf3e4",ink="#0e3734";

export function gardenPlans(seed=322){
  const grass=gardenFloor(seed),beds=new Map();
  function open(ctx,cols,rows,makePath,shape){
    const s=Math.min(516/cols,228/rows),x=380-s*cols/2,y=179-s*rows/2;
    const at=([u,v])=>[x+u*s,y+v*s];
    const key=shape?cols+"-"+rows+"-"+shape:makePath;
    if(!beds.has(key)){
      const bed=seedbed(cols,rows,i=>["poppy","sky","pearl","green","violet"][i%5],{seed});
      beds.set(key,layer(760,400,g=>{
        grass(g);
        box(g,0,0,760,400,"#0829219c");
        group(g,{x:x+4,y:y+6,sx:s},()=>{
          makePath(g);g.fillStyle="#221705a3";g.fill();
        });
        group(g,{x,y,sx:s},()=>{
          makePath(g);g.clip();
          group(g,{sx:1/bed.side},()=>bed.draw(g));
          box(g,0,0,cols,rows,"#391a0c50");
        });
        group(g,{x,y,sx:s},()=>{
          makePath(g);g.strokeStyle=cream;g.lineWidth=3.1/s;g.stroke();
        });
      },1.65));
    }
    ctx.drawImage(beds.get(key),0,0,760,400);
    function word(text,u,v,color=cream,max=194){
      label(ctx,text,...at([u,v]),{color,size:31,halo:ink,haloWidth:7,max});
    }
    function note(text){
      box(ctx,66,325,628,60,ink,12,cream);
      label(ctx,text,380,356,{size:31,color:gold,max:604});
    }
    return {s,x,y,at,word,note};
  }
  function round(b,mode,alt,explain,{start,finish,requireAnswer=false}={}){
    const {width,diameter:d,left,right,length,x0,x1,radius:r}=b;
    function path(g){
      g.beginPath();g.moveTo(x0,0);g.lineTo(x1,0);
      if(right)g.arc(x1,r,r,-Math.PI/2,Math.PI/2);
      else g.lineTo(x1,d);
      g.lineTo(x0,d);
      if(left)g.arc(x0,r,r,Math.PI/2,Math.PI*1.5);
      g.closePath();
    }
    return {alt,explain,duration:5.1,requireAnswer,
      paint({ctx,m,model}){
        const {at,s,word,note}=open(ctx,width,d,path,b.ends);
        const t=model.show?m.range(.35,4.35):0;
        if(mode==="grid"){
          for(const cell of b.cells){
            const {x,y,cap,full,hit}=cell;
            const show=t>0&&cap&&hit;
            const [u,v]=at([x,y]);
            box(ctx,u,v,s,s,show?(full?"#96f1daae":"#ffaa304b"):"#16241c19",0,cream);
            if(show)group(ctx,{opacity:t},()=>{
              if(full)dot(ctx,u+s/2,v+s/2,8,ink,mint,3);
              else line(ctx,[[u+9,v+s-9],[u+s-9,v+9]],gold,4);
            });
          }
        }
        for(const [a,dir] of [[x0,-1],[x1,1]]){
          const curved=dir===1?right:left;
          if(curved){
            line(ctx,[at([a,0]),at([a,d])],mint,4,[8,7]);
            dot(ctx,...at([a,r]),6,mint,ink,2);
            if(mode==="area"&&t>0){
              const theta=dir<0?Math.PI/2:-Math.PI/2;
              group(ctx,{opacity:t},()=>{
                ctx.beginPath();ctx.arc(...at([a,r]),r*s,theta,theta+Math.PI);
                ctx.fillStyle="#fbca3993";ctx.fill();
                line(ctx,[at([a,r]),at([a+dir*r,r])],mint,5);
                word("r",a+dir*r/2,r-28/s,mint);
              });
            }
          }
        }
        if(mode==="walk"&&t>0){
          // Trace only the physical outer boundary. The straight measuring
          // segments inside the plan are never traversed, even for one frame.
          let remaining=t*b.perimeter;
          function segment(u,v,length){
            const f=Math.min(1,remaining/length);remaining-=length;
            if(f<=0)return;
            line(ctx,trace([at(u),at(v)],f),gold,7.4);
          }
          function cap(a,start){
            const amount=Math.max(0,Math.min(1,remaining/(Math.PI*r)));
            if(amount>0)arc(ctx,at([a,r]),r*s,start,start+Math.PI*amount,gold,7.4);
            remaining-=Math.PI*r;
          }
          segment([x0,0],[x1,0],length);
          if(right)cap(x1,-Math.PI/2);else segment([x1,0],[x1,d],d);
          segment([x1,d],[x0,d],length);
          if(left)cap(x0,Math.PI/2);else segment([x0,d],[x0,0],d);
        }
        word(length+" m",(x0+x1)/2,-32/s);
        const sign=left&&!right?1:-1;
        const a=sign>0?width+21/s:-21/s;
        line(ctx,[at([a,0]),at([a,d])],mint,3.4);
        for(const y of [0,d])line(ctx,[at([a-8/s,y]),at([a+8/s,y])],mint,3.4);
        word(d+" m",a+sign*50/s,d/2);
        note(t===1?finish:start);
      }};
  }
  return {open,round,bed:endBed};
}
