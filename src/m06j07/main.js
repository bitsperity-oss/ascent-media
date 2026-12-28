import { sequence } from "../../shared/math/stage/sequence.js";
import { foldingBox,tabEdge } from "../../shared/math/models/folding-box.js";
import { boxStudio } from "../../shared/math/scenes/box-studio.js";
import { group,label,line,polygon } from "../../shared/math/view/draw.js";

const {stage,paint,note}=boxStudio(),paper=foldingBox(4,2,3);
const flat=paper.at(0),gold="#ffcb64",cream="#fff7d4",ink="#123b36";
const names=["Vorn und hinten","Links und rechts","Boden und Deckel"];
function opening({ctx,m,index}){
  stage(ctx);
  const a=1-m.range(18.9,28.5),b=1-m.range(13,16.9),l=1-m.range(8.7,12.4);
  const yaw=a*(-.7+.3*m.range(1,7));
  const box=paper.at(a,b,l);
  paint(ctx,box,{yaw,pitch:.42*a,letters:a===0?true:l===1?[0,3,5]:false});
  note(ctx,["4 cm breit · 2 cm tief · 3 cm hoch","Deckel und Boden aufklappen","Die vier Wände hängen zusammen."][index]);
}
const text=(ctx,s,x,y,color=cream,max=522,size=31)=>label(ctx,s,x,y,{size,color,max,halo:ink,haloWidth:6});
function areas({ctx,m,index}){
  stage(ctx);
  const chosen=[[0,2],[1,3],[4,5]][index],values=[12,6,12,6,8,8];
  const c=paint(ctx,flat,{letters:false,hot:chosen,bounds:{y:64,h:235}});
  for(const [i,f] of flat.panels.entries()){
    const on=!chosen||chosen.includes(i);
    const [x,y]=c.project(f.at([f.w/2,f.h/2]));
    if(on)text(ctx,values[i],x,y,gold,57,34);
    else label(ctx,"ABCDEF"[i],x,y,{color:ink,size:30,halo:cream,haloWidth:4});
  }
  text(ctx,names[index]??"Jede Zahl steht für cm²",380,36);
  note(ctx,["4 cm · 3 cm = 12 cm²","2 cm · 3 cm = 6 cm²","4 cm · 2 cm = 8 cm²","2 · (12 + 6 + 8) cm² = 52 cm²"][index]);
}
function open({ctx,m,index}){
  stage(ctx);
  const t=m.range(.42,6.7),v=m.range(6.7,8.5);
  paint(ctx,paper.at(t,v,0),{yaw:-.74*t,pitch:.76*t,omit:[5],letters:t===0?true:false,hot:[4]});
  note(ctx,index?"52 cm² − 8 cm² = 44 cm²":"Die Schachtel bleibt oben offen.");
}
function tabs({ctx,m,index}){
  stage(ctx);
  const c=paint(ctx,flat,{bounds:{x:80,y:36,w:588,h:243}});
  for(const [j,key] of ["Bb","Bt","Dr"].entries()){
    const [a,b]=tabEdge(flat,key).map(c.project);
    const t=m.stagger(j,2.1,1.3,1.45);
    const off=key==="Dr"?[25*t,0]:[0,(j?1:-1)*25*t];
    const inset=([x,y],other)=>[x+off[0]+(other[0]-x)*.19*t,y+off[1]+(other[1]-y)*.19*t];
    if(t>0){
      polygon(ctx,[a,b,inset(b,a),inset(a,b)],gold,ink,2.4);
      line(ctx,[a,b],ink,3,[4,5]);
    }
  }
  note(ctx,index?"Die Laschen liegen später innen.":"Zusätzliches Papier zum Kleben");
}
function both({ctx,m,index}){
  stage(ctx);
  const v=m.range(.56,7.88);
  for(const i of [0,1]){
    const x=29+363*i;
    const body=paper.at(v,Math.min(1,v*1.35),i?0:v);
    paint(ctx,body,{yaw:-.72*v,pitch:(i?.72:.42)*v,letters:false,omit:i?[5]:[],
      bounds:{x,y:31,w:336,h:215}});
    group(ctx,{opacity:m.range(5.2,7.8)},()=>text(ctx,i?"44 cm²":"52 cm²",x+168,280,i?cream:gold));
  }
  note(ctx,index?"Eine Deckfläche macht den Unterschied.":"Mit Deckel und ohne Deckel");
}
sequence([
  {paint:opening,paper:"night",lines:[
    [0,"Wie viel Papier bedeckt diesen Quader genau einmal? Wir zählen alle äußeren Flächen, auch die unten und hinten."],
    [8,"Nimm den Deckel und den Boden dazu. Beide sind vier Zentimeter breit und zwei Zentimeter tief."],
    [18,"Öffne die vier Seitenwände an einer Naht. Zusammen mit Boden und Deckel ergibt das sechs Rechtecke. Finde die gleichen Paare."]
  ]},
  {paint:areas,paper:"night",lines:[
    [30,"A und C sind Vorderseite und Rückseite. Jede ist vier Zentimeter breit und drei hoch. Das sind je zwölf Quadratzentimeter."],
    [40,"B und D sind die schmalen Seiten. Zwei Zentimeter Tiefe mal drei Zentimeter Höhe ergeben je sechs Quadratzentimeter."],
    [49,"E und F sind Boden und Deckel. In jedes dieser Rechtecke passen vier mal zwei Einheitsquadrate. Also jeweils acht."],
    [58,"Zähle jede Größe zweimal. Der Flächeninhalt der gesamten Oberfläche heißt kurz O. Wir messen ihn in Quadratzentimetern.","O = 2 · (12 + 6 + 8) cm² = 52 cm²"]
  ]},
  {paint:open,paper:"night",lines:[
    [68,"Jetzt lassen wir F weg und falten nur den Boden und die vier Wände zusammen. Welches Stück Papier sparen wir?"],
    [78,"Nur der Deckel mit acht Quadratzentimetern fehlt. Der Boden bleibt. Für fünf Flächen brauchen wir 44 Quadratzentimeter."]
  ]},
  {paint:tabs,paper:"night",lines:[
    [87,"Beim Basteln brauchst du zusätzlich Klebelaschen. Hier siehst du drei mögliche Stellen. Die Laschen werden nach innen geknickt."],
    [96,"Wo Papier auf Papier liegt, ist die Außenfläche nur einmal bedeckt. Für den Zuschnitt musst du die Laschen dennoch mitrechnen."]
  ]},
  {paint:both,paper:"night",lines:[
    [106,"Lege beide Netze nebeneinander. Welches gehört zum geschlossenen Paket? Verfolge die obere Fläche beim Falten."],
    [115,"Das Paket braucht sechs Rechtecke, die offene Schachtel fünf. Die Einheit bleibt dieselbe. Wir haben Flächen gezählt."]
  ]}
],{cover:20});
