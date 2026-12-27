import { sequence } from "../../shared/math/stage/sequence.js";
import { dial } from "../../shared/math/view/dial.js";
import { bank } from "../../shared/math/material/bank.js";
import { rings } from "../../shared/math/material/ripple.js";
import { channel,current,floatBand } from "../../shared/math/view/current.js";
import { dot,box,label,group,line } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { linear } from "../../shared/math/core/motion.js";


const paths=[-1,1].map(d=>channel([[-90,200+d*65],[0,200+d*100],[144,200+d*115],
  [355,200+d*115],[455,200+d*103],[609,200+d*56],[722,200+d*68]]));
const base=bank(760,400,paths,{bed:87,seed:77});
function card(ctx,x,y,text,w=190){
  box(ctx,x-w/2,y-24,w,48,"#123231ed",20);
  label(ctx,text,x,y,{size:29,color:"#fff9df",max:w-20});
}
function pond({ctx,m,index,p}){
  const u=m.range(12,21,linear);
  const a=m.range(21,44,linear);
  const shift=m.reduced?0:m.t;
  const zoom=1+.44*(1-m.range(0,6))+.25*m.range(26,38)-.25*m.range(49,58);
  const left=(760-760*zoom)*(.2+.8*m.range(22,39));
  group(ctx,{x:left,y:200*(1-zoom),sx:zoom},()=>{
    ctx.drawImage(base,0,0,760,400);
    dot(ctx,837,197,269,"#948649");
    dot(ctx,837,197,257,gradient(ctx.createRadialGradient(785,192,60,815,197,258),"#215466","#307d83","#72beac"));
    for(const [i,path] of paths.entries()){
      const width=(i+1)*36;
      const front=193+160*u+410*a;
      current(ctx,path,{t:shift,width,speed:160/9});
      group(ctx,{opacity:1-m.range(43,51)},()=>{
        floatBand(ctx,path,front-160*u,front,width,"#ffcf60ea");
        if(i)floatBand(ctx,path,front-160*u,front,2,"#9f4d28");
      });
      const [x,y]=path.point(193);
      group(ctx,{opacity:m.range(5,9)*(1-m.range(24,30))},()=>{
        line(ctx,[[x,y-50],[x,y+50]],"#153835",8);
        line(ctx,[[x,y-50],[x,y+50]],"#fffee5",3,[6,6]);
      });
      rings(ctx,652,200+(i?1:-1)*60,76,(shift+i*2)%5,{aspect:.74});
    }
    for(let i=0;i<17;i++){
      const x=691+Math.cos(i*13.8)*52,y=192+Math.sin(i*1.1)*183;
      const r=6+3*Math.sin(i);
      if(Math.abs(y-200)<108)continue;
      dot(ctx,x,y+1,r,"#164845");
      dot(ctx,x,y-1,r,i%2?"#7fa947":"#bac85a");
      if(i%3===0)dot(ctx,x+3,y-2,3,"#fff4cd");
    }
  });
  group(ctx,{opacity:m.range(7,11)*(1-m.range(29,34))},()=>{
    dial(ctx,p,355,199,57,u);
    card(ctx,493,199,Math.round(60*u)+" s",106);
  });
  if(index>=5&&index<7){
    const t=m.range(39,44);
    group(ctx,{opacity:t*(1-m.range(50,53))},()=>{
      card(ctx,198,85,"eine Portion",231);
      card(ctx,198,315,"zwei Portionen",231);
    });
  }
  if(index>=7){
    const t=m.range(53,61,linear);
    for(const [i,path] of paths.entries()){
      floatBand(ctx,path,193,193+t*160,(i+1)*36,"#ffd875");
      if(i)floatBand(ctx,path,193,193+t*160,2,"#a45120");
    }
    card(ctx,323,200,"1 min",128);
  }
}
sequence([{paint:pond,paper:"linen",lines:[
  [0,"Hörst du im Kopf schon das Wasser? Zwei Bäche münden in denselben Teich."],
  [6,"Beide Rinnen haben einen rechteckigen Querschnitt. Wassertiefe und Fließtempo sind gleich."],
  [12,"Eine Minute im Zeitraffer. Wir färben alles golden, was in dieser Zeit die gestrichelten Linien passiert."],
  [21,"Die Uhr hält an. Beide goldenen Spuren sind gleich lang."],
  [29,"Unten fließt das Wasser auf doppelter Breite. Die feine Linie teilt die Spur in zwei gleiche Hälften."],
  [38,"Jede Hälfte enthält so viel Wasser wie die ganze obere Spur. In einer Minute kommt unten also doppelt so viel an."],
  [46,"Im Teich verschwinden die Grenzen. Woher kam wie viel?"],
  [53,"Wir können die Bäche vergleichen, wenn wir für beide dieselbe Zeit wählen."],
  [61,"Wie viel Wasser in einer Minute? Darin steckt die kleine Frage nach dem „pro“."]
]}],{cover:23});
