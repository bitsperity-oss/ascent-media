import { haloLabel } from "../../shared/math/view/halo.js";
import { sequence } from "../../shared/math/stage/sequence.js";
import { paperFold } from "../../shared/math/view/fold.js";
import { rightMark,wedge } from "../../shared/math/view/angles.js";
import { segmentMarks } from "../../shared/math/view/geometry.js";
import { crossing } from "../../shared/math/models/geometry.js";
import { layer } from "../../shared/math/view/surface.js";
import { group,dot,line,label,polygon } from "../../shared/math/view/draw.js";
import { wood } from "../../shared/math/material/wood.js";
import { frond } from "../../shared/math/material/botany.js";
import { mix } from "../../shared/math/core/numbers.js";

const A=[126,316],B=[634,316],M=[380,316],C=[380,58],U=[380,14],D=[380,377];
const mat=layer(760,400,ctx=>{
  wood(ctx,760,400,68);
  frond(ctx,777,-45,302,2.1,19);frond(ctx,-15,11,245,.49,201);
},1.6);
function axis(ctx,p){
  line(ctx,[U,D],p.ink,2,[7,6]);
  rightMark(ctx,p,B,M,C,{size:17});
  label(ctx,"M",400,349,{color:p.ink,size:26});
}
function name(ctx,p,vertex,text,x=0,y=0){
  dot(ctx,...vertex,6,p.ink);
  haloLabel(ctx,p,text,vertex[0]+x,vertex[1]+y,{size:29,weight:500});
}
function paper({ctx,p,m,index,data}){
  const first=!data;
  const t=first?m.range(7,15)-m.range(18,25):m.range(3,14)-m.range(27,34);
  ctx.drawImage(mat,0,0,760,400);
  const oak={...p,paper:"#f7d8a4"};
  const surface=(k,point,fill)=>{
    polygon(ctx,[point,C,M],fill,p.ink,2.4);
    for(let i=1;i<9;i++){
      const q=i/9;
      line(ctx,[[mix(point[0],380,q),mix(316,58,q)],[380,mix(316,58,q)+27]],"#1345383b",1.25);
    }
    segmentMarks(ctx,point,C,p.ink,2,14);
    if(!first||m.t>24){
      wedge(ctx,p,C,point,M,{r:73,ink:k?p.other:p.mark,arcs:1,fill:.18});
    }
  };
  surface(1,B,"#b8ded2");
  const project=paperFold(ctx,C,M,t,()=>surface(0,A,t>.5?"#ffe09bed":"#ffedbd"));
  line(ctx,[U,D],p.ink,2,[6,6]);
  name(ctx,oak,C,"C",27,0);
  if(t===0){
    name(ctx,oak,B,"B",24,21);name(ctx,oak,A,"A",-24,21);
  }else if(t===1)name(ctx,oak,B,"A auf B",1,35);
  else name(ctx,oak,project(A),"A",0,28);
  if(!first&&t===0)haloLabel(ctx,oak,"∠CAB = ∠ABC",540,363,{size:28,face:"Fraunces",weight:500});
}
function criteria({ctx,p,m,index}){
  const u=m.range(0,8),v=m.range(8,15);
  line(ctx,[A,B],p.ink,3);
  group(ctx,{opacity:v},()=>axis(ctx,p));
  name(ctx,p,A,"A",0,32);name(ctx,p,B,"B",0,32);
  line(ctx,[A,[mix(A[0],C[0],u),mix(A[1],C[1],u)]],p.ink,4);
  line(ctx,[B,[mix(B[0],C[0],u),mix(B[1],C[1],u)]],p.ink,4);
  if(u===1){
    name(ctx,p,C,"C",26,-3);segmentMarks(ctx,A,C,p.mark,2,14);segmentMarks(ctx,C,B,p.mark,2,14);
  }
  if(v===1){
    segmentMarks(ctx,A,M,p.other,1,13);segmentMarks(ctx,M,B,p.other,1,13);
    const y=219-112*m.range(18,26);
    const P=[380,y];
    group(ctx,{opacity:m.range(15,18)},()=>{
      line(ctx,[A,P,B],p.other,3,[6,4]);
      name(ctx,p,P,"P",30,10);
    });
  }
}
function detour({ctx,p,m,index}){
  const t=m.range(34,40),P=[mix(256,380,t),100],X=crossing(P,B,U,D);
  axis(ctx,p);line(ctx,[A,B],p.ink,2);
  name(ctx,p,A,"A",0,31);name(ctx,p,B,"B",0,31);name(ctx,p,P,t===1?"C":"P",-22,-25);
  line(ctx,[P,B],p.other,4);
  if(index>=1&&t<1){
    line(ctx,[A,X],p.other,4);
    segmentMarks(ctx,A,X,p.ink,2,14);segmentMarks(ctx,X,B,p.ink,2,14);
    name(ctx,p,X,"X",24,-18);
    line(ctx,[P,X,A],p.mark,4,[6,6]);
  }
  if(index>=2)line(ctx,[P,A],p.mark,5);
  if(t===1){
    segmentMarks(ctx,A,P,p.mark,2,12);segmentMarks(ctx,P,B,p.mark,2,12);
  }
}
sequence([
 {paint:paper,paper:"linen",lines:[
  [0,"Ein gefalteter Flügel aus Papier. Zwei seiner Seiten haben gleiche Länge. Die beiden Doppelstriche erinnern daran."],
  [7,"Wenn wir die linke Hälfte hochklappen, wandert A auf B. Die Spitze C bleibt stehen."],
  [17,"Liegt das nur am sorgfältigen Schneiden? Oder muss es bei jedem gleichschenkligen Dreieck so sein?"],
  [25,"Die Winkel an der Grundseite AB heißen Basiswinkel. Wir wollen zeigen, dass sie gleich groß sind."]
 ]},
 {paint:criteria,paper:"tide",lines:[
  [35,"Vorausgesetzt ist nur, dass die beiden Schenkel AC und BC gleich lang sind. Über die Winkel wissen wir noch nichts.","AC = BC"],
  [43,"Markiere die Mitte M der Basis und errichte die Senkrechte. Sie heißt Mittelsenkrechte. Eine Spiegelung an ihr vertauscht A und B."],
  [51,"Jeder Punkt P auf der Spiegelachse bleibt bei dieser Spiegelung fest. Darum sind PA und PB gleich lang."],
  [60,"Wir brauchen nun den Rückweg. Muss umgekehrt ein Punkt, der gleich weit von A und B entfernt ist, auf dieser Achse liegen?"]
 ]},
 {paint:detour,paper:"linen",lines:[
  [70,"Wähle P oberhalb der Basis auf der Seite von A. Der Weg von P nach B muss die Achse schneiden. Nenne den Schnittpunkt X."],
  [79,"X liegt auf der Achse. Darum ist XA genauso lang wie XB. Ersetze den letzten Wegabschnitt XB durch XA.","PX + XA = PX + XB = PB"],
  [88,"Von P über X nach A ist ein Umweg. Die direkte Strecke PA ist kürzer. Das ist die Dreiecksungleichung.","PA < PX + XA = PB"],
  [97,"Auf der Seite von B ist es umgekehrt. Ein Punkt außerhalb der Achse kann also nicht gleich weit von beiden Enden entfernt sein."],
  [105,"Weil AC und BC gleich lang sind, muss unsere Spitze C auf der Mittelsenkrechten liegen."]
 ]},
 {paint:paper,paper:"linen",lines:[
  [115,"Jetzt ist die Falte begründet. A wandert auf B, während C auf der Achse bleibt.",null,true],
  [124,"Der Schenkel AC landet auf BC. Der Strahl von A durch B landet auf dem Strahl von B durch A.",null,true],
  [134,"Die beiden Schenkel des linken Winkels liegen damit auf den Schenkeln des rechten. Spiegelungen erhalten die Winkelgröße.",null,true],
  [144,"Die Basiswinkel sind gleich. Das gilt bei jeder Länge der beiden gleichen Schenkel.","AC = BC   ⇒   ∠CAB = ∠ABC",true]
 ]},
 {paint:({ctx,p,m})=>{
   const y=70+129*m.range(1,9),P=[380,y];
   polygon(ctx,[A,P,B],p.soft,p.ink,3);
   segmentMarks(ctx,A,P,p.ink,2);segmentMarks(ctx,B,P,p.ink,2);
   for(const [a,b] of [[A,B],[B,A]])wedge(ctx,p,P,a,b,{ink:p.mark,r:67});
   line(ctx,[P,M],p.ink,2,[6,6]);
   label(ctx,"Gleiche Schenkel, gleiche Basiswinkel",380,360,{size:30,color:p.ink});
 },paper:"meadow",lines:[
  [155,"Auch wenn die Spitze tiefer liegt und der Winkel oben stumpf wird, trägt genau derselbe Beweis."],
  [166,"Mit der Zeichnung fanden wir die Vermutung. Aus der gleichen Entfernung folgte die Achse, aus der Spiegelung die Winkelgleichheit."]
 ]}
],{cover:28});
