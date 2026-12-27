import { spacePen } from "../../shared/math/stage/space-pen.js";
import { nightGrass,glow } from "../../shared/math/material/fireflies.js";
import { spaceFrame,shadow3 } from "../../shared/math/models/space-frame.js";
import { planeGrid,axes3 } from "../../shared/math/view/space.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { layer,gradient } from "../../shared/math/view/surface.js";
import { random } from "../../shared/math/core/numbers.js";

const frame=angle=>spaceFrame({view:[45,45,670,491],yaw:angle*Math.PI/180,pitch:.56});
const grass=nightGrass(85),rand=random(41);
const air=layer(760,580,ctx=>{
  group(ctx,{x:-171,sx:1.45},()=>grass(ctx));
  box(ctx,0,0,760,580,"#12233753");
  for(let i=0;i<48;i++){
    const x=760*rand(),y=580*rand();
    dot(ctx,x,y,.39+rand()**2*1.6,"#ffeccd85");
  }
},1.6);
function initial(){
  const wave=Array.from({length:145},(_,i)=>{
    const t=i/144,a=t*Math.PI*2;
    return [3+2.35*Math.cos(a+.25),3+2.14*Math.sin(a+.25),.65+3.45*t+.41*Math.sin(2*a)];
  });
  return [wave];
}
const colors=["#9ae8ff","#fdb7ad","#97f3c9"],gold="#ffd879";
function stroke(ctx,points,ink,primary){
  if(primary)line(ctx,points,"#ffbe3a49",10);
  line(ctx,points,ink,primary?4.7:2.5,primary?[]:[7,5]);
  if(primary)line(ctx,points,"#fff8d8",1.7);
  for(let i=0;i<points.length;i+=primary?9:16)glow(ctx,...points[i],primary?16:10,ink,.86);
  dot(ctx,...points.at(-1),primary?4.5:4,ink);
}
function paint({ctx,p,m,model}){
  const {camera:c,strokes,axis,cursor:q,shadows,active,ghost}=model;
  ctx.drawImage(air,0,0,760,580);
  for(let i=0;i<6;i++)group(ctx,{x:380+290*Math.cos(i*3+.07*m.t),y:243+38*i,sy:.18,sx:1},()=>{
    dot(ctx,0,0,270,gradient(ctx.createRadialGradient(0,0,1,0,0,270),"#d3eef31c","#afded900"));
  });
  for(let i=0;i<3;i++){
    planeGrid(ctx,p,c,i,{ink:colors[i]+(shadows?"43":"19"),fill:colors[i]+"0c",edge:colors[i]+"67"});
  }
  if(active||ghost)planeGrid(ctx,p,c,axis,{level:q[axis],ink:"#fff0ae4f",fill:"#fff3ba0c",edge:"#fff1bcb9"});
  axes3(ctx,p,c,{originName:"",inks:["#ffdbb0","#ffd8a1","#ffeba4"],size:30});
  if(shadows)for(let i=0;i<3;i++){
    for(const path of strokes)stroke(ctx,path.map(v=>c.project(shadow3(v,i))),colors[i],false);
    const Q=c.project(shadow3(q,i));
    line(ctx,[c.project(q),Q],colors[i],2,[3,7]);
    dot(ctx,...Q,6,colors[i],"#153539",2);
    const x=i===0?681:i===1?79:380,y=i<2?96:548;
    box(ctx,x-38,y-20,76,40,"#0a1e2bb8",12);
    label(ctx,["yz","xz","xy"][i],x,y,{color:colors[i],size:26,weight:600});
  }
  for(const path of strokes)stroke(ctx,path.map(c.project),gold,true);
  const P=c.project(q);
  glow(ctx,...P,44+4*Math.sin(m.t*2),gold);
  dot(ctx,...P,8,"#fffde4","#a45d15",1.8);
}
spacePen({lead:"Ziehe eine goldene Spur über die Wiese. „Ebene“ wechselt die zwei Richtungen, in denen du zeichnest. Mit der Zeichenfläche wandert der Stift in die dritte Richtung. Drehe den Blick und vergleiche die drei Schatten.",
  initial,frame,paint});
