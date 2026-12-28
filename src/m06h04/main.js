import { sequence } from "../../shared/math/stage/sequence.js";
import { canal } from "../../shared/math/scenes/canal.js";
import { group,dot,line,label,box,arrow } from "../../shared/math/view/draw.js";
import { rightMark,parallelMark } from "../../shared/math/view/angles.js";
import { segmentMarks } from "../../shared/math/view/geometry.js";
import { reflect } from "../../shared/math/models/geometry.js";
import { interpolate } from "../../shared/math/models/plane.js";

const map=canal(),ink="#0c3534",cream="#fff7d7",gold="#ffd05d",ice="#a1faf0";
const A=[map.right,96],B=[map.right,304],P=[map.left,96];
const image=reflect(A,B)(P);
function badge(ctx,text,x,y,w=182){
  box(ctx,x-w/2,y-27,w,54,ink,8,cream);
  label(ctx,text,x,y+1,{size:31,max:w-15,color:cream});
}
function point(ctx,a,name,dx=0,dy=-36){
  dot(ctx,...a,10,gold,ink,3.8);
  if(name)label(ctx,name,a[0]+dx,a[1]+dy,{size:31,weight:600,color:cream,halo:ink,haloWidth:8});
}
function segment(ctx,a,b,color=gold){
  line(ctx,[a,b],ink,11);
  line(ctx,[a,b],color,5);
}
function shores(ctx,x,from=15,to=385,up=true,down=true){
  const u=[x,from],v=[x,to],m=interpolate(u,v,.5);
  segment(ctx,u,v,cream);
  for(const [which,tip] of [[up,u],[down,v]])if(which){
    arrow(ctx,m,tip,ink,10,29);
    arrow(ctx,m,tip,cream,6,23);
  }
}
function guided(ctx,p,y){
  const {a,b}=map.span(y,y);
  segment(ctx,a,b);
  rightMark(ctx,p,a,b,[b[0],y+22],{ink:gold,size:24,weight:4});
  label(ctx,"6 m",380,y+33,{size:30,color:gold,halo:ink,haloWidth:6});
  point(ctx,a);
  point(ctx,b);
}
function route({ctx,p,m}){
  map.paint(ctx,m.reduced?0:m.t);
  const t=m.t;
  const dim=.76*m.range(8,10)-.26*m.range(31,35)+.35*m.range(54,58)-.85*m.range(109,113);
  box(ctx,0,0,760,400,"rgba(7,40,36,"+dim+")");
  const shift=m.range(41,47)-m.range(57,60)+m.range(84,89);
  const span=map.span(P[1],B[1]-208*shift);
  group(ctx,{opacity:m.range(109,113)},()=>map.approach(ctx));
  const beam=1-m.range(8,10)+m.range(32,34)-m.range(38,41)+m.range(109,113);
  group(ctx,{opacity:beam},()=>span.bridge(ctx));
  const mapLine=m.range(8,10)-m.range(109,113);
  group(ctx,{opacity:mapLine},()=>{
    const r=m.range(17,19),s=m.range(25,27);
    shores(ctx,map.right,96-81*s,304+81*r,s>0,r>0);
    group(ctx,{opacity:1-m.range(30,33)},()=>{
      point(ctx,A,"A",42,0);point(ctx,B,"B",42,0);
      badge(ctx,t<16?"Strecke":t<24?"Strahl":"Gerade",192,195);
    });
  });
  group(ctx,{opacity:1-m.range(7,9)+m.range(32,35)-m.range(40,42)},()=>{
    badge(ctx,span.length===10?"10 m":"…",604,302,143);
  });
  group(ctx,{opacity:1-m.range(7,9)+m.range(32,35)-m.range(93,96)},()=>{
    const [a,b]=[span.a,span.b];
    segment(ctx,a,b);
    point(ctx,a,"P",-39,0);
    point(ctx,b);
  });
  group(ctx,{opacity:m.range(46.7,48)-m.range(56,58)+m.range(75,77)-m.range(93,95)},()=>{
    segment(ctx,P,A,ice);
    rightMark(ctx,p,P,A,B,{ink:ice,size:25,weight:4});
    point(ctx,A,"F",34,36);
    label(ctx,"6 m",380,59,{size:32,color:ice,halo:ink,haloWidth:7});
    point(ctx,P);
  });
  group(ctx,{opacity:m.range(48,50)-m.range(53,55)},()=>badge(ctx,"Lot · 90°",603,170));
  const swing=m.range(64,68),end=interpolate(P,image,swing);
  group(ctx,{opacity:m.range(63.9,65)-m.range(93,95)},()=>{
    const b=span.b;
    segment(ctx,b,end,gold);
    point(ctx,end,swing===1?"P′":"",43,0);
    if(swing===1){
      for(const q of [P,image])segmentMarks(ctx,b,q,gold,2,12);
      point(ctx,b);
    }
    group(ctx,{opacity:m.range(75,77)},()=>{
      segment(ctx,A,image,ice);
      point(ctx,A);
      point(ctx,image);
      label(ctx,"6 m",536,59,{size:32,color:ice,halo:ink,haloWidth:7});
    });
  });
  group(ctx,{opacity:m.range(95,97)-m.range(109,113)},()=>{
    shores(ctx,map.left);
    for(const x of [map.left,map.right])parallelMark(ctx,[x,135],[x,165],gold,{size:12,count:2});
    for(const [i,y] of [96,200,304].entries()){
      group(ctx,{opacity:m.stagger(i,3,95.3,1.3)},()=>guided(ctx,p,y));
    }
    badge(ctx,"parallel",140,194);
  });
  group(ctx,{opacity:m.range(110,113)},()=>{
    badge(ctx,"6 m",605,96,129);
    segment(ctx,P,A);
    point(ctx,P,"P",-39,0);point(ctx,A,"F",34,-36);
    rightMark(ctx,p,P,A,B,{ink:cream,size:28,weight:4});
  });
}
sequence([{paint:route,paper:"night",lines:[
  [0,"Von P aus soll ein Steg über den Kanal führen. Die schräge Verbindung misst zehn Meter. Wir haben nur Holz für sechs."],
  [8,"Betrachte das gerade Ufer gegenüber. Zwischen zwei Pfählen A und B liegt eine Strecke. Sie hat zwei Endpunkte."],
  [16,"Beginne bei A und denke die Linie durch B immer weiter. So entsteht ein Strahl mit nur einem Anfangspunkt."],
  [24,"Verlängere sie auch über A hinaus. Eine Gerade hat in beiden Richtungen kein Ende. Die Pfeile zeigen das Weiterdenken."],
  [33,"Das echte Ufer endet irgendwann. Für unsere Suche nehmen wir eine Gerade als Modell. Welcher Punkt darauf liegt P am nächsten?"],
  [42,"Rücke das Ende des Stegs nach oben. Bei F steht die Verbindung senkrecht zum Ufer. Die Ecke markiert den rechten Winkel."],
  [51,"Die senkrechte Verbindung heißt Lot, F ist der Lotfußpunkt. Die Länge des Lots ist der Abstand von P zur Geraden."],
  [60,"Warum kann kein schräger Steg kürzer sein? Stell dir vor, das Ufer wäre ein Spiegel. Wir spiegeln P und den schrägen Steg."],
  [69,"Zum Bildpunkt P′ führt der Weg erst zum Ufer, dann weiter auf dem Spiegelbild. Beide Strecken sind gleich lang."],
  [77,"Direkt von P nach P′ ist es kürzer als über den Knick. Der gerade Weg besteht aus dem Lot und seinem Spiegelbild."],
  [85,"Für jeden anderen Treffpunkt macht der doppelte Weg einen Umweg. Halbiere beide Wege. Das Lot bleibt das kürzere Stück."],
  [94,"Unsere beiden Ufergeraden verlaufen parallel. Sie schneiden sich nie. Auch an anderen Stellen messen die Lote sechs Meter."],
  [104,"Abstand misst du immer senkrecht. Selbst wenn die Karte gedreht wird, zählt der rechte Winkel zur Ufergeraden."],
  [112,"Die sechs Meter reichen genau bis F. Darum muss das Ende des Stegs dorthin."]
]}],{cover:6});
