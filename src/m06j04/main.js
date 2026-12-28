import { sequence } from "../../shared/math/stage/sequence.js";
import { fieldBook } from "../../shared/math/material/field-book.js";
import { pencil } from "../../shared/math/material/pencil.js";
import { studyWorkshop } from "../../shared/math/material/study-workshop.js";
import { studySolid } from "../../shared/math/models/study-solid.js";
import { cabinetBox } from "../../shared/math/models/cabinet-box.js";
import { bench,shadow } from "../../shared/math/material/bench.js";
import { group,dot,box,label,polygon,line,trace } from "../../shared/math/view/draw.js";
import { arc } from "../../shared/math/view/geometry.js";
import { interpolate } from "../../shared/math/models/plane.js";

const book=fieldBook({seed:381}),table=bench("autumn",261,{foreground:false});
const solid=studyWorkshop(),block=studySolid(1,4,3,2);
const ink="#123b36",rust="#933411",teal="#00625d",cream="#fff7d5";
const shape=cabinetBox(4,3,2,{x:252,y:266,unit:65});
const {front:f,back:b}=shape;
function say(ctx,s,x=415,y=342,color=ink,max=535,size=31){
  label(ctx,s,x,y,{size,color,max,halo:"#fff6dd",haloWidth:5});
}
function grid(ctx){
  book(ctx);
  for(let i=0;i<17;i++){
    const x=154.5+i*32.5;
    line(ctx,[[x,38],[x,320]],"#28635228",1.3);
  }
  for(let j=0;j<9;j++){
    const y=38.5+j*32.5;
    line(ctx,[[142,y],[688,y]],"#28635228",1.3);
  }
}
function draw(ctx,points,t,{color=ink,dash=[],size=.61,angle=-.63,weight=4}={}){
  if(t<=0)return;
  const path=trace(points,t);
  line(ctx,path,color,weight,dash);
  if(t<1)pencil(ctx,path.at(-1),{angle,size,ink:color});
}
function intro({ctx,m}){
  table(ctx,()=>{
    const k=80,pitch=.38*(1-m.range(3.2,7));
    shadow(ctx,380,287,194,29);
    solid(ctx,block,{x:380,y:171+k*Math.cos(pitch),scale:k,yaw:.55*(1-m.range(3.2,7)),pitch});
    box(ctx,101,319,558,64,ink,16,cream);
    label(ctx,"4 cm breit · 2 cm hoch · 3 cm tief",380,352,{color:cream,size:31});
  });
}
function face(ctx,t=1){
  draw(ctx,[...f,f[0]],t);
  if(t===1){say(ctx,"4 cm",382,300);say(ctx,"2 cm",194,200);}
}
function start({ctx,m,index}){
  grid(ctx);face(ctx,m.range(1,6.8));
  say(ctx,index?"Vorne gilt der gewählte Maßstab.":"Beginne mit der Vorderseite.");
}
function depth({ctx,m,index}){
  grid(ctx);
  face(ctx);
  if(index===0){
    const t=m.range(1,5);
    line(ctx,[f[1],[672,266]],ink,2.4,[7,6]);
    draw(ctx,[f[1],b[1]],t,{color:rust,size:.58,weight:5});
    if(t===1){
      arc(ctx,f[1],43,-Math.PI/4,0,rust,3.8);
      say(ctx,"45°",620,236,rust);
    }
  }else{
    line(ctx,[f[1],b[1]],rust,5);
    for(const [j,i] of [3,2,0].entries()){
      const t=m.stagger(j,2,21.4,1.66);
      draw(ctx,[f[i],b[i]],t,{color:i===0?teal:rust,angle:i===3?-.3:-.26,dash:i===0?[5,9]:[],size:.56});
    }
    if(index===1)say(ctx,"1,5 cm",590,271,rust,151);
  }
  say(ctx,["Tiefenkanten hier unter 45°","3 cm : 2 = 1,5 cm im Bild","Gleiche Richtung, gleiche Länge"][index]);
}
function finish({ctx,m,index}){
  grid(ctx);
  const u=m.range(5.5,8);
  group(ctx,{opacity:u},()=>{
    polygon(ctx,f,"#227c6640");
    polygon(ctx,shape.roof,"#fac34da1");
    polygon(ctx,shape.side,"#ae54164d");
  });
  for(const i of [1,2,3])line(ctx,[f[i],b[i]],rust,4.7);
  draw(ctx,[b[3],b[2],b[1]],m.range(.6,5.9),{size:.6,angle:-.22});
  face(ctx);
  for(const [i,path] of shape.hidden.entries()){
    draw(ctx,path,i===0?1:m.stagger(i,1.8,11.3,1.52),{color:teal,angle:.23,dash:[7,7],size:.54,weight:3.3});
  }
  group(ctx,{opacity:m.range(10.3,11.65)},()=>dot(ctx,...b[0],7,teal,cream,2.5));
  say(ctx,["Verbinde die hinteren Endpunkte.","Drei Kanten liegen hinter Flächen.","Die verdeckten Kanten sind gestrichelt.","Ein Quader hat zwölf Kanten."][index]);
}
function compare({ctx,m,index}){
  grid(ctx);
  const mini=cabinetBox(4,3,2,{x:169,y:238,unit:44}),{front:a,back:b}=mini;
  polygon(ctx,a,"#65b99463",ink,3.4);
  polygon(ctx,mini.roof,"#efb14180",ink,3.4);
  polygon(ctx,mini.side,"#ae541650",ink,3.4);
  for(const e of mini.hidden)line(ctx,e,teal,2.6,[5,6]);
  line(ctx,[a[1],b[1]],rust,6);
  say(ctx,"Schrägbild",272,75);
  say(ctx,"1,5 cm",330,275,rust);
  const ground=cabinetBox(4,3,2,{x:458,y:253,unit:44});
  const rect=[[0,0],[4,0],[4,3],[0,3]].map(ground.plan);
  say(ctx,"Grundriss",549,75);
  draw(ctx,[...rect,rect[0]],m.range(.45,6.8),{angle:-.5,size:.46});
  if(m.t>6.8){
    say(ctx,"4 cm",546,287);
    const top=interpolate(rect[1],rect[2],m.range(8,10.8));
    line(ctx,[rect[1],top],rust,6);
    group(ctx,{x:665,y:187,angle:-Math.PI/2},()=>say(ctx,"3 cm",0,0,rust));
  }
  say(ctx,["Von oben siehst du die ganze Tiefe.","Gleicher Maßstab · andere Ansicht","Tiefenmaß = 2 · gezeichnete Länge"][index]);
}
sequence([
  {paint:intro,paper:"night",lines:[
    [0,"Unsere Kiste ist drei Zentimeter tief. Von vorn sehen wir davon nichts. Wie zeigen wir die Tiefe auf einem Blatt Papier?"]
  ]},
  {paint:start,paper:"linen",lines:[
    [9,"Zeichne auf Papier die Vorderseite. Unten vier Zentimeter, rechts zwei nach oben. Schließe das Rechteck."],
    [17,"Wir zeichnen in Originalgröße. Die Vorderseite behält ihre Form. Die Zentimeter gelten für das Papier in deinem Heft."]
  ]},
  {paint:depth,paper:"linen",lines:[
    [26,"Für die Richtung nach hinten treffen wir eine Wahl. Hier zeichnen wir schräg nach rechts oben, unter einem Winkel von 45 Grad."],
    [35,"Damit die Kiste natürlich wirkt, zeichnen wir die Tiefe halb so lang. Aus drei Zentimetern werden im Bild anderthalb."],
    [45,"Von jeder Ecke geht es in dieselbe Richtung. Miss die anderthalb Zentimeter auf der schrägen Linie selbst."]
  ]},
  {paint:finish,paper:"linen",lines:[
    [56,"Verbinde die hinteren Endpunkte. Die Kanten oben und an der Seite verlaufen parallel zu den entsprechenden Kanten vorn."],
    [66,"Eine hintere Ecke liegt im Bild hinter der Vorderfläche. Dort treffen drei Kanten zusammen, die wir nicht direkt sehen."],
    [74,"Zeichne verdeckte Kanten gestrichelt. So kann man sie verfolgen und trotzdem Vorderseite und Rückseite unterscheiden."],
    [83,"Vier Kanten vorn, vier hinten und vier Verbindungen ergeben zwölf. Die Tiefenkanten stehen im Raum senkrecht zur Vorderfläche."]
  ]},
  {paint:compare,paper:"linen",lines:[
    [93,"Gleiche Kiste, zwei Zeichnungen im gleichen Maßstab. Im Grundriss schaust du senkrecht von oben auf den Boden der Kiste."],
    [103,"Im Grundriss misst die Kiste vier Zentimeter mal drei Zentimeter. Dieselbe Tiefe erscheint im Schrägbild nur halb so lang."],
    [114,"Für unser Schrägbild verdoppelst du die gezeichnete Tiefenlänge. Bei einer anderen Zeichenregel musst du zuerst die Verkürzung kennen."]
  ]}
],{cover:80});
