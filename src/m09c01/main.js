import { sequence } from "../../shared/math/stage/sequence.js";
import { random } from "../../shared/math/core/numbers.js";
import { metricLength } from "../../shared/math/models/decades.js";
import { box,line,polygon,dot,group,label } from "../../shared/math/view/draw.js";
import { fieldScale,focusBox } from "../../shared/math/view/scale.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { landscape,pine } from "../../shared/math/material/valley.js";
import { blade } from "../../shared/math/material/leaf.js";
import { spruce } from "../../shared/math/material/spruce.js";
import { cottage } from "../../shared/math/material/cottage.js";
import { bellMeadow } from "../../shared/math/material/bellflower.js";
import { pollen,veinField } from "../../shared/math/material/pollen.js";
import { grain } from "../../shared/math/material/fibre.js";

const sky=landscape(),fir=spruce(77),meadow=bellMeadow(71),leaf=blade(),dust=pollen();
const fields=[];
function still(i,create){
  if(!fields[i])fields[i]=create();
  return fields[i];
}
function ridge(i){
  return layer(760,400,g=>{
    const rand=random(627+i);
    sky(g,760,400,"dawn",205);
    if(i<2){
      const rock=gradient(g.createLinearGradient(64,80,234,342),"#e0ba8a","#996f50","#466052","#1e4336");
      const crest=i===0?[[0,198],[99,135],[214,205],[307,110],[357,87],[389,111],[484,209],[539,195],[760,308]]:
        [[0,0],[214,0],[334,83],[412,148],[536,175],[658,249],[760,314]];
      polygon(g,[[0,400],...crest,[760,400]],rock);
      for(let j=0;j<320;j++){
        const a=Math.floor(rand()*(crest.length-1)),[x,y]=crest[a],[u,v]=crest[a+1];
        const f=rand(),X=x+f*(u-x),Y=y+f*(v-y),d=rand()*96+44;
        polygon(g,[[X,Y],[X-d*.45,Y+d],[X+8+rand()*22,Y+rand()*84]],j%2?"#4a3c3630":"#ffe39a24");
      }
      if(!i)polygon(g,[[257,155],[307,110],[357,87],[389,111],[429,152],[367,121],[382,150],[333,119],[304,145],[310,125]],"#fff2d6d4");
      for(let k=0;k<3;k++){
        const points=Array.from({length:155},(_,j)=>{
          const x=j*5,y=(i?214:260)+k*31+.16*x-26*Math.sin(x/112+k)+rand()*3;
          if(i)pine(g,x,y+3,4+rand()*9,"#33513c",j*7);
          return [x,y];
        });
        polygon(g,[[0,400],...points,[760,400]],["#405d44","#365639","#254436"][k]);
      }
    }else{
      const k=i===2?1:10;
      polygon(g,[[0,281],[300,227],[470,239],[760,196],[760,400],[0,400]],"#879440");
      for(let j=0;j<(i===2?117:12);j++){
        const x=rand()*758;
        fir(g,x,223+rand()*46,k*(33+rand()*74));
      }
      const x=i===2?400:217,y=i===2?232:183;
      cottage(g,[x,y],{size:.6*k,light:.63});
      for(let j=0;j<2400;j++){
        const x=rand()*760,y=270+rand()*138;
        const h=k*(.7+rand()*4);
        line(g,[[x,y],[x+rand()*h*.28,y-h]],j%2?"#b9bc53":"#4e762d",.6*k**.5);
        if(j%8===0)dot(g,x,y-h,.41*k,j%3?"#ffe9a8":"#a794e5");
      }
    }
    grain(g,12,872);
  },1.65);
}
function close(ctx,t){
  box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(32,57,721,380),"#486535","#1c442c","#255140","#6a7943"));
  const r=random(61);
  for(let j=0;j<90;j++)dot(ctx,r()*760,r()*400,4+r()*42,"#e7eb8612");
  const a=-.22+.012*Math.sin(t*.76);
  group(ctx,{x:380,y:200,angle:a},()=>{
    line(ctx,[[-422,-14],[-257,9]],"#a6ac57",9);
    leaf(ctx,{x:-260,y:13,area:1.69});
  });
}
const point=[[413,228],[377,268],[416,239],[459,288],[249,297],[380,200],[380,200],[380,200]];
function journey({ctx,p,index:i,beat:m}){
  if(i<4)ctx.drawImage(still(i,()=>ridge(i)),0,0,760,400);
  if(i===4)meadow(ctx,m.reduced?0:m.t);
  if(i===5)close(ctx,m.reduced?0:m.t);
  if(i>5){
    still(i,()=>veinField(i-6))(ctx);
    const r=73/200*380*10**(i-8);
    const f=m.range(0,5);
    dot(ctx,380+.13*r,200+.1*r,r*1.03,"#4f351767");
    dust(ctx,380,200,r,.12);
    if(i===8)group(ctx,{opacity:f},()=>{
      line(ctx,[[380-r,200],[380+r,200]],"#483210",2.5);
      for(const x of [380-r,380+r])line(ctx,[[x,189],[x,211]],"#483210",3);
      box(ctx,296,177,168,46,"#16352e",12);
      label(ctx,"73 µm",380,200,{size:31,face:"Fraunces",color:p.ink});
    });
  }
  if(i<4)for(let n=0;n<18;n++){
    const t=m.reduced?0:m.t;
    dot(ctx,(n*117+t*4)%760,121+(n*19)%241+6*Math.cos(n+t*.48),.8+(n%3)*.51,"#fff4bbb0");
  }
  if(i<8)focusBox(ctx,...point[i],76,40,m.range(2,4.7));
  fieldScale(ctx,4-i);
  box(ctx,484,22,251,54,"#0f2929e8",12);
  label(ctx,"Bildbreite   "+metricLength(2,4-i),610,49,{size:24,color:p.ink});
}
sequence([{paper:"night",paint:journey,lines:[
 [0,"Zwanzig Kilometer von Rand zu Rand. Der kleine Rahmen zeigt unseren nächsten Ausschnitt."],
 [7,"Die Bergwand tritt hervor. Ein Schnitt, ein Zehntel der Breite. Beobachte den Balken unten links."],
 [14,"Unter dem Grat steht eine Hütte. Der Balken im Bild bleibt gleich lang. Jetzt steht er für vierzig Meter."],
 [21,"Eine Wiese vor der Hütte. Noch einmal ein Zehntel. In welche Richtung wandert das Komma?"],
 [28,"Die Glockenblumen säumen den Weg. Zwei Meter füllen das ganze Bild."],
 [35,"Ein Blatt. Die Rippe läuft wie ein Weg quer durch das Grün. Zwanzig Zentimeter von Rand zu Rand."],
 [42,"Zwei Zentimeter. Zwischen den Blattadern liegt ein winziger heller Punkt."],
 [49,"Zwei Millimeter. Das Pollenkorn ist schon als Kugel zu erkennen. Jetzt noch ein letzter Schnitt."],
 [56,"Ein Pollenkorn im Modell. Sein Durchmesser beträgt 73 Mikrometer. Wie schreiben wir das in Metern?","1 µm = 0,000001 m"]
]}],{cover:62});
