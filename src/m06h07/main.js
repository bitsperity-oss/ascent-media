import { sequence } from "../../shared/math/stage/sequence.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { tiles } from "../../shared/math/material/tiles.js";
import { house,families } from "../../shared/math/view/quadrilateral-house.js";
import { label,line,box,group } from "../../shared/math/view/draw.js";
import { rad } from "../../shared/math/models/geometry.js";

const table=forestTable(),tile=tiles(),cream="#fff3cc",ink="#0c3534",gold="#ffcb64";
function tray(ctx){
  table(ctx);
  box(ctx,19,17,722,364,ink,12,cream);
}
function sorting({ctx,p,m,index,beat,data}){
  tray(ctx);
  const [key,first,second,answer]=data;
  const [name,pts]=families[key];
  const initial=index<2,t=m.t;
  const angle=initial?rad(45*m.range(2.2,6.6)):0;
  const parallel=key==="trapezoid"||key==="parallelogram"||key==="rectangle"||index===8;
  const sides=["rhombus","kite","rectangle","square"].includes(key);
  const appear=initial?1:beat.range(0,.68);
  const u=initial?m.range(9.4,11.3):beat.range(1.7,3.8);
  const w=initial?m.range(11.9,13.3):beat.range(3.9,5.1);
  group(ctx,{x:208,y:201,angle,opacity:appear},()=>{
    group(ctx,{x:-208,y:-201},()=>{
      tile(ctx,p,pts.map(([x,y])=>[208+x,201+y]),{right:u,parallel:parallel?u:0,sides:sides?u:0});
    });
  });
  const put=(text,y,size=32,color=cream)=>label(ctx,text,568,y,{size,color,max:312});
  put(answer?"Welche Form?":name,79,38,gold);
  line(ctx,[[418,120],[718,120]],"#fff2c299",2);
  if(initial&&t<9){
    put("auf der Spitze",195);
    put("anderer Name?",259);
  }else{
    group(ctx,{opacity:u},()=>put(first,174));
    group(ctx,{opacity:w},()=>put(second,228));
    group(ctx,{opacity:initial?m.range(14.1,15.4):beat.range(5.5,6.45)},()=>{
      if(answer)put(name,309,39,gold);
    });
  }
}
function tree({ctx,m}){
  table(ctx);
  box(ctx,7,5,746,390,ink,10,cream);
  const test=m.t>=18&&m.t<26;
  const levels=[4,9,12,15].filter(t=>t<=m.t).length;
  house(ctx,test?"rectangle":"square",levels);
}
sequence([
  {paint:sorting,paper:"night",lines:[
    [0,"Drehen wir diese Holzplatte auf die Spitze. Ist sie noch ein Quadrat? Oder wurde etwas anderes daraus?",null,["square","","",true]],
    [9,"Die Striche zeigen vier gleich lange Seiten. Vier kleine Ecken zeigen rechte Winkel. Nach dem Drehen ist alles noch da.",null,["square","4 gleiche Seiten","4 rechte Winkel",true]],
    [18,"Wir sortieren von der großen Familie zur kleineren. Ein Trapez hat hier mindestens ein Paar paralleler Gegenseiten.",null,["trapezoid","mindestens 1 Paar","parallel",true]],
    [27,"Gleiche Pfeilmarken zeigen parallele Seiten. Sie haben überall denselben Abstand. Ein weiteres Paar ist erlaubt.",null,["trapezoid","1 Paar markiert","2 wären erlaubt",false]],
    [36,"Diese Platte hat sogar zwei solche Paare. Das macht sie zum Parallelogramm. Sie erfüllt auch die Trapezregel.",null,["parallelogram","2 Paare parallel","auch ein Trapez",true]],
    [48,"Vier rechte Winkel machen das Rechteck aus. Gegenüberliegende Seiten sind parallel. Damit ist jedes Rechteck ein Parallelogramm.",null,["rectangle","4 rechte Winkel","2 Paare parallel",true]],
    [59,"Bei diesem Rechteck sind auch noch alle Seiten gleich lang. Damit ist es ein Quadrat. Ein besonderer Fall des Rechtecks.",null,["square","4 rechte Winkel","4 gleiche Seiten",true]],
    [74,"Nun zählt nur die Länge. Alle vier Seiten gleich lang, das nennen wir Raute. Die Winkel dürfen dabei schief sein.",null,["rhombus","4 gleiche Seiten","hier ohne 90°",true]],
    [83,"Auch eine Raute ist ein Parallelogramm. Das Quadrat erfüllt die Rautenregel ebenfalls. Es hat vier gleich lange Seiten.",null,["square","Rechteck","und Raute",true]],
    [91,"Beim Drachen bilden wir zwei Paare aus je zwei gleich langen Nachbarseiten. Jede Seite kommt nur einmal vor.",null,["kite","2 Paare gleich langer","Nachbarseiten",true]],
    [101,"Die Paare dürfen gleich lang sein. Bei der Raute sind alle vier Seiten gleich lang. Damit ist jede Raute auch ein Drachenviereck.",null,["rhombus","4 gleiche Seiten","auch ein Drachen",true]]
  ]},
  {paint:tree,paper:"night",lines:[
    [112,"Lies jeden Pfeil von unten nach oben als „ist auch ein“. Das Quadrat ist ein Rechteck und eine Raute.",null,null,"Quadrat mit je einem Pfeil zu Rechteck und Raute."],
    [121,"Beide Wege führen zum Parallelogramm und damit zum Trapez. Über die Raute erreichst du außerdem den Drachen."],
    [130,"Rückwärts stimmt das nicht immer. Ein langes, schmales Rechteck hat vier rechte Winkel, aber keine vier gleich langen Seiten."],
    [138,"Die Stellung auf dem Tisch ist egal. Du kannst jeden Namen prüfen, indem du nach seinen Eigenschaften fragst."]
  ]}
],{cover:7});
