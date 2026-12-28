import { sequence } from "../../shared/math/stage/sequence.js";
import { projections } from "../../shared/math/models/pythagoras.js";
import { footDiagram } from "../../shared/math/view/pythagoras.js";
import { arc } from "../../shared/math/view/geometry.js";
import { rotate } from "../../shared/math/models/geometry.js";
import { interpolate } from "../../shared/math/models/plane.js";
import { rightMark,wedge } from "../../shared/math/view/angles.js";
import { label,group,polygon,line,box } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";
import { ceramic } from "../../shared/math/material/mosaic.js";
const s=projections(4,9),u=31;
const text=(ctx,p,t,x,y,size=31,color=p.ink)=>label(ctx,t,x,y,{size,color,face:"Fraunces"});
function whole({ctx,p,m}){
  const show=m.range(4,10);
  const {C,A,B,H}=footDiagram(ctx,p,s,{x:120,w:520,y:301,names:{H:"D"},height:show,projection:show,fill:show,arcs:m.range(10,15)});
  group(ctx,{opacity:m.range(16,21)},()=>{
    wedge(ctx,p,H,C,A,{r:46,ink:p.other,text:"α",size:23,offset:24,halo:p.paper});
    wedge(ctx,p,B,C,H,{r:46,ink:p.mark,text:"β",size:23,offset:24,halo:p.paper,arcs:2});
  });
}
function align({ctx,p,m}){
  const dx=m.range(2,10),r=m.range(13,25),shift=m.range(25,32);
  const left=[302-87*dx,324],right=[302+130*dx+186*shift,324];
  const B=[left[0]-u*s.p,324],C=[left[0],324-u*s.h];
  const turn=rotate(right,-r*Math.PI/2);
  const A=turn([right[0]+u*s.q,324]),D=turn([right[0],324-u*s.h]);
  ceramic(ctx,[B,left,C],{mode:"blue",shadow:0});ceramic(ctx,[right,A,D],{mode:"pearl",shadow:0});
  rightMark(ctx,p,B,left,C,{ink:p.ink});rightMark(ctx,p,D,right,A,{ink:p.ink});
  line(ctx,[B,left],p.other,6);line(ctx,[right,A],p.mark,6);
  line(ctx,[C,left],p.ink,4,[8,5]);line(ctx,[D,right],p.ink,4,[8,5]);
  wedge(ctx,p,left,B,C,{r:29,ink:p.other,text:"α",size:23,offset:20,halo:p.paper});
  wedge(ctx,p,A,D,right,{r:29,ink:p.other,text:"α",size:23,offset:20,halo:p.paper});
  function name(s,a,b,offset,ink=p.ink){
    const [x,y]=interpolate(a,b,.5);
    text(ctx,p,s,x+offset[0],y+offset[1],28,ink);
  }
  name("p",B,left,[0,27],p.other);name("h",C,left,[23,0]);
  group(ctx,{opacity:m.range(6,10)},()=>{
    const k=r*Math.PI/2;
    name("q",A,right,[26*Math.sin(k),26*Math.cos(k)],p.mark);
    name("h",D,right,[-23*Math.cos(k),23*Math.sin(k)]);
  });
  group(ctx,{opacity:m.range(33,38)},()=>{
    for(const [a,b] of [[B,left],[D,right]])line(ctx,[[a[0],365],[b[0],365]],p.other,2.1,[7,6]);
    text(ctx,p,"p / h",151,72,36);text(ctx,p,"h / q",406,72,36);text(ctx,p,"=",280,72,38);
  });
}
function ratio({ctx,p,m}){
  const t=m.range(8,15);
  for(const [i,s] of ["p","h","h","q"].entries()){
    const x=[251,251,506,506][i],y=i%2?174:67;
    const dest=[[193,248],[560,248],[464,248],[289,248]][i];
    const [u,v]=interpolate([x,y],dest,t);
    // The left h passes below q, so the two letters never cover each other.
    text(ctx,p,s,u,v+(i===1?110*Math.sin(Math.PI*t):0),49,[p.other,p.ink,p.ink,p.mark][i]);
  }
  group(ctx,{opacity:1-m.range(8,10)},()=>{
    for(const x of [251,506])line(ctx,[[x-54,118],[x+54,118]],p.ink,3.8);
    text(ctx,p,"=",380,117,43);
  });
  group(ctx,{opacity:m.range(12,16)},()=>{
    for(const [x,s] of [[241,"·"],[380,"="],[512,"·"]])text(ctx,p,s,x,248,48);
  });
  group(ctx,{opacity:m.range(18,23)},()=>text(ctx,p,"h² = p · q",380,114,49));
  group(ctx,{opacity:m.range(25,30)},()=>text(ctx,p,"h = √(p · q)",380,336,39));
}
function areas({ctx,p,m}){
  const unit=34;
  const show=m.range(6,14);
  const rect=(x,y,w,h,mode,a,b)=>{
    ceramic(ctx,[[x,y],[x+w*unit,y],[x+w*unit,y+h*unit],[x,y+h*unit]],{mode,shadow:3});
    text(ctx,p,a,x+w*unit/2,y-26,28);
    text(ctx,p,b,mode==="blue"?x+w*unit+26:x-26,y+h*unit/2,28);
    group(ctx,{opacity:show},()=>{
      for(let i=1;i<w;i++)line(ctx,[[x+i*unit,y],[x+i*unit,y+h*unit]],p.ink+"77",1.3);
      for(let i=1;i<h;i++)line(ctx,[[x,y+i*unit],[x+w*unit,y+i*unit]],p.ink+"77",1.3);
    });
  };
  rect(69,118,9,4,"amber","q = 9","4");rect(498,84,6,6,"blue","h","h");
  text(ctx,p,"=",435,189,39);
  group(ctx,{opacity:m.range(12,17)},()=>{
    text(ctx,p,"4 · 9 = 36",222,344,32);text(ctx,p,"6 · 6 = 36",599,344,32);
  });
}
function finish({ctx,p,m}){
  const f=m.at(track([0,5],[8,5],[15,3],[21,6]));
  group(ctx,{opacity:m.range(13,17)},()=>arc(ctx,[271.5,291],205.5,Math.PI,2*Math.PI,p.other,2.4,[6,6]));
  footDiagram(ctx,p,projections(f,12-f),{x:66,y:291,w:411,names:{H:"D"},showC:true});
  for(const [i,s] of ["a² = c · p","b² = c · q","h² = p · q"].entries()){
    group(ctx,{opacity:m.stagger(i,4,0,2)},()=>{
      if(i===2)box(ctx,522,249,217,68,p.glow,11);
      text(ctx,p,s,630,99+92*i,33);
    });
  }
}
sequence([
 {paper:"linen",paint:whole,lines:[
   [0,"Blicke noch einmal auf das rechtwinklige Dreieck. Was verraten die beiden Hypotenusenabschnitte über die Höhe selbst?"],
   [8,"Das Lot von C trifft die Hypotenuse in D. Von B bis D messen wir p, von D bis A messen wir q. Die Höhe CD heißt h."],
   [17,"Die Winkel bei B und A ergänzen sich zu neunzig Grad. Im linken Teildreieck bleibt bei C deshalb β, im rechten α."],
   [26,"Beide Teildreiecke enthalten α, β und einen rechten Winkel. Also sind sie zueinander ähnlich. Welche Katheten entsprechen sich?"]
 ]},
 {paper:"tide",paint:align,lines:[
   [35,"Trenne die beiden Dreiecke entlang der Höhe. Die gestrichelte Strecke taucht jetzt zweimal auf. Beide Kopien sind gleich lang."],
   [43,"Die blaue Strecke p bleibt unten. Achte beim rechten Dreieck auf die rotbraune Strecke q."],
   [51,"Drehe das rechte Dreieck um neunzig Grad. Die gestrichelte Höhe liegt danach unten, die rotbraune Strecke steht aufrecht."],
   [60,"Lege beide rechten Winkel auf dieselbe Linie. Beim Winkel α liegen jetzt waagerecht die Katheten p und h."],
   [69,"Senkrecht stehen h und q. In ähnlichen Dreiecken stimmen die Verhältnisse entsprechender Seiten überein.","p / h = h / q"],
   [78,"Lies jede Seite der Gleichung als waagerechte Länge geteilt durch senkrechte Länge. Einmal im linken und einmal im rechten Dreieck."]
 ]},
 {paper:"meadow",paint:ratio,lines:[
   [86,"Die Höhe steht links im Nenner und rechts im Zähler. Alle drei Längen sind positiv."],
   [94,"Multipliziere beide Seiten mit h und mit q. Links kürzt sich h, rechts q. Was bleibt übrig?"],
   [103,"Links steht das Produkt p mal q, rechts das Quadrat der Höhe. Dies ist der Höhensatz des Euklid.","h² = pq"],
   [112,"Als Länge ist h positiv. Wir ziehen die positive Quadratwurzel. Sie heißt auch geometrisches Mittel von p und q.","h = √(pq)"]
 ]},
 {paper:"linen",paint:areas,lines:[
   [121,"Das Quadrat über der Höhe hat denselben Flächeninhalt wie ein Rechteck aus den Abschnitten p und q."],
   [130,"Ist p vier und q neun Längeneinheiten lang, enthält das Rechteck sechsunddreißig Einheitsquadrate."],
   [139,"Im gleich großen Quadrat liegen sechs Reihen mit je sechs Feldern. Die Höhe beträgt sechs. Der arithmetische Mittelwert wäre dagegen sechseinhalb."]
 ]},
 {paper:"meadow",paint:finish,lines:[
   [148,"Vergleiche die drei Sätze. Jede Kathete gehört zur ganzen Hypotenuse und ihrem eigenen Abschnitt."],
   [156,"Die Höhe verbindet beide Abschnitte direkt. Wenn der Fußpunkt zu einem Ende rückt, wird einer der Faktoren klein."],
   [164,"Bei festem c ist die Höhe in der Mitte am größten. Das ist der höchste Punkt des Thaleshalbkreises."]
 ]}
],{cover:74});
