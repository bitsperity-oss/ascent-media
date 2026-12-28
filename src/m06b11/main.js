import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,bread,table,cloth,moon,pieces,crumb,group,line,label,box } from "./bread.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc";
const X=80,LONG=720,TOP=112,TALL=128;
const serif={face:"Fraunces",color:cream};
function fraction(ctx,a,b,x,y,color,size=44){
  label(ctx,a,x,y-size*.62,{...serif,size,color});line(ctx,[[x-size*.62,y],[x+size*.62,y]],color,3.4);label(ctx,b,x,y+size*.68,{...serif,size,color});
}
// One bite every evening. Each takes the right half of what is left.
const bites=[[17,1],[21,2],[25,3],[29.5,4],[30.7,5],[31.9,6],[33.1,7],[34.3,8],[35.5,9],[36.7,10]];
function evenings({ctx,m}){
  ctx.drawImage(table,0,0,W,H);
  let left=1,night=0,u=0;
  for(const [t,k] of bites)if(m.t>=t){night=k;u=m.range(t,t+.9);left=2**-(k-1);}
  const now=night?left*(1-.5*(u>=1?1:0)):1;
  bread(ctx,X,TOP,LONG,TALL,{from:0,to:Math.max(.0008,now)});
  if(night&&u<1)group(ctx,{opacity:1-u,y:-46*u},()=>bread(ctx,X+LONG*left/2+10*u,TOP,LONG,TALL,{from:left/2,to:left}));
  if(night){
    moon(ctx,112,374,26);
    label(ctx,night+". Abend",166,376,{size:38,color:cream,weight:600,align:"left"});
    label(ctx,"übrig",560,376,{size:36,color:sea,weight:600,align:"right"});
    const shown=u>=.5?night:night-1;
    if(shown)fraction(ctx,"1",String(2**shown),650,376,gold);
  }
  // A lens keeps the crumb in sight.
  const o=m.range(39,40.5);
  if(o>0)group(ctx,{opacity:o},()=>{
    line(ctx,[[92,130],[470,96]],"#fff3cf80",2);line(ctx,[[92,232],[470,268]],"#fff3cf80",2);
    ctx.save();ctx.beginPath();ctx.arc(560,180,106,0,7);ctx.clip();ctx.fillStyle="#d9a566";ctx.fillRect(440,60,240,240);
    const half=m.t>=48?1-.5*m.range(48,49.2):1,again=m.t>=51?1-.5*m.range(51,52.2):1;
    bread(ctx,500,126,1600,TALL,{from:0,to:.074*half*again});ctx.restore();
    ctx.beginPath();ctx.arc(560,180,106,0,7);ctx.lineWidth=11;ctx.strokeStyle="#c9943f";ctx.stroke();ctx.lineWidth=3;ctx.strokeStyle="#ffe6ae";ctx.stroke();
  });
}
const S=372,SX=70,SY=46;
const names=["2","4","8","16"];
function square({ctx,m}){
  ctx.drawImage(cloth,0,0,W,H);
  const n=14,{out}=pieces(SX,SY,S,n);
  box(ctx,SX-6,SY-6,S+12,S+12,"#081923",6,"#c98d4f");
  const when=i=>i<3?1.2+i*2.2:9.5+(i-3)*.8;
  let filled=0;
  for(const [i,r] of out.entries()){
    const o=m.range(when(i),when(i)+.7);if(o<=0)continue;filled=i+1;
    group(ctx,{opacity:o,x:(1-o)*70},()=>{
      crumb(ctx,r,i);
      if(i<4)fraction(ctx,"1",names[i],r[0]+r[2]/2,r[1]+r[3]/2,"#4a250f",i<2?46:i===2?34:26);
    });
  }
  // The gap has the size of the piece that was laid last.
  const k=Math.min(filled,n);
  if(k){
    const gap=pieces(SX,SY,S,k).rest,o=m.range(11.5,12.5)*(1-m.range(26,27));
    if(o>0&&gap[2]>3)group(ctx,{opacity:o},()=>box(ctx,...gap,null,1,"#9fe0dc"));
  }
  if(filled)group(ctx,{},()=>{
    label(ctx,"gegessen",660,110,{size:38,color:sea,weight:600});
    fraction(ctx,String(2**k-1),String(2**k),660,214,gold,k>9?50:62);
    label(ctx,"Lücke",660,332,{size:36,color:sea,weight:600});
    fraction(ctx,"1",String(2**k),660,400,cream,38);
  });
}

sequence([
  {paint:evenings,paper:"night",width:W,height:H,lines:[
    [0,"Ein Brot. Jeden Abend isst du die Hälfte von dem, was noch da ist."],
    [8,"Nach wie vielen Tagen ist es aufgegessen?"],
    [16,"Am ersten Abend ein halbes Brot. Am zweiten ein Viertel. Dann ein Achtel."],
    [28.5,"Nach zehn Abenden ist weniger als ein Tausendstel übrig. Nur noch ein Krümel."],
    [40,"Hol die Lupe. Auch den Krümel kannst du halbieren, und danach die Hälfte davon."]]},
  {paint:square,paper:"night",width:W,height:H,lines:[
    [54,"Legen wir hin, was du gegessen hast. Ein Halbes, ein Viertel, ein Achtel."],
    [63.5,"Es wird immer voller. Die Lücke ist jedes Mal genauso groß wie das letzte Stück."],
    [74,"Ganz voll wird das Quadrat nie. Aber so voll, wie du willst."],
    [82,"In Gedanken reicht ein einziges Brot für immer."]]}
],{cover:71});
