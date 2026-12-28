import {line,box,group,dot,label} from "../view/draw.js";
import {gradient} from "../view/surface.js";
import {shadow} from "../material/bench.js";
import {immersion} from "../models/submerged.js";

const dark="#082d30",pale="#fff6d5",blue="#a1fff1",gold="#ffcf71";

// Face-on view. Every graduation is drawn at volume divided by floor
// area. Only the decorative edge of the meniscus rises up the wall.
export function measuringTank(ctx,vessel,water,{
  x=215,y=348,unit=26,solid,bottom,paint,thread=true,elapsed=0,highlight=0,
  guide=false,ticks=true,still=false
}={}){
  const area=vessel.floor.number();
  const level=v=>y-unit*v/area;
  const state=solid?immersion(vessel,solid,bottom,water):
    {level:water/area,remaining:water,displaced:0,reading:water,spill:0};
  const w=vessel.width*unit,l=x-w/2,r=x+w/2,h=vessel.height*unit,top=y-h;
  const old=level(water),surface=level(state.reading);
  shadow(ctx,x,y+11,w*.88,23);
  const wall=gradient(ctx.createLinearGradient(l,top,r,y),"#f9ffec27","#071a3366","#9ddef735");
  box(ctx,l-5,top,w+10,h+9,wall,5,"#dafdffc4");
  if(surface<y){
    box(ctx,l,surface,w,y-surface,gradient(ctx.createLinearGradient(0,surface,0,y),
      "#73e7d2c2","#1d969ecf","#0f5d6e","#1a4858"));
    group(ctx,{},()=>{
      ctx.beginPath();ctx.rect(l,surface,w,y-surface);ctx.clip();
      const t=still?0:elapsed;
      for(let j=0;j<20;j++){
        const a=l+w*((j*.618)%1),b=y-16-(j*69)%(y-surface)+3*Math.sin(t*.6+j);
        line(ctx,[[a-14,b],[a+22,b-.8]],"#b2fffa38",.9+j%3);
      }
    });
  }
  if(solid&&paint){
    const base=y-unit*bottom,roof=base-solid.height*unit;
    const anchor=x+solid.section(solid.height).offset*unit;
    if(thread){
      line(ctx,[[anchor-1,0],[anchor-1,roof+3]],"#42230d",3.9);
      line(ctx,[[anchor,0],[anchor,roof+3]],"#ffde99",2.3);
    }
    const size=solid.width*unit*.56;
    shadow(ctx,x,y-4,size,8);
    paint(ctx,x,base,unit);
    if(thread){
      const path=Array.from({length:47},(_,j)=>{
        const h=j/46*solid.height;
        return [x+solid.section(h).offset*unit,base-h*unit];
      });
      line(ctx,path,"#58351eb8",3.2);
      line(ctx,path,"#f8cb82",1.56);
      dot(ctx,anchor,roof+1,3.8,gold,dark,1.4);
    }
  }
  if(surface<y){
    box(ctx,l,surface,w,y-surface,gradient(ctx.createLinearGradient(0,surface,0,y),"#acfef734","#197b922e","#063c5357"));
    ctx.beginPath();ctx.moveTo(l,surface-4.1);
    ctx.quadraticCurveTo(l+2,surface,l+11,surface);ctx.lineTo(r-11,surface);
    ctx.quadraticCurveTo(r-2,surface,r,surface-4.1);
    ctx.lineWidth=3.1;ctx.strokeStyle=blue;ctx.stroke();
  }
  if(highlight>0&&old>surface)group(ctx,{opacity:highlight},()=>{
    box(ctx,l+1,surface,w-2,old-surface,"#ffe37878");
    line(ctx,[[l,surface],[r,surface]],gold,3.7);
  });
  if(guide)line(ctx,[[l-4,old],[r+4,old]],gold,2.4,[7,5]);
  for(const [u,dir] of [[l,1],[r,-1]]){
    line(ctx,[[u,top],[u,y]],"#eaffebca",3.6);
    line(ctx,[[u+7*dir,top+8],[u+7*dir,y-6]],"#f9fff950",4.8);
    line(ctx,[[u+9*dir,top+14],[u+9*dir,top+43]],"#fffde8cb",2.8);
  }
  line(ctx,[[l-8,top],[r+8,top]],pale,4.2);
  line(ctx,[[l-3,y],[r+3,y]],"#d9fffd",3);
  line(ctx,[[l-4,y+7],[r+4,y+7]],"#74abb3",3.8);
  if(ticks){
    const max=vessel.volume.number();
    box(ctx,l-18,top+2,18,h-4,dark+"bf",2);
    for(let n=0;n<=max;n+=5){
      const Y=level(n),a=n%50===0,b=n%10===0;
      line(ctx,[[l-(a?24:b?15:9),Y],[l,Y]],a?pale:blue,a?2.7:1.55);
      if(a)label(ctx,n,l-32,Y,{size:31,color:pale,align:"right",halo:dark,haloWidth:7});
    }
    label(ctx,"ml",l-43,top-39,{size:32,color:blue,halo:dark,haloWidth:7});
  }
  return {...state,x,l,r,surface,top,old,y,levelY:level};
}
