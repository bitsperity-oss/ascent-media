import { gradient } from "./surface.js";
import { group,dot,line } from "./draw.js";
import { clamp } from "../core/numbers.js";

function petal(ctx,origin,tip,width,tint){
  const [x,y]=origin,a=tip[0]-x,b=tip[1]-y,d=Math.hypot(a,b);
  if(d<9)return;
  group(ctx,{x,y,angle:Math.atan2(b,a)},()=>{
    for(const dir of [-1,1]){
      const w=dir*width;
      ctx.beginPath();ctx.moveTo(0,0);
      ctx.bezierCurveTo(.47*d,.058*w,.59*d,1.02*w,d,0);
      ctx.bezierCurveTo(.62*d,1.35*w,.33*d,.28*w,0,0);
      ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,d,0),tint+"01",tint+"67",tint+"b0",tint+"37");
      ctx.fill();ctx.strokeStyle=tint+"95";ctx.lineWidth=1.2;ctx.stroke();
    }
  });
}
function glint(ctx,[x,y],r,tint){
  dot(ctx,x,y,r*3.2,gradient(ctx.createRadialGradient(x,y,0,x,y,3.2*r),tint+"cd",tint+"57",tint+"00"));
  dot(ctx,x,y,r,tint,"#112d2b",1.3);
  dot(ctx,x-r*.15,y-r*.21,r*.51,"#fffde0");
}

// Exact iterates lie on the dots. Chords only connect consecutive
// iterates. The moving point follows the continuous rotation and stretch.
export function orbitTrail(ctx,orbit,t,frame,{ornaments=true,showStart=true,small=false,
  gold="#ffcb70",mint="#7ce7cd",warm="#ff9364",background="#102a2b"}={}){
  const {screen}=frame,o=screen([0,0]);
  const end=screen(orbit.at(t)),n=Math.floor(t),u=t-n;
  const count=orbit.period===null?n:Math.min(n,orbit.period);
  const pts=Array.from({length:count+1},(_,i)=>screen(orbit.at(i)));
  const radius=orbit.radius*frame.unit;
  const simple=count>42;
  const closed=orbit.period!==null&&n>=orbit.period;
  const hue=orbit.factor>1?warm:orbit.factor<1?mint:gold;
  if(ornaments&&!small&&orbit.period>2&&orbit.period<=32){
    const w=clamp(2.5*radius/orbit.period,5,62);
    for(let i=0;i<Math.min(count+1,orbit.period);i++)petal(ctx,o,pts[i],w,i%2?mint:gold);
  }
  if(orbit.period!==null&&radius>0&&!small){
    dot(ctx,...o,radius,null,mint+"74",1.65);
    if(ornaments&&radius>42&&orbit.period>2)dot(ctx,...o,radius+8,null,gold+"64",1);
  }
  const r=small?1.8:simple?2.45:5.7;
  const width=small?1.9:simple?1.4:3;
  const path=closed||!u?pts:[...pts,end];
  line(ctx,path,background+"b7",width+2.6);
  for(let i=1;i<path.length;i++){
    const ink=orbit.factor===1&&i%2===0?mint:hue;
    const alpha=simple ? .46 : .97;
    group(ctx,{opacity:alpha},()=>line(ctx,[path[i-1],path[i]],ink,width));
  }
  for(const [i,pt] of pts.entries()){
    if(small||simple||!ornaments)dot(ctx,...pt,r,hue,background,small ? .5 : 1.4);
    else glint(ctx,pt,r,i%2?gold:mint);
  }
  if(ornaments&&!small&&!simple){
    const start=Math.max(0,t-.86);
    for(let j=0;j<30&&start<t;j++){
      const point=screen(orbit.at(start+(t-start)*j/30));
      group(ctx,{opacity:.67*(j/30)**2},()=>dot(ctx,...point,1.1+j/12,"#fff9b7"));
    }
  }
  if(!small){
    dot(ctx,...o,5,"#f7f9dd","#072f31",1.4);
    if(t>0&&orbit.radius!==0)glint(ctx,end,8,warm);
    if(showStart){
      dot(ctx,...pts[0],14,background+"c3","#fff0bb",2.5);
      dot(ctx,...pts[0],7.8,closed&&u===0&&orbit.returns(n)?warm:gold);
    }
  }
  return {end,o,pts};
}
