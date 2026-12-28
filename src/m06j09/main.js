import { sequence } from "../../shared/math/stage/sequence.js";
import { aquarium } from "../../shared/math/models/aquarium.js";
import { waterCase } from "../../shared/math/scenes/water-case.js";
import { unitYard } from "../../shared/math/scenes/unit-yard.js";
import { group } from "../../shared/math/view/draw.js";

const {stage,guide,note,camera,block,bed}=unitYard(329);
const tank=aquarium(10,10,10),thick=aquarium(10,10,10,1);
const dim=[10,10,10],view={x:226,y:159,yaw:.48,pitch:.286,unit:20.8};
const c=camera(dim,view),mint="#aaf3e4",gold="#ffcb64";
function legend(ctx,title,a,b){
  guide(ctx,title,550,78,{size:35,max:325,color:gold});
  guide(ctx,a,550,157,{size:34,max:323});
  guide(ctx,b,550,238,{size:34,max:333,color:mint});
}
function glass(ctx,model,m,fraction,measure){
  waterCase(ctx,model,{...view,unit:model.wall?18.7:view.unit,fraction,measure,
    ripple:m.reduced?0:m.t,marks:true});
}
function start({ctx,m,index}){
  stage(ctx);
  glass(ctx,tank,m,m.range(.84,6.8),index?"inside":false);
  if(index)legend(ctx,"Innenkante","1 dm = 10 cm","10 · 10 · 10");
  else legend(ctx,"Ein Liter","Wie groß ist","dieser Würfel?");
  note(ctx,index?"Drei Kanten von je 10 cm":"Wir füllen bis zum Rand.");
}
function layer({ctx,m,index}){
  stage(ctx);bed(ctx,c,10,10);
  if(index===0){
    for(let i=0;i<10;i++){
      const t=i===0?1:m.stagger(m.reduced?Math.floor(i/4):i,m.reduced?1.6:.49,.95,m.reduced?.8:1.04);
      if(t>0)block(ctx,c,[i,9,1.8*(1-t)],[1,1,1],"honey",{opacity:t});
    }
    legend(ctx,"Eine Reihe","10 Würfel","10 cm³");
  }else if(index===1){
    for(let j=9;j>=0;j--){
      const t=j===9?1:m.stagger(m.reduced?Math.floor((9-j)/4):9-j,m.reduced?1.75:.6,9.23,1.14);
      if(t>0)block(ctx,c,[0,j,1.8*(1-t)],[10,1,1],j===9?"honey":"jade",{opacity:t});
    }
    legend(ctx,"Eine Lage","10 · 10 Würfel","100 cm³");
  }else{
    for(let j=0;j<10;j++){
      const t=j===0?1:m.stagger(m.reduced?Math.floor(j/3):j,m.reduced?1.8:.69,18.55,1.05);
      if(t>0)block(ctx,c,[0,0,j+1.02*(1-t)],[10,10,1],j%2?"honey":"jade",{opacity:t,weight:1.5});
    }
    legend(ctx,"Zehn Lagen","10 · 100 Würfel","1000 cm³");
  }
  note(ctx,["1 kleiner Würfel · 1 cm³","Alle Reihen zusammen sind 1 cm hoch.",
    "Jede Lage enthält 100 kleine Würfel.","1 dm³ = 1000 cm³"][index]);
}
function litre({ctx,m,index}){
  stage(ctx);
  glass(ctx,tank,m,m.range(.62,5.63),"inside");
  legend(ctx,index?"Kleine Einheit":"Große Einheit",index?"1 cm³":"1 dm³",index?"1 ml":"1 l");
  note(ctx,"1 Liter hat 1000 Milliliter.");
}
function walls({ctx,m,index}){
  stage(ctx);
  glass(ctx,thick,m,index?m.range(10.2,15.5):0,index?"inside":"outside");
  if(!index)legend(ctx,"Außen","12 cm · 12 cm","11 cm hoch");
  else legend(ctx,"Innen","10 cm · 10 cm","10 cm hoch");
  note(ctx,index?"Nur der Innenraum nimmt Wasser auf.":"Wände und Boden je 1 cm dick");
}
function metre({ctx,m,index}){
  stage(ctx);bed(ctx,c,10,10,{grid:false});
  for(let j=0;j<10;j++){
    const u=j===0?1:m.stagger(m.reduced?Math.floor(j/3):j,m.reduced?1.75:.67,2.4,1.12);
    if(u>0)block(ctx,c,[0,0,j+.86*(1-u)],[10,10,1],j===0?"honey":"sky",{opacity:u,weight:1.4});
  }
  if(index)legend(ctx,"Ein Kubikmeter","10 · 10 · 10 l","1000 l");
  else legend(ctx,"Eine Lage","10 · 10 Liter","100 l");
  note(ctx,index?"1 m³ = 1000 dm³ = 1000 l":"Neuer Maßstab · 1 Würfel für 1 Liter");
}
sequence([
  {paint:start,paper:"night",lines:[
    [0,"Genau ein Liter füllt diesen Würfel bis zum Rand. Welche Länge müssen die Kanten im Inneren haben?"],
    [8,"Wir messen innen einen Dezimeter in jeder Richtung. Das sind zehn Zentimeter. Prüfen wir es mit den kleinen Würfeln."]
  ]},
  {paint:layer,paper:"night",lines:[
    [16,"Ein kleiner Würfel hat einen Kubikzentimeter Volumen. Zehn passen nebeneinander an die hintere Kante."],
    [25,"Zehn Reihen füllen die erste Lage. Das sind hundert kleine Würfel. Die Lage ist nur einen Zentimeter hoch."],
    [34,"Jetzt brauchen wir zehn solcher Lagen übereinander. Zehn mal hundert ergibt tausend kleine Würfel."],
    [44,"Ein Kubikdezimeter hat also tausend Kubikzentimeter. Der Faktor zehn kommt in allen drei Richtungen vor.","1 dm³ = 1000 cm³"]
  ]},
  {paint:litre,paper:"night",lines:[
    [51,"Ein Liter ist genau der Raum eines Kubikdezimeters. Das ist die Verbindung zwischen Litern und den Kanten unseres Würfels.","1 l = 1 dm³"],
    [60,"Teile beides durch tausend. Ein Milliliter nimmt genau so viel Platz ein wie ein Kubikzentimeter.","1 ml = 1 cm³"]
  ]},
  {paint:walls,paper:"night",lines:[
    [69,"Hier sind die Wände und der Boden einen Zentimeter dick. Außen messen wir zwölf Zentimeter in beiden Bodenrichtungen und elf in der Höhe."],
    [79,"Ziehe links und rechts je eine Wand ab, genauso vorn und hinten. In der Höhe fehlt nur der Boden. Innen bleibt genau ein Liter."]
  ]},
  {paint:metre,paper:"night",lines:[
    [89,"Jetzt steht jeder kleine Würfel für einen ganzen Liter. Auf einen Quadratmeter passen zehn mal zehn davon in eine Lage."],
    [99,"Zehn Lagen reichen einen Meter hoch. Zehn mal hundert Liter ergeben tausend Liter. Das ist ein Kubikmeter.","1 m³ = 1000 l"],
    [108,"Prüfe bei einer Füllung immer zuerst, welche Längen wirklich im Inneren liegen."]
  ]}
],{cover:47});
