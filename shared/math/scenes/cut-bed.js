import { group,box,label } from "../view/draw.js";
import { seedbed } from "../material/seedbed.js";

// Cached, independently movable patches. The seeds never change when
// the paths open. Supports distributed products and factor arguments.
export function cutBed(field,{unit=18,kind=()=>"green",seed=83}={}){
  if(field.total>1600)throw RangeError("Zu viele Pflanzplätze im Bild");
  const patches=field.parts.map(({w,h},k)=>seedbed(w,h,i=>kind(i,k),{seed:seed+17*k,side:24}));
  return (ctx,p,{x,y,gapX=0,gapY=0,labels=[],opacity=()=>1,axis=true,
    focus=()=>false,accent="#ffdc67",digits=String}={})=>{
    const w=field.width*unit,h=field.height*unit;
    for(const [k,part] of field.parts.entries()){
      const {x:a,y:b,w:n,h:m,i,j}=part;
      const xx=x+a*unit+i*gapX,yy=y+b*unit+j*gapY;
      const u=n*unit,v=m*unit;
      if(focus(k,part))box(ctx,xx-4,yy-4,u+8,v+8,accent,3,p.ink);
      group(ctx,{x:xx,y:yy,sx:unit/24,opacity:opacity(k,part)},()=>patches[k].draw(ctx));
      if(labels[k]!=null){
        const bw=Math.min(103,u-3),bh=Math.min(48,v-3);
        box(ctx,xx+u/2-bw/2,yy+v/2-bh/2,bw,bh,"#fff4d6",7,p.ink);
        label(ctx,labels[k],xx+u/2,yy+v/2+1,{size:Math.min(bh*.76,36),weight:650,max:bw-4,color:p.ink});
      }
      if(axis&&j===0&&(gapX>0||i===0))
        label(ctx,digits(gapX>0?n:field.width),gapX>0?xx+u/2:x+w/2,y-30,{size:31,color:p.ink});
      if(axis&&i===0&&(gapY>0||j===0))
        label(ctx,digits(gapY>0?m:field.height),x-30,gapY>0?yy+v/2:y+h/2,{size:31,color:p.ink});
    }
  };
}
