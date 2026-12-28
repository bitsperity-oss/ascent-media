import { box,label,dot,line,group,arrow } from "./draw.js";
import { arc } from "./geometry.js";
import { polar,rad } from "../models/geometry.js";

const kinds=["Nullwinkel","spitzer Winkel","rechter Winkel","stumpfer Winkel",
  "gestreckter Winkel","überstumpfer Winkel","Vollwinkel"];
export function angleKind(d){
  if(!(Number.isFinite(d)&&d>=0&&d<=360))throw RangeError("Drehung zwischen 0 und 360 Grad wählen");
  return kinds[d===0?0:d<90?1:d===90?2:d<180?3:d===180?4:d<360?5:6];
}

// Keep the sweep visible. The final ray cannot distinguish zero from
// one full turn. During rotation the readout only names exact stops.
export function angleFace(ctx,d,{caption=angleKind(d),detail,settled=true}={}){
  const c=[211,200],r=142,ink="#123b36",cream="#fff4cc",gold="#ffc96b",mint="#a9ede1";
  const point=(v,k=r)=>polar(c,k,-rad(v));
  dot(ctx,...c,190,ink,cream,2.5);
  if(d>0){
    group(ctx,{opacity:.22},()=>{
      ctx.beginPath();ctx.moveTo(...c);ctx.arc(...c,r,0,-rad(d),true);ctx.closePath();
      ctx.fillStyle=gold;ctx.fill();
    });
    arc(ctx,c,102,0,-rad(d),gold,5.4);
    if(d>10)arrow(ctx,point(d-5,102),point(d,102),gold,4,14);
  }
  for(let i=0;i<360;i+=5){
    const big=i%30===0;
    line(ctx,[point(i,r-7),point(i,r-(big?22:14))],cream,big?3:1.75);
    if(i%90===0)label(ctx,i+"°",...point(i,i%180?159:160),{color:cream,size:27,max:54});
  }
  line(ctx,[c,point(0,125)],cream,6);
  line(ctx,[c,point(d,123)],mint,5,d===0||d===360?[9,6]:[]);
  if(d===90)line(ctx,[point(0,27),[238,173],point(90,27)],cream,3.5);
  dot(ctx,...c,8,gold,cream,1.8);
  box(ctx,423,65,315,270,ink,13,cream);
  label(ctx,settled?caption:"Drehung",581,118,{color:cream,size:33,max:284});
  const text=settled?String(d).replace(".",",")+"°":"…";
  label(ctx,text,581,197,{color:gold,size:61,max:270,weight:570});
  if(settled&&detail)label(ctx,detail,581,282,{color:mint,size:30,max:284});
}
