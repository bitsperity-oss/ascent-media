import { sequence } from "../../shared/math/stage/sequence.js";
import { paperGarden,dimension,altitude,footnote } from "../../shared/math/scenes/paper-garden.js";
import { stripCut } from "../../shared/math/models/strip-cut.js";
import { group,label,line,polygon } from "../../shared/math/view/draw.js";
import { parallelMark } from "../../shared/math/view/angles.js";

const {stage,patch}=paperGarden(),ink="#123b36",cream="#fff7cc",gold="#ffcb64";
const bed=stripCut(6,3,2),steep=stripCut(3,4,8,4);
function pieces(ctx,strip,screen,slide,stack=0,raise=0){
  const {main,tip}=strip.positions(slide,stack);
  patch(ctx,main.map(screen),{anchor:screen(strip.body[0])});
  const lift=raise*4*slide*(1-slide);
  group(ctx,{y:-lift},()=>patch(ctx,tip.map(screen),{
    anchor:screen(strip.corner[0]),edge:gold,tint:"#f6a52258",shade:lift+5
  }));
}
function simple({ctx,p,m,index}){
  stage(ctx);
  const point=([x,y])=>[132+x*62,273-y*62];
  const [A,B,C,D]=bed.polygon.map(point),F=[D[0],A[1]],E=[C[0],B[1]];
  const slide=m.range(34.5,41.5);
  const cut=m.range(26.5,28.5);
  if(cut<1)patch(ctx,[A,B,C,D]);
  group(ctx,{opacity:cut},()=>pieces(ctx,bed.strips[0],point,slide,0,45));
  group(ctx,{opacity:1-m.range(15,17)},()=>{
    for(const [a,b] of [[A,B],[D,C]])parallelMark(ctx,a,b,cream,{size:14});
    for(const [a,b] of [[A,D],[B,C]])parallelMark(ctx,a,b,cream,{count:2,size:13});
  });
  group(ctx,{opacity:m.range(8,10)-m.range(31,33)},()=>{
    dimension(ctx,A,B,"6 m",{color:gold,offset:[0,31]});
    dimension(ctx,A,D,"schräg",{offset:[-89,-5]});
  });
  group(ctx,{opacity:m.range(16,18)-m.range(31,33)},()=>{
    altitude(ctx,p,D,A,B,"3 m",{t:m.range(16.2,20.5),offset:[49,0]});
  });
  if(slide>0&&slide<1)polygon(ctx,[B,E,C],"#e3df9e29",gold,2);
  group(ctx,{opacity:m.range(42,44)},()=>{
    dimension(ctx,F,E,"6 m",{color:gold,offset:[0,32]});
    altitude(ctx,p,D,F,E,"3 m");
    label(ctx,"Rechteck",442,48,{color:cream,size:31});
  });
  footnote(ctx,["Zwei Seitenpaare sind parallel.","Eine Seite als Grundseite wählen",
    "Höhe = senkrechter Abstand","Schnitt auf dem Lot","Nur verschieben","Gleiche Höhe, gleich lange Grundseite",
    "6 m · 3 m = 18 m²","Grundseite mal Höhe"][index]);
}
function strips({ctx,p,m,index}){
  stage(ctx);
  const point=([x,y])=>[132.5+x*45,276-y*45];
  const [A,B,C,D]=steep.polygon.map(point);
  const align=m.range(33.55,39.6),cut=m.range(19,20.4);
  if(cut<1)patch(ctx,[A,B,C,D]);
  group(ctx,{opacity:1-m.range(9,11)},()=>{
    dimension(ctx,A,B,"3 m",{color:gold});
    altitude(ctx,p,D,A,B,"4 m",{offset:[48,0]});
  });
  for(let i=1;i<4;i++){
    const u=m.stagger(i-1,2.4,10.4,1.35);
    group(ctx,{opacity:u*(1-cut)},()=>line(ctx,[point([2*i,i]),point([2*i+3,i])],gold,4));
  }
  group(ctx,{opacity:cut},()=>{
    for(const [i,s] of steep.strips.entries()){
      pieces(ctx,s,point,m.stagger(i,1.52,21.6,3.8),align);
    }
  });
  group(ctx,{opacity:m.range(40,42)},()=>{
    const a=point([4,0]),b=point([7,0]);
    dimension(ctx,a,b,"3 m",{color:gold,offset:[0,29]});
    altitude(ctx,p,point([4,4]),a,b,"4 m");
  });
  footnote(ctx,["Der Lotfuß liegt außerhalb.","Vier gleich hohe Streifen","In jedem Streifen passt der Schnitt.",
    "Vier kleine Rechtecke","Das ganze Rechteck","3 m · 4 m = 12 m²"][index]);
}
sequence([
  {paint:simple,paper:"night",lines:[
    [0,"Das Beet ist ein Parallelogramm. Je zwei Seiten sind parallel. Wir arbeiten mit einem Papierbild. Es darf kein Stück fehlen."],
    [8,"Wir wählen die untere Seite als Grundseite. Sie ist sechs Meter lang. Ist die schräge Seite die Höhe?"],
    [16,"Die Höhe ist der senkrechte Abstand zwischen den Parallelen. Dazu fällen wir das Lot. Es misst drei Meter."],
    [25,"Schneide auf dem Papier genau entlang des Lots. Links liegt jetzt ein Dreieck."],
    [34,"Schiebe es um die Länge der Grundseite nach rechts. Weil die schrägen Ränder parallel und gleich lang sind, passt es genau."],
    [43,"Ohne Lücke, ohne Überlappung. Das Rechteck ist so breit wie die alte Grundseite und so hoch wie der Abstand der Parallelen."],
    [53,"Wir haben dieselbe Fläche wie vorher. Im Rechteck können wir sie berechnen. Sechs mal drei ergibt achtzehn Quadratmeter."],
    [61,"Wir schreiben g für die gewählte Grundseite und h für die zugehörige Höhe.","A = g · h"]
  ]},
  {paint:strips,paper:"night",lines:[
    [68,"Hier ist das Beet viel schräger. Das Lot von links oben trifft nur die Verlängerung der Grundseite. Wo schneiden wir jetzt?"],
    [78,"Zerlege das Beet parallel zur Grundseite. Wir machen die Streifen so schmal, dass das Lot in jedem einzelnen auf die Seite fällt."],
    [87,"Jeder Streifen ist wieder ein Parallelogramm. Setze das kleine Dreieck jeweils von links nach rechts um."],
    [98,"Alle vier Streifen sind jetzt Rechtecke mit derselben Breite. Schiebe sie bündig übereinander."],
    [108,"Vier Höhen von je einem Meter ergeben wieder die ganze Höhe. Die Breite bleibt drei Meter. Die schräge Seite brauchen wir nicht."],
    [119,"Je schräger das Beet, desto mehr Streifen können nötig sein. Die Flächenregel bleibt dieselbe.","A = g · h"]
  ]}
],{cover:25});
