import { functionBrush } from "../../shared/math/stage/function-brush.js";
import { strips,stripEdges } from "../../shared/math/models/strips.js";
import { plane } from "../../shared/math/models/plane.js";
import { gatherStrips } from "../../shared/math/view/glass-strips.js";
import { landscape } from "../../shared/math/material/valley.js";
import { frond } from "../../shared/math/material/botany.js";
import { boards } from "../../shared/math/material/jetty.js";
import { layer,gradient } from "../../shared/math/view/surface.js";
import { decimal } from "../../shared/math/view/plot.js";
import { dot,line,label,box } from "../../shared/math/view/draw.js";

const g=plane([0,24],[0,10],[79,82,526,288]),sky=landscape(),wood=boards(900,109,{planks:2});
const basin={x:690,y:370,w:119,h:288,capacity:240};
const ink="#133f41",gold="#ffdb83";
const base=layer(900,500,ctx=>{
  sky(ctx,900,453,"dawn",97);
  wood(ctx,0,391);
  box(ctx,31,16,610,412,"#f7f5de68",18,"#ffffd3bb");
  box(ctx,53,60,576,330,"#fff8dd61",11);
  for(let i=0;i<=10;i+=2){
    line(ctx,[g.point(0,i),g.point(24,i)],i?"#153d4457":ink,i?1.6:3);
    label(ctx,i,54,g.y(i),{size:25,color:ink});
  }
  for(let t=0;t<=24;t+=4){
    line(ctx,[g.point(t,0),g.point(t,10)],t?"#16332d44":ink,t?1.4:3);
    box(ctx,g.x(t)-22,379,44,37,"#fff3cd",6);
    label(ctx,t,g.x(t),398,{size:24,color:ink});
  }
  label(ctx,"Zufluss   l/h",74,41,{size:28,color:ink,align:"left",weight:600});
  label(ctx,"Zeit   h",602,41,{size:26,color:ink,align:"right"});
  box(ctx,661,18,211,408,"#173336bf",20,"#ffdf95");
  label(ctx,"Summe",765,47,{size:30,color:"#fff2c3",face:"Fraunces"});
  box(ctx,690,82,119,288,gradient(ctx.createLinearGradient(690,0,809,0),"#d0fff356","#eafff51b","#b9fffa56"));
  for(let i=0;i<=12;i++){
    const y=370-i*24;
    line(ctx,[[810,y],[i%3?817:824,y]],"#fff2d6",2);
    if(!(i%3))label(ctx,i*20,843,y,{size:21,color:"#ffefca"});
  }
  label(ctx,"Liter",764,401,{size:25,color:"#fff7d9"});
  frond(ctx,935,522,156,-2.16,22);
  frond(ctx,-15,505,98,-.87,52);
},1.7);
function paint({ctx,model}){
  ctx.drawImage(base,0,0,900,500);
  const {trace,approx,cursor,progress}=model;
  const amount=gatherStrips(ctx,g,approx.cells,{...basin,progress,markers:false,
    shade:({i})=>i%2?{light:"#97e3d1",deep:"#196777"}:{light:"#a2e8fc",deep:"#226891"}});
  line(ctx,[[690,80],[690,370],[809,370],[809,80]],"#e1fff6",3.1);
  line(ctx,[[696,97],[696,359]],"#fdffff70",4);
  line(ctx,[[684,80],[815,80]],gold,5);
  const path=trace.knots.map(q=>g.point(...q));
  line(ctx,path,"#fff8dd",7);
  line(ctx,path,"#74351f",3.6);
  for(const z of approx.cells)dot(ctx,...g.point(z.x,z.height),4,gold,"#503a24",1.3);
  if(cursor!=null)dot(ctx,...path[cursor],9,"#fff6b8",ink,3.8);
  box(ctx,96,435,710,53,"#0b2f2cdb",17,"#eeb87d");
  label(ctx,approx.cells.length+" Streifen",227,461,{size:27,color:"#fff4d2",max:223});
  label(ctx,"Im Becken    "+decimal(amount,2)+" l",573,461,{size:29,color:"#c4f7e3",max:400});
}
const initial=Array.from({length:97},(_,i)=>{
  const t=i/4;
  return Math.round(10*(1.9+5.9*Math.exp(-(((t-7)/3)**2))+4.2*Math.exp(-(((t-17)/2.82)**2))+.4*Math.sin(t*1.1)))/10;
});
functionBrush({lead:"Male den Zufluss ins Bild. Die goldenen Punkte lesen jeweils die Mitte eines Zeitstreifens ab. Wie gut trifft die Summe deiner Streifen den gezeichneten Verlauf?",
  label:"Zeit von 0 bis 24 Stunden, Zufluss von 0 bis 10 Litern pro Stunde.",grid:g,width:900,height:500,
  initial,quantum:.1,setting:{name:"Streifenbreite",min:.25,max:8,initial:2,format:x=>decimal(x,3)+" h"},
  derive:(trace,width)=>({approx:strips(trace.value,stripEdges(0,24,width))}),
  describe:(x,y)=>Math.floor(x)+" Uhr "+String(60*(x%1)).padStart(2,"0")+"   ·   "+decimal(y,1)+" l/h",
  explain:({trace,approx},width)=>{
    const dx=approx.cells.at(-1).dx;
    return "Schätzung ≈ "+decimal(approx.balance,2)+" l    ·    Gezeichnet ≈ "+decimal(trace.balance,2)+" l"+
      (dx<width-1e-8?"    ·    Letzter Streifen nur "+decimal(dx,3)+" h":"");
  },
  paint,start:"Mengen sammeln",duration:6.5});
