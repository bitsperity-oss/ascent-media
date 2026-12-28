import {group,line,dot,box,polygon} from "../view/draw.js";
import {gradient,layer} from "../view/surface.js";
import {grain} from "./fibre.js";
import {forestTable} from "./bark.js";
import {random} from "../core/numbers.js";

const gilt="#efbd62",shadow="#0f2929";

// An engraved fern with alternate leaflets on a gilded book cover.
function stamp(ctx,x,y,rise,angle=-.13){
  group(ctx,{x,y,angle},()=>{
    const k=rise/150;
    const branch=[[0,0]];
    for(let i=1;i<=27;i++){
      const t=i/27,x=11*t*t,y=-t*150,d=i%2?1:-1;
      branch.push([x*k,y*k]);
      const w=(37*Math.sin(Math.PI*t)**.83+4)*d;
      if(i<3)continue;
      ctx.save();
      ctx.translate(x*k,y*k);
      ctx.scale(k,k);
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.quadraticCurveTo(w*.37,-12,w,-16);
      ctx.quadraticCurveTo(w*.63,-1,0,0);
      ctx.fillStyle=i%2?"#ffe09b":gilt;ctx.fill();
      ctx.restore();
    }
    line(ctx,branch,gilt,2.7*k);
  });
}

function binding(seed){
  return layer(340,286,g=>{
    const paper=gradient(g.createLinearGradient(36,8,296,282),"#295c56","#0f3f40","#082c33");
    box(g,1,1,338,284,paper,9,"#d29945");
    for(let y=4;y<283;y+=3)line(g,[[6,y],[333,y]],"#fde38813",.9);
    for(let x=6;x<334;x+=4)line(g,[[x,4],[x,282]],"#030e101c",1.3);
    box(g,6,2,29,281,gradient(g.createLinearGradient(5,0,35,0),"#0d2525","#427263","#144548","#08252c"),4);
    for(const y of [26,35,244,253])line(g,[[8,y],[29,y]],gilt,3);
    for(const i of [0,5])box(g,52+i,17+i,267-i*2,250-i*2,null,4,gilt);
    for(const x of [70,301])for(const y of [35,249]){
      polygon(g,[[x,y-8],[x+5,y],[x,y+8],[x-5,y]],gilt);
      dot(g,x,y,2,shadow);
    }
    stamp(g,186,198,149,.17);
    stamp(g,184,199,112,-.55);
    stamp(g,187,198,84,.72);
    for(const d of [-1,1])line(g,[[185+12*d,224],[185+80*d,224]],gilt,1.8);
    dot(g,185,224,5,gilt);
    grain(g,8,seed,.5);
  },1.76);
}

export function bookBench(seed=724){
  const desk=forestTable(),plate=binding(seed);
  const pulp=layer(580,190,g=>{
    const r=random(seed);
    box(g,0,0,580,190,gradient(g.createLinearGradient(0,4,563,105),
      "#ead39a","#fff8d8","#f4e3b8","#fff4d2","#dfba82"));
    for(let i=0;i<690;i++){
      const x=r()*580,y=r()*190,u=r()*18;
      line(g,[[x,y],[x+u,y-3+r()*6]],i%2?"#824b1c16":"#fffffe7e",.6+r());
    }
    grain(g,10,seed+7,.56);
  },1.6);
  function volume(ctx,{x=212,y=191,scale=1,angle=-.067}={}){
    group(ctx,{x,y,sx:scale,angle},()=>{
      box(ctx,-166,-115,355,288,"#270e0762",13);
      box(ctx,-170,-126,340,286,shadow,8,gilt);
      for(let j=7;j>=0;j--)box(ctx,-151,-139+j*2,315,285,"#ffefbf",6,"#92603d");
      ctx.drawImage(plate,-170,-143,340,286);
    });
  }
  function paper(ctx,x,y,w,h){
    ctx.drawImage(pulp,x,y,w,h);
  }
  function cover(ctx,x,y,w,h){
    box(ctx,x,y,w,h,gradient(ctx.createLinearGradient(x,y,x+w,y+h),
      "#153536","#306257","#195048","#0c302e"),3,shadow);
    line(ctx,[[x+13,y+h/2],[x+w-13,y+h/2]],gilt,1.86);
  }
  return {desk,volume,cover,paper};
}
