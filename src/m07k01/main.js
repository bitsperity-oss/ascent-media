import { haloLabel } from "../../shared/math/view/halo.js";
import { sequence } from "../../shared/math/stage/sequence.js";
import { pebble } from "../../shared/math/material/stone.js";
import { rings } from "../../shared/math/material/ripple.js";
import { group,line,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { landscape } from "../../shared/math/material/valley.js";
import { grain } from "../../shared/math/material/fibre.js";
import { pairGrid } from "../../shared/math/view/pair-grid.js";
import { mix,random } from "../../shared/math/core/numbers.js";

const sky=landscape(),r=random(60),water=153;
const river=layer(760,400,ctx=>{
  sky(ctx,760,302,"dawn",17);
  box(ctx,0,water,760,400,gradient(ctx.createLinearGradient(0,water,0,400),"#85b9b1","#245c5d","#153f42"));
  const reflection=layer(760,400,g=>{
    group(g,{x:0,y:2*water,sy:-1,sx:1},()=>sky(g,760,302,"dawn",17));
    g.globalCompositeOperation="destination-in";
    box(g,0,water,760,249,gradient(g.createLinearGradient(0,water,0,303),"#ffffffe2","#ffffff47","#ffffff00"));
  },1.6);
  ctx.drawImage(reflection,0,0,760,400);
  for(let i=0;i<70;i++){
    const x=r()*830-36,y=water+r()*288;
    if(y<229||y<312&&Math.abs(x-380)<270)continue;
    group(ctx,{opacity:.33},()=>pebble(ctx,12+i,x,y,9+30*r()));
  }
  grain(ctx,12,119);
},1.6);
const rock=(ctx,key,x,y,size)=>pebble(ctx,key==="K"?4:6,x,y,size);
function stream({ctx,m}){
  ctx.drawImage(river,0,0,760,400);
  const a=m.range(8,18),b=m.range(21,27);
  for(const [i,k] of ["K","B"].entries()){
    const x=i?518:242;
    group(ctx,{x,y:168,sx:1.28,sy:.86},()=>{
      ctx.beginPath();ctx.rect(-115,-137,230,147);ctx.clip();
      rock(ctx,k,0,-12,82);
    });
    const v=mix(x,760-x,a);
    group(ctx,{opacity:.53+.47*b},()=>{
      ctx.beginPath();ctx.rect(0,177,760,220);ctx.clip();
      group(ctx,{x:v,y:195+63*b+(i?4:121)*Math.sin(a*Math.PI),sx:1.28-.28*b,sy:-(.8+.2*b)},()=>{
        rock(ctx,k,0,0,82-b*22);
      });
    });
    if(!m.reduced)rings(ctx,x,177,140,(m.t+i*2)%4.5,{aspect:.15});
  }
  if(!m.reduced){
    for(let i=0;i<86;i++){
      const x=(i*3491+m.t*9) % 876-86,y=173+(i*137)%223;
      line(ctx,[[x,y],[x+40+20*Math.sin(i+m.t),y+1.5*Math.cos(i+m.t)]],"#e5f7df65",1.3);
    }
  }
  group(ctx,{opacity:b},()=>{
    label(ctx,"Blau",242,344,{color:"#fff9df",size:33,face:"Fraunces"});
    label(ctx,"Kupfer",518,344,{color:"#fff9df",size:33,face:"Fraunces"});
  });
}
const grid=pairGrid({rows:["K","B"],x:188,y:149,cell:111,gap:8});
function record({ctx,p,m}){
  const first=m.t<24?"K":"B",second=m.t<24?"B":"K";
  const fill=m.range(13,16);
  group(ctx,{opacity:m.range(1,6)},()=>{
    label(ctx,"2. Blick",297,34,{size:26,color:p.other});
    label(ctx,"1. Blick",76,96,{size:24,color:p.mark});
    grid.paint(ctx,p,{
      head:k=>rock(ctx,k,0,0,42),
      content:(a,b,i,j)=>{
        const chosen=a===first&&b===second;
        const t=chosen||a==="K"&&b==="B"?fill:m.stagger(i*2+j,1.3,30,1);
        group(ctx,{opacity:t},()=>{
          rock(ctx,a,-23,0,23);rock(ctx,b,23,0,23);
        });
      },
      fill:(a,b)=>a===first&&b===second&&m.t>=12&&m.t<30?p.glow:p.soft,
      focus:m.t>=12&&m.t<30?[first,second]:null
    });
  });
  const switchOrder=m.range(21,24);
  for(const [i,k] of ["K","B"].entries()){
    const x=mix(i?660:514,i?514:660,switchOrder);
    const y=188+(i?1:-1)*57*Math.sin(switchOrder*Math.PI);
    rock(ctx,k,x,y,61);
    haloLabel(ctx,p,k,x,y,{size:35,color:"#fff9db",halo:"#1e322d",width:6});
  }
  label(ctx,"1",514,86,{size:29,color:p.mark});
  label(ctx,"2",660,86,{size:29,color:p.other});
  label(ctx,m.t<31?"( "+first+" , "+second+" )":"2 · 2 = 4",588,308,{color:p.ink,size:40,face:"Fraunces"});
}
sequence([
 {paper:"dusk",paint:stream,lines:[
   [0,"Zwei Steine im Fluss. Einer schimmert wie Kupfer, einer wie blauer Schiefer."],
   [8,"Die Wellen tragen ihre Spiegelbilder aneinander vorbei."],
   [17,"Dieselben Farben, in welcher Reihenfolge? Schau zweimal hin."],
   [23,"Bei jedem Blick kannst du dir einen der beiden Steine merken. Auch zweimal denselben."]
 ]},
 {paper:"night",paint:record,lines:[
   [31,"Wir schreiben K für Kupfer und B für Blau. Zuerst merken wir uns Kupfer, danach Blau."],
   [38,"Der erste Blick legt die Zeile fest. Der zweite bestimmt die Spalte."],
   [44,"Wo sich beide treffen, liegt das Paar Kupfer, Blau.","(K, B)"],
   [51,"Und wenn der erste Blick dem blauen Stein gilt und der zweite dem kupfernen?"],
   [56,"Die gleichen Steine führen uns zu einem anderen Feld. Die Plätze zählen.","(B, K) ≠ (K, B)"],
   [62,"Zusammen mit Kupfer, Kupfer und Blau, Blau sind es vier mögliche Paare. Über ihre Chancen wissen wir noch nichts."]
 ]}
],{cover:20});
