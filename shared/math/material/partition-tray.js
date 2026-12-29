import {clamp} from "../core/numbers.js";
import {group,line,dot,box,polygon} from "../view/draw.js";
import {gradient} from "../view/surface.js";

// Top view. The lip sits outside the opening and the negligible divider
// is centred on the measured coordinate. All ten intervals stay equal.
export const sideInk=["#154f4a","#77431c"];
export const sideLight=["#9af2db","#ffcf7e"];
export function partitionTray(ctx,x,y,w,h,share,{wet=1,time=0}={}){
  if(!(share>=0&&share<=1&&w>0&&h>0))throw RangeError("Lage der Trennwand prüfen");
  const u=w*share;
  group(ctx,{x,y},()=>{
    box(ctx,-8,-4,w+24,h+23,"#301c1c66",8);
    box(ctx,-10,-10,w+20,h+20,gradient(ctx.createLinearGradient(0,0,w,h),
      "#fffbd8","#be8551","#fce7ac","#cb8b4e"),8,"#5a3318");
    box(ctx,0,0,w,h,"#184745");
    for(const [i,start,end] of [[0,0,u],[1,u,w]]){
      const g=gradient(ctx.createLinearGradient(0,0,w*.5,h),sideLight[i],sideInk[i]);
      ctx.fillStyle=g;
      ctx.fillRect(start,0,end-start,h);
    }
    group(ctx,{opacity:clamp(wet)},()=>{
      for(let j=0;j<12;j++)for(let i=0;i<11;i++){
        const a=w*(i+.54+.23*Math.cos(j*11+i*23))/11;
        const b=h*(j+.45+.27*Math.sin(i*17+j*4))/12;
        const phase=(time*.88+(i*91+j*53)%73/73)%1;
        const r=(.18+.26*phase)*Math.min(w,h)/12;
        group(ctx,{opacity:1-phase},()=>{
          dot(ctx,a,b,r*.44,"#fffcdd66","#f5ffebc4",1.3);
          dot(ctx,a,b,r,null,"#f7fffe99",1.4);
        });
      }
    });
    for(let i=1;i<10;i++){
      const a=i*w/10;
      line(ctx,[[a,0],[a,h]],"#14362b7a",1.65,[3,5]);
      for(const b of [0,h])line(ctx,[[a,b-4],[a,b+4]],"#402818",2.4);
    }
    box(ctx,0,0,w,h,null,0,"#153f39");
    line(ctx,[[u,-7],[u,h+7]],"#063e3e",7);
    line(ctx,[[u,-7],[u,h+7]],"#fff2d6",3.3);
    polygon(ctx,[[u,-7],[u-12,-19],[u+12,-19]],"#fff2d6","#123c38",2.4);
    box(ctx,u-9,h-7,18,14,"#fff2d6",4,"#153f39");
  });
}

// All bars in one comparison use the same zero and maximum. The hollow
// part up to the old reading stays visible as a reserve.
export function portionRail(ctx,x,y,w,h,index,{amount,total,whole=amount}){
  if(!(0<=amount&&amount<=whole&&whole<=total&&total>0))throw RangeError("Skala des Vorrats prüfen");
  const a=amount/total*w,b=whole/total*w;
  box(ctx,x-4,y-4,w+8,h+8,"#fffcdd",6,"#452918");
  box(ctx,x,y,w,h,"#193533",3);
  if(b>a)box(ctx,x+a,y,b-a,h,sideLight[index]+"48");
  if(a>0)box(ctx,x,y,a,h,gradient(ctx.createLinearGradient(x,y,x,y+h),sideLight[index],index?"#e99c49":"#55ac99"));
  if(b>a)line(ctx,[[x+b,y],[x+b,y+h]],"#fff5da",2.5);
  for(let i=1;i<10;i++)line(ctx,[[x+i*w/10,y],[x+i*w/10,y+h*.27]],"#12373499",2);
}
