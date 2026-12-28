import { sequence } from "../../shared/math/stage/sequence.js";
import { leafBeetle } from "../../shared/math/material/leaf-beetle.js";
import { measuringPier } from "../../shared/math/material/measuring-pier.js";
import { group,box,line,label,dot } from "../../shared/math/view/draw.js";
import { fractionMark } from "../../shared/math/view/marks.js";
import { mix,Fraction as Q } from "../../shared/math/core/numbers.js";
import { fractionWindow } from "../../shared/math/models/fraction-window.js";

const {x,top,bottom,kerf,draw,length}=measuringPier();
const interval=fractionWindow(new Q(1,4),new Q(1,3));
const a=interval.left.number(),b=interval.right.number(),gap=length*(b-a);
const red="#7f2214",blue="#0b4855",gold="#ffe9a7";
function tracks({ctx,p,m}){
  const t=m.t,z=m.range(33.8,38.2)-m.range(46.7,50.7);
  const mid=x(interval.midpoint.number()),center=mix(380,mid,z);
  const close=m.range(24.8,27.7),scale=mix(1,2.77,z);
  const out=m.range(43.2,50.7);
  const first=m.range(3.2,11.3),second=m.range(15.4,22.7);
  const light=m.range(28.7,30.1);
  draw(ctx,m.reduced?0:t,{scale,center},()=>{
    for(const [u,k,c,upper] of [[b,first,red,true],[a,second,blue,false]]){
      const y=upper?166:234,d=upper?1:-1;
      const end=x(u*k),path=mix(end,x(upper?.91:.83),out);
      if(k>0)line(ctx,[[x(0),y],[end,y]],c,3.8,[3,6]);
      kerf(ctx,u,{upper,ink:c,depth:20,width:7});
      line(ctx,[[x(u),y-d*18],[x(u),y+d*(4+30*close)]],c,2.5);
      leafBeetle(ctx,path,y,17,{path:path-x(0),blue:!upper,feel:m.reduced?0:t});
    }
    group(ctx,{opacity:light},()=>{
      box(ctx,x(a),190,gap,20,gold,1,"#562b10");
      for(const u of [a,b])dot(ctx,x(u),200,3.4,"#522707");
    });
    if(t>=52)for(let i=0;i<12;i++){
      const arrive=i<4?m.stagger(i,.92,53.1,.38):m.stagger(i-4,.49,58.4,.42);
      group(ctx,{opacity:arrive},()=>{
        const px=x(0)+i*gap;
        box(ctx,px,190,gap,20,i===3?gold:i%2?"#dfb46c":"#f5e1b4",1,"#5f3015");
        line(ctx,[[px,187],[px,213]],"#562b10",2.3);
      });
    }
  });
  const title=(u,k,y,ink)=>{
    box(ctx,x(u)-39,y-50,78,100,"#fff8dd",14,ink);
    fractionMark(ctx,p,1,k,x(u),y,{size:41,color:ink});
  };
  if(z===0){
    group(ctx,{opacity:m.range(7,8)},()=>title(b,3,68,red));
    group(ctx,{opacity:m.range(18,19)},()=>title(a,4,331,blue));
    for(const i of [0,1]){
      box(ctx,x(i)-30,289,60,55,"#112e2c",12);
      label(ctx,i,x(i),318,{color:gold,size:35});
    }
  }
  if(z===1){
    const w=gap*scale;
    line(ctx,[[380-w/2,238],[380-w/2,249],[380+w/2,249],[380+w/2,238]],"#3f1c0b",3);
    label(ctx,"?",380,201,{size:45,color:"#48220b",weight:630});
  }
}
sequence([{paint:tracks,paper:"linen",lines:[
  [0,"Am Rand des Teichs liegt ein Brett. Auf dem Holz sind zwei Kerben. Die linke Kante ist der Start."],
  [7,"Der rote Käfer läuft oben entlang. Seine Kerbe liegt bei einem Drittel der Brettlänge."],
  [15,"Der blaue Käfer startet unten an derselben Kante. Er hält schon bei einem Viertel an."],
  [24,"Schau genau auf die Kerben. Beide Wege haben dasselbe Ganze. Um wie viel reicht der obere Weg weiter?"],
  [33,"Von nahem ist die Lücke groß genug für einen Käfer. Aber welchen Teil des ganzen Bretts macht sie aus?"],
  [42,"Stell dir einen winzigen Messstab vor. Er reicht gerade von der einen Kerbe bis zur anderen."],
  [51,"Lege ihn links an. Wie viele dieser Stäbe passen bis zur unteren Kerbe? Und wie viele bis zur oberen?"],
  [60,"Zähle weiter bis zum Ende. Die kleine Lücke passt genau zwölfmal aufs Brett. Warum geht das ohne Rest auf?"]
]}],{cover:30});
