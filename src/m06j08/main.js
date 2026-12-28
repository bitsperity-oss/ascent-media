import { sequence } from "../../shared/math/stage/sequence.js";
import { group } from "../../shared/math/view/draw.js";
import { unitYard } from "../../shared/math/scenes/unit-yard.js";

const {stage,note,guide,camera,block,bed,dimension}=unitYard();
const base=[0,0,0],emerald="#aaf3e4",cream="#fff7d4";
function one({ctx,m,index}){
  stage(ctx);
  const size=[1,1,1],c=camera(size,{y:157,yaw:.99-.41*m.range(.24,6.2),unit:142});
  bed(ctx,c,1,1,{grid:false});
  const at=block(ctx,c,base,size,"honey");
  group(ctx,{opacity:m.range(8.42,9.95)},()=>dimension(ctx,at(base),at([1,0,0]),"1 cm",{dy:41}));
  group(ctx,{opacity:m.range(10.3,11.8)},()=>dimension(ctx,at([1,0,0]),at([1,1,0]),"1 cm",{dx:74,dy:14,color:emerald}));
  group(ctx,{opacity:m.range(12,13.7)},()=>dimension(ctx,at(base),at([0,0,1]),"1 cm",{dx:-59,color:cream}));
  note(ctx,index===0?"Wie viel Raum nimmt ein Würfel ein?":index===1?"Länge · Breite · Höhe":"1 cm · 1 cm · 1 cm = 1 cm³");
}
function row({ctx,index,m}){
  stage(ctx);
  const c=camera([4,3,1],{pitch:.66,unit:68,y:171});
  bed(ctx,c,4,3);
  for(let j=2;j>=0;j--){
    for(let i=0;i<4;i++){
      const t=j===2?m.stagger(i,1.94,.98,1.25):
        m.range(j?10.9:14.5,j?12.58:16.18);
      if(t>0)block(ctx,c,[i,j,.57*(1-t)],[1,1,1],j===2?"honey":"jade",{opacity:t});
    }
  }
  note(ctx,["4 cm · die erste Reihe","Drei Reihen mit je vier Würfeln","12 Würfel bilden eine Lage."][index]);
}
function stack({ctx,m,index}){
  stage(ctx);
  const gap=.81*(1-m.range(5.15,8.05)),lift=m.range(.5,2.4);
  const c=camera([4,3,2+gap],{pitch:.39,y:161,unit:59,yaw:.62-.28*m.range(10,18)});
  bed(ctx,c,4,3,{grid:false});
  block(ctx,c,base,[4,3,1]);
  if(lift>0)block(ctx,c,[0,0,1+gap],[4,3,1],"honey",{opacity:lift});
  note(ctx,["Zwei gleiche Lagen","12 + 12 = 24 Würfel","4 cm · 3 cm · 2 cm = 24 cm³"][index]);
}
function other({ctx,m,index}){
  stage(ctx);
  const g=.71*(m.range(1.7,6.3)-m.range(21.3,26.8));
  const c=camera([4,3+g*2,2],{unit:54,pitch:.6,y:161,yaw:.34+.51*m.range(.5,7.3)});
  bed(ctx,c,4,3+g*2,{grid:false});
  for(let j=2;j>=0;j--)block(ctx,c,[0,j*(1+g),0],[4,1,2],["honey","jade","clay"][j]);
  note(ctx,["Drei senkrechte Scheiben","Eine Scheibe · 4 · 2 = 8 Würfel","Drei Scheiben · 3 · 8 = 24 Würfel"][index]);
}
function recap({ctx,m}){
  stage(ctx);
  const c=camera([4,3,2],{x:225,unit:61,pitch:.43,y:161,yaw:.85-.35*m.range(1,7.5)});
  bed(ctx,c,4,3,{grid:false});
  block(ctx,c,base,[4,3,2]);
  guide(ctx,"Quader",565,79,{max:251});
  guide(ctx,"Länge · Breite",565,154,{max:279,color:emerald});
  guide(ctx,"· Höhe",565,207,{max:264,color:emerald});
  note(ctx,"V = 24 cm³");
}
sequence([
  {paint:one,paper:"night",lines:[
    [0,"Um Raum zu messen, brauchen wir einen Körper als Einheit. Unser kleiner Holzwürfel passt genau auf ein Quadratzentimeterfeld."],
    [8,"Seine Kanten messen einen Zentimeter. Verfolge die drei Richtungen von einer Ecke aus. Die dritte führt nach oben."],
    [16,"Der Würfel nimmt einen Kubikzentimeter ein. Die kleine Drei erinnert an drei Längen, die wir miteinander multiplizieren.","1 cm³"]
  ]},
  {paint:row,paper:"night",lines:[
    [23,"Wir füllen eine Kiste. Innen ist sie vier Zentimeter lang, drei breit und zwei hoch. In eine Reihe passen vier Würfel."],
    [33,"Die drei Zentimeter Breite geben uns drei solcher Reihen. Die Würfel stehen ohne Zwischenräume nebeneinander."],
    [43,"Vier mal drei sind zwölf. Der Boden hat zwölf Quadratzentimeter Fläche. Zusammen nehmen die zwölf Würfel zwölf Kubikzentimeter ein."]
  ]},
  {paint:stack,paper:"night",lines:[
    [52,"Die Kiste ist zwei Zentimeter hoch. Auf die erste Lage passt eine zweite Lage. Beide sind je einen Zentimeter hoch."],
    [61,"Es passen genau 24 Würfel hinein. Kein Zwischenraum bleibt frei und kein Würfel ragt heraus. Das Volumen V beträgt 24 Kubikzentimeter."],
    [71,"Vier mal drei zählt die Plätze am Boden. Mal zwei zählt beide Lagen. Auch die Maßeinheit kommt dreimal vor.","V = 4 cm · 3 cm · 2 cm = 24 cm³"]
  ]},
  {paint:other,paper:"night",lines:[
    [81,"Müssen wir immer von unten nach oben zählen? Wir ziehen dieselben Würfel in drei senkrechten Scheiben auseinander."],
    [91,"Jede Scheibe enthält vier Würfel nebeneinander und zwei übereinander. Das sind acht in jeder Scheibe."],
    [100,"Schiebe die drei Scheiben zusammen. Die Lücken zählen wir nicht mit. Drei mal acht ergibt dieselben 24 Würfel."]
  ]},
  {paint:recap,paper:"night",lines:[
    [111,"Für jeden Quader gilt, dass Länge mal Breite mal Höhe sein Volumen ergibt. Miss alle Kanten in derselben Einheit.","V = Länge · Breite · Höhe"],
    [119,"Für die Füllung zählen die Innenmaße. Die Wand der Kiste gehört zum Material und braucht selbst Platz."]
  ]}
],{cover:59});
