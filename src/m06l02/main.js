import { sequence } from "../../shared/math/stage/sequence.js";
import { aquarium } from "../../shared/math/models/aquarium.js";
import { rainPlane } from "../../shared/math/scenes/rain-plane.js";
import { waterBench } from "../../shared/math/scenes/water-bench.js";
import { group,line,polygon,box } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const {stage,word,ink,cream,mint,gold}=waterBench();
const pair=[10,20].map((w,i)=>({dish:aquarium(w,10,4,.17),rain:rainPlane(149+i),x:162+347*i}));
const unit=19.3;
function scene(ctx,m,{pitch=.58,level=.8,light=0,lift=0,split=0}={}){
  stage(ctx);
  return pair.map(({dish,rain,x},i)=>{
    const tank=rain(ctx,dish,{x,y:200+lift,yaw:0,pitch,unit,light,
      fraction:level/dish.height,density:i?.84:.42,time:m.reduced?.48:m.t});
    if(i&&split>0){
      const a=tank.c.project([10,0,level]),b=tank.c.project([10,10,level]);
      const end=a.map((v,k)=>mix(v,b[k],split));
      line(ctx,[a,end],ink,6);
      line(ctx,[a,end],gold,3.8);
    }
    return tank;
  });
}
function shape({ctx,m,index}){
  const pitch=mix(.55,1.56,m.range(1.7,7.23));
  const [a,b]=scene(ctx,m,{level:0,pitch});
  word(ctx,"Innenmaße der Öffnungen",380,39);
  for(const [i,tank] of [a,b].entries()){
    const show=m.range(3.43+4.9*i,4.59+4.9*i);
    group(ctx,{opacity:show},()=>{
      polygon(ctx,tank.top,"#f9fcab23",gold,4);
      word(ctx,i?"20 cm  ×  10 cm":"10 cm  ×  10 cm",pair[i].x,346,gold,32,i?343:250);
    });
  }
}
function shower({ctx,m,index}){
  const tilt=m.range(16.26,22.64);
  const [a]=scene(ctx,m,{level:.8*m.range(0,15.92),light:1-m.range(12,16),
    pitch:mix(1.56,0,m.range(0,7.21)*.58+tilt*.42),lift:44*tilt});
  if(index<2)word(ctx,index?"Nichts geht verloren":"Gleichmäßiger Regen",380,45,cream);
  if(index>=2){
    const y=a.level[0][1],q=m.range(22.7,25);
    group(ctx,{opacity:m.range(21.54,22.67)},()=>{
      line(ctx,[[37,y],[37+686*q,y]],gold,3.7);
      word(ctx,"8 mm",162,139,gold,40);
      word(ctx,"8 mm",509,139,gold,40);
    });
    word(ctx,"Von der Seite",380,353);
  }
}
function halves({ctx,m,index}){
  const pitch=mix(0,1.56,m.range(.17,4.54));
  const [a,b]=scene(ctx,m,{pitch,lift:44*(1-m.range(.17,4.54)),split:m.range(4.69,7.71)});
  word(ctx,"Wie viele kleine Schalen?",380,46);
  group(ctx,{opacity:m.range(8.13,9.21)},()=>{
    const [x,y]=a.level[3];
    for(const i of [0,1]){
      const f=m.range(8.33+i*3.1,10.38+i*3.1);
      const u=mix(x,b.level[3][0]+unit*10*i,f);
      box(ctx,u,y,unit*10,10*unit*Math.sin(pitch),"#fff0a335",1,gold);
    }
    for(const X of [162,509-5*unit,509+5*unit])word(ctx,"1",X,y+unit*5,cream,47);
  });
  if(index===1)word(ctx,"Eine Portion",162,349,gold,32,279);
  if(index===1)word(ctx,"Zwei Portionen",509,349,gold,32,317);
}
function measure({ctx,m,index}){
  stage(ctx);
  const large=index===3;
  const {dish,rain}=pair[+large],w=dish.width;
  const {base,c,level}=rain(ctx,dish,{x:380,y:171,unit:large?19:22,
    pitch:.49,yaw:.24,fraction:.2,time:m.reduced?.51:m.t});
  if(large)line(ctx,[c.project([10,0,.8]),c.project([10,10,.8])],gold,4.2);
  if(index<2){
    line(ctx,[base[0],base[1],base[2]],gold,4.6);
    line(ctx,[base[0],level[0]],mint,5.6);
    word(ctx,"10 cm  ×  10 cm",380,41,gold,35);
    word(ctx,index?"100 cm²  ·  0,8 cm":"8 mm  =  0,8 cm",380,347,mint,38);
  }else{
    word(ctx,"Höhe  0,8 cm",380,36);
    word(ctx,w*10+" cm²  ·  0,8 cm  =  "+w*8+" cm³",380,316,gold,34);
    word(ctx,w*8+" ml",380,368,cream,38);
  }
}
function end({ctx,m,index}){
  const tilt=m.range(.1,6.32);
  scene(ctx,m,{pitch:mix(.71,0,tilt),lift:24*tilt});
  word(ctx,"8 mm Regen",380,45,gold,41);
  word(ctx,"80 ml",162,322,cream,40);
  word(ctx,"160 ml",509,322,cream,40);
  if(index)word(ctx,"Gleiche Höhe   ·   doppelte Fläche",380,369,mint,30);
}
sequence([
  {paint:shape,paper:"night",lines:[
    [0,"Beide Schalen stehen waagerecht. Die kleine Öffnung ist ein Quadrat von zehn Zentimetern Seitenlänge."],
    [8,"Die große ist genauso tief und doppelt so breit. Die Wände beider Schalen gehen senkrecht nach oben."]
  ]},
  {paint:shower,paper:"night",lines:[
    [16,"Wir stellen uns gleichmäßigen Regen vor. Auf jedes kleine Stück fällt so viel Wasser wie auf jedes gleich große daneben."],
    [24,"Nichts spritzt heraus, läuft über oder verdunstet. Welche Schale zeigt am Ende den höheren Wasserstand?"],
    [32,"Geh in Gedanken auf Augenhöhe. Die Böden liegen gleich hoch. Schau, wo das Wasser die vordere Wand berührt."],
    [40,"Eine einzige Linie reicht für beide. Der Abstand vom Boden zur Oberfläche beträgt jedes Mal acht Millimeter. Das ist die Regenhöhe."]
  ]},
  {paint:halves,paper:"night",lines:[
    [48,"Wie kann dann trotzdem mehr Wasser in der breiten Schale sein? Zieh in Gedanken eine Trennwand durch die Mitte."],
    [56,"Jede Hälfte fängt genau so viel auf wie die kleine Schale. Zwei gleiche Portionen liegen nebeneinander. Keine liegt auf der anderen."]
  ]},
  {paint:measure,paper:"night",lines:[
    [64,"Rechnen wir die Menge der kleinen Schale aus. Wir brauchen die Höhe in Zentimetern. Acht Millimeter sind acht Zehntel davon."],
    [72,"Die Grundfläche hat hundert Quadratzentimeter. Darüber steht das Wasser acht Zehntel Zentimeter hoch. Es bildet einen flachen Quader."],
    [80,"Grundfläche mal Höhe gibt sein Volumen. Achtzig Kubikzentimeter sind genau achtzig Milliliter."],
    [88,"Im breiten Gefäß verdoppelt sich nur die Grundfläche. Wir erhalten hundertsechzig Milliliter, wie vorhergesagt."]
  ]},
  {paint:end,paper:"night",lines:[
    [96,"Wenn du wissen willst, wie viele Millimeter Regen gefallen sind, kannst du in jeder der beiden Schalen die Höhe ablesen."],
    [104,"Willst du dagegen wissen, wie viel du jetzt zum Gießen hast, brauchst du auch die Größe der Öffnung."],
    [112,"Die Höhe ist in beiden Schalen gleich. Die doppelte Fläche bringt hier doppelt so viel Wasser."]
  ]}
],{cover:26});
