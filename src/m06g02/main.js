import { sequence } from "../../shared/math/stage/sequence.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { bean } from "../../shared/math/material/bean.js";
import { seedbed } from "../../shared/math/material/seedbed.js";
import { seedBox } from "../../shared/math/material/nut.js";
import { group,label,line,box } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const table=forestTable(),s=55,soil=seedbed(6,5,()=>"empty",{seed:311,side:s});
const at=[2.6,10.4,26.35,34.6,65.4],ink="#10382f",cream="#fff0bd";
const fields=at.flatMap((time,r)=>Array.from({length:r+1},(_,c)=>({
  r,c,x:(c-2.5)*s,y:(r-2)*s,start:time+c*.86
})));
const larger=seedbed(7,6,()=>"empty",{seed:311,side:48});
function sixth(ctx,m){
  table(ctx);
  seedBox(ctx,196,40,368,320);
  group(ctx,{x:212,y:56},()=>larger.draw(ctx));
  for(let r=0;r<6;r++)for(let c=0;c<=r;c++){
    const x=236+48*c,y=80+48*r,id=7*r+c;
    const a=r<5?1:m.stagger(c,.39,106.65,.53);
    group(ctx,{opacity:a,y:-16*(1-a)},()=>bean(ctx,x,y,22,{id,light:true}));
    group(ctx,{opacity:m.stagger(r,.39,110.5,.75)},()=>bean(ctx,760-x,400-y,22,{id}));
  }
  for(const [x,y,text] of [[380,21,"7 Plätze"],[107,200,"6 Reihen"]]){
    box(ctx,x-70,y-19,140,38,ink,6);
    label(ctx,text,x,y,{size:30,color:cream,max:133});
  }
  group(ctx,{opacity:m.range(113.5,114.6)},()=>{
    box(ctx,587,131,150,138,ink,11);
    label(ctx,"21 + 21",662,170,{color:cream,size:32});
    label(ctx,"= 42",662,228,{color:"#ffcf70",size:37});
  });
}
function step({ctx,m}){
  if(m.t>=106)return sixth(ctx,m);
  table(ctx);
  const move=m.range(73.65,76),turn=m.range(81.3,87.45);
  const x=mix(213,380,move);
  group(ctx,{x,y:200},()=>{
    seedBox(ctx,-soil.w/2-16,-soil.h/2-16,soil.w+32,soil.h+32);
    group(ctx,{x:-soil.w/2,y:-soil.h/2},()=>soil.draw(ctx));
    for(const [i,p] of fields.entries()){
      const a=m.range(p.start,p.start+.62);
      group(ctx,{opacity:a,y:-34*(1-a)},()=>bean(ctx,p.x,p.y,25,{light:true,id:i}));
    }
    const show=m.range(47.6,48.9)-m.range(64.6,65.35);
    group(ctx,{opacity:show},()=>{
      for(let c=0;c<5;c++)box(ctx,s*(c-3)+4,1.5*s+4,s-8,s-8,null,6,cream);
    });
    const copy=m.range(78.4,80.8);
    group(ctx,{opacity:copy,angle:turn*Math.PI,sx:1-.22*Math.sin(turn*Math.PI)},()=>{
      for(const [i,p] of fields.entries())bean(ctx,p.x,p.y,25,{id:i});
    });
  });
  group(ctx,{x:46*move,opacity:1-move},()=>{
    box(ctx,422,35,311,330,ink,13);
    label(ctx,"Reihen",503,70,{size:31,color:cream});
    label(ctx,"Samen",649,70,{size:31,color:cream});
    line(ctx,[[443,102],[712,102]],cream,2.2);
    line(ctx,[[578,51],[578,348]],cream,1.6);
    for(const [r,t] of at.entries()){
      const n=r+1,done=m.t>=t+r*.86+.62;
      const visible=r===4&&m.t>=47||m.t>=t;
      if(!visible)continue;
      const y=131+r*48;
      label(ctx,n,503,y,{size:35,color:cream});
      label(ctx,done?n*(n+1)/2:"?",649,y,{size:35,color:"#ffcb69"});
    }
  });
  group(ctx,{opacity:m.range(89.4,91)},()=>{
    for(const [x,y,text] of [[380,24,"6 Plätze"],[121,200,"5 Reihen"]]){
      box(ctx,x-70,y-22,140,44,ink,6);
      label(ctx,text,x,y,{size:30,color:cream,max:133});
    }
  });
  group(ctx,{opacity:m.range(98,99)},()=>{
    box(ctx,590,129,146,142,ink,13);
    label(ctx,"15 + 15",663,171,{color:cream,size:32});
    label(ctx,"= 30",663,229,{color:"#ffcf70",size:37});
  });
}
sequence([{paint:step,paper:"night",lines:[
  [0,"Für die erste Reihe legen wir genau einen Samen ins Beet. Rechts schreiben wir auf, wie viele Samen schon im ganzen Beet liegen."],
  [9,"Die zweite Reihe bekommt zwei Samen. Schau nach oben. Der erste liegt noch dort. Zusammen sind es drei.","1 + 2 = 3"],
  [17,"Links in der Tabelle steht, wie viele Reihen fertig sind. Rechts steht die Gesamtzahl. Was müssen wir für die dritte Reihe wissen?"],
  [26,"Unsere Regel lautet, jede neue Reihe bekommt einen Samen mehr als die vorige. Zur dritten Reihe gehören also drei neue Samen.","3 + 3 = 6"],
  [35,"In Reihe vier legen wir vier dazu. Im Beet liegen nun zehn. Die Zahl der Reihe und die Gesamtzahl wachsen verschieden schnell.","6 + 4 = 10"],
  [45,"Sage die nächste Gesamtzahl voraus. Die hellen Ränder zeigen die Plätze für die neue Reihe.","1, 3, 6, 10, ?"],
  [54,"Wer die Vier noch einmal zu zehn addiert, wiederholt die letzte Reihe. Unsere Regel verlangt diesmal einen Platz mehr.","10 + ?"],
  [64,"Fünf neue Samen schließen die fünfte Reihe. Zusammen sind es fünfzehn. Die Gesamtzahlen heißen Dreieckszahlen.","10 + 5 = 15"],
  [73,"Es gibt eine zweite Möglichkeit, das Beet zu zählen. Stell dir eine gleich große Kopie mit roten Samen vor."],
  [81,"Wir drehen die Kopie um eine halbe Umdrehung. Ihre längste Reihe landet oben, ihre kürzeste unten."],
  [89,"Ein goldener und fünf rote oben. Zwei goldene und vier rote darunter. In jeder der fünf Reihen liegen jetzt sechs Samen.","5 · 6 = 30"],
  [98,"Beide Farben tragen gleich viel bei. Eine Hälfte des Rechtecks ist das gesuchte Dreieck.","30 : 2 = 15"],
  [106,"Für sechs Reihen kämen sechs Samen dazu. Die doppelte Treppe hätte dann sechs Reihen mit je sieben Plätzen.","15 + 6 = 21   und   6 · 7 : 2 = 21"],
  [115,"Eine Folge von Zahlen allein verrät ihre Regel noch nicht. Hier liefert uns das Beet die Bauanleitung."]
]}],{cover:92});
