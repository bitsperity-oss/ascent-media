import { gradient } from "../view/surface.js";
import { group,label,line,dot,box,arrow } from "../view/draw.js";
import { decimal } from "../view/plot.js";
import { signed } from "../view/walk.js";
import { mix } from "../core/numbers.js";

const cream="#fff3cd",ink="#102f39",copper="#643820";
export function weatherDial(ctx,x,y,{title,value,unit="°C",w=263,accent=false}={}){
  const h=116;
  group(ctx,{x,y},()=>{
    box(ctx,-w/2+4,6,w,h,"#0a1c24a5",14);
    box(ctx,-w/2,0,w,h,gradient(ctx.createLinearGradient(-w/2,0,w/2,h),
      "#7b4123","#ffc463","#ffedaa","#c56b38","#763d21"),14,copper);
    box(ctx,-w/2+10,9,w-20,h-20,ink,11,copper);
    for(const a of [-1,1])for(const b of [14,h-14]){
      const u=(w/2-12)*a;dot(ctx,u,b,4.6,"#d18b3b",copper,1.3);
      line(ctx,[[u-2.3,b+1.6],[u+2.3,b-1.6]],copper,1.8);
    }
    label(ctx,title,0,33,{size:29,color:cream,max:w-55,weight:580});
    label(ctx,value==null?"?":value+" "+unit,0,79,{size:45,color:accent?"#ffcd72":"#e6fff7",
      max:w-45,weight:590});
  });
}

// A single position and a directed displacement have different
// marks. Their shared projection also drives the reverse arrow.
export function signedGauge(ctx,{start,end,min=-4,max=6,point,amount=1,showStart=true,step=1,
  x=80,y=321,w=600,labels=true,changeText,heading}={}){
  if(!(max>min&&step>0&&Number.isInteger((max-min)/step)&&(max-min)/step<=12))
    throw RangeError("Skala prüfen");
  const X=value=>x+w*(value-min)/(max-min);
  box(ctx,x-45,y-86,w+90,155,ink,13,"#edcb94");
  line(ctx,[[x-15,y],[x+w+15,y]],cream,3);
  for(let i=0;i<=(max-min)/step;i++){
    const v=min+step*i,u=X(v);
    line(ctx,[[u,y-9],[u,y+10]],v===0?"#fdb44f":cream,v===0?5:2.5);
    if(labels)label(ctx,decimal(v),u,y+38,{size:30,max:w*step/(max-min)-3,
      color:v===0?"#ffd77b":cream,weight:570});
  }
  if(heading)label(ctx,heading,x+w/2,y-46,{color:cream,size:31,max:w-45});
  if(start!==undefined&&end!==undefined){
    const from=X(start),to=X(mix(start,end,amount)),lane=y-26;
    if(showStart){
      dot(ctx,from,y,9,ink,cream,3);
      line(ctx,[[from,y-11],[from,lane]],cream,2.1,[3,3]);
    }
    if(amount>0&&from!==to){
      arrow(ctx,[from,lane],[to,lane],"#ffd075",4.8,Math.min(16,Math.abs(to-from)*.42));
      line(ctx,[[to,lane+3],[to,y-10]],"#ffd075",2.4,[3,3]);
    }
    if(amount===1&&!heading&&changeText!==null){
      const midpoint=(from+to)/2;
      label(ctx,changeText??signed(end-start),midpoint,y-57,{size:32,max:Math.min(248,(midpoint-x+40)*2,(x+w+40-midpoint)*2),
        color:"#ffd075",weight:580});
    }
  }
  if(point!==undefined)dot(ctx,X(point),y,10.5,"#f6854a",cream,3);
  return X;
}
