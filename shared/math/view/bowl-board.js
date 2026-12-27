import { clamp, ease, mix } from "../core/numbers.js";
import { tray } from "../material/wood.js";
import { pebble } from "../material/stone.js";
import { bowlsIn, layout } from "../models/packing.js";
import { ellipse, surface } from "./surface.js";

// The renderer never mutates the model. Endpoints are computed once on each move or resize.
export function board(canvas, read, calm) {
  let background, bowls=[], key="", positions=new Map(), state, transition, dropped=null;
  const view=surface(canvas, (ctx,w,h,time,ratio)=>{
    const {value, source, picked, hover, drag} = read();
    if (key !== [w,h,ratio].join("/")) {
      key = [w,h,ratio].join("/");
      bowls = bowlsIn(w,h);
      canvas.parentElement.style.borderRadius = (Math.min(w,h)*0.1)+"px";
      for (const [i,btn] of [...canvas.parentElement.querySelectorAll(".bowl")].entries()) {
        const {x,y,rx,ry}=bowls[i];
        Object.assign(btn.style,{ left:x-rx+"px", top:y-ry+"px", width:2*rx+"px", height:2*ry+"px" });
      }
      background = tray(w,h,ratio,bowls);
      positions = layout(bowls,value);
      transition = null;
      state = value;
    }
    ctx.drawImage(background,0,0,w,h);
    if (value !== state) {
      transition = calm.matches ? null : { start:time, previous:positions, dropped };
      dropped=null;
      state = value;
      positions = layout(bowls,value);
    }
    for (const [i,b] of bowls.entries()){
      if(i!==source && i!==hover) continue;
      ellipse(ctx,b.x,b.y,b.rx*1.04,b.ry*1.04);
      ctx.strokeStyle = i===hover ? "#134537" : "#fff3c2";
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }
    const age=transition ? (time-transition.start) : 1500;
    const t=ease(age/390);
    const toDraw=[];
    for(const [id,p] of positions) {
      const start=transition?.previous.get(id) ?? p;
      const old=transition?.dropped?.get(id) ?? start;
      const travel=Math.hypot(old.x-p.x,old.y-p.y);
      const arc=Math.sin(t*Math.PI)*clamp(travel/130);
      const index=picked.indexOf(id);
      let x=mix(old.x,p.x,t), y=mix(old.y,p.y,t)-arc*18, r=mix(old.r,p.r,t);
      if(transition && age<850 && Math.hypot(start.x-p.x,start.y-p.y)>Math.min(w,h)*0.34) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(start.x,start.y);
        ctx.quadraticCurveTo((p.x+start.x)*0.5,(p.y+start.y)*0.5-32,p.x,p.y);
        ctx.globalAlpha=0.46*(1-age/850);
        ctx.lineWidth=3.5;
        ctx.lineCap="round";
        ctx.strokeStyle="#fff3c8";
        ctx.stroke();
        ctx.restore();
      }
      if(index!==-1 && drag) {
        x = clamp(drag.x+(index%4)*r*0.56, r, w-r);
        y = clamp(drag.y-Math.floor(index/4)*r*0.45, r, h-r);
      }
      toDraw.push({x,y,r,id,lift:index===-1?arc:1,selected:index!==-1});
    }
    toDraw.sort((a,b)=>a.lift-b.lift);
    for(const {x,y,r,lift,selected,id} of toDraw) {
      if(selected) {
        ellipse(ctx,x,y,r*1.02,r*0.96);
        ctx.fillStyle="#fff2b7";
        ctx.fill();
      }
      pebble(ctx,id,x,y,r,lift);
    }
    if(age>=850) transition=null;
    return !!transition;
  });
  function point(e) {
    const rect=canvas.getBoundingClientRect();
    return {x:e.clientX-rect.left,y:e.clientY-rect.top};
  }
  function over(p) {
    return bowls.findIndex(b=>Math.hypot((p.x-b.x)/b.rx,(p.y-b.y)/b.ry) < 1.17);
  }
  function nearest(ids,p) {
    const distance = id => {
      const spot=positions.get(id);
      return spot ? Math.hypot((spot.x-p.x),(spot.y-p.y)) : Infinity;
    };
    return ids.slice().sort((a,b)=>distance(a)-distance(b));
  }
  function drop(ids,at) {
    dropped=new Map(ids.map(id=>[id,{...at,r:positions.get(id)?.r??12}]));
  }
  return { ...view, nearest, over, point, drop };
}
