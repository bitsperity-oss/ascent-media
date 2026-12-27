import { sequence } from "../../shared/math/stage/sequence.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { track } from "../../shared/math/core/motion.js";
import { rightSpace } from "../../shared/math/view/right-space.js";
import { planeGrid } from "../../shared/math/view/space.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { pow,root,notation } from "../../shared/math/view/notation.js";
import { label,line,group,dot } from "../../shared/math/view/draw.js";
import { nightGrass,glow } from "../../shared/math/material/fireflies.js";

const O=[0,0,0],P=[3,0,0],Q=[3,4,0],B=[3,4,12],yaw=Math.atan2(4,3);
const box=[[0,3],[0,4],[0,12]],side=[36,69,348,260];
const sky=nightGrass(411);
const square=x=>pow(x,2),sum=[square("x"),"+",square("y")];
const total=[...sum,"+",square("z")];
function journey({ctx,p,m}){
  sky(ctx);
  const c=spaceFrame({view:[101,43,525,313],box,pitch:.42,yaw:1.55});
  planeGrid(ctx,p,c,2,{fill:"#94dad138",ink:"#ffffff8a",edge:p.other});
  const t=m.range(0,17),v=B.map(x=>t*x),q=Q.map(x=>t*x);
  line(ctx,[c.project(Q),c.project(B)],p.ink,1.9,[6,7]);
  line(ctx,[c.project(O),c.project(q)],p.other,5.6);
  line(ctx,[c.project(O),c.project(v)],p.mark,5.6);
  line(ctx,[c.project(v),c.project(q)],p.ink,2.1,[7,6]);
  glow(ctx,...c.project(v),31,p.mark);
  dot(ctx,...c.project(q),5,p.other,p.ink,2);
  label(ctx,"Flug",486,132,{size:31,color:p.mark});
  label(ctx,"Schatten",205,332,{size:28,color:p.other});
}
function above({ctx,p,m}){
  const c=spaceFrame({view:side,box,pitch:Math.PI/2,yaw:0});
  planeGrid(ctx,p,c,2,{ink:p.grid,fill:p.grid});
  rightSpace(ctx,p,c,O,P,Q,{names:["3","4","d"],ink:p.other,mark:.34});
  mathLines(ctx,p,m,[
    [0,[square("d"),"=",square(3),"+",square(4)]],
    [11,["= 9 + 16 = 25"]],
    [21,["d =",root(25),"= 5"]]
  ],{x:554,w:340,y:41,h:320,size:37});
}
function turn({ctx,p,m}){
  const angle=m.at(track([0,0],[11,yaw]));
  const pitch=m.at(track([0,Math.PI/2],[12,Math.PI/2],[28,0]));
  const c=spaceFrame({box,pitch,yaw:angle,view:[75,56,610,284]});
  planeGrid(ctx,p,c,2,{fill:p.grid,ink:p.grid});
  rightSpace(ctx,p,c,O,P,Q,{ink:p.other,opacity:1-m.range(15,27)});
  rightSpace(ctx,p,c,O,Q,B,{fill:p.glow+"8c",opacity:m.range(12,18),mark:.68});
  line(ctx,[c.project(O),c.project(Q)],p.other,5);
  label(ctx,"d = 5",380,369,{size:29,color:p.other});
}
function upright({ctx,p,m}){
  const c=spaceFrame({box,pitch:0,yaw,view:[45,52,314,285]});
  rightSpace(ctx,p,c,O,Q,B,{names:["5","12","L"],mark:.72,offset:24});
  mathLines(ctx,p,m,[
    [0,[square("L"),"=",square(5),"+",square(12)]],
    [9,["= 25 + 144"]],
    [17,[square("L"),"= 169"]],
    [25,["L = 13"]]
  ],{x:551,w:354,y:36,h:323,size:37});
}
function general({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[square("d"),"=",...sum],"in der Ebene"],
    [10,[square("L"),"=",square("d"),"+",square("z")],"senkrecht dazu"],
    [21,[square("L"),"=",...total],"einsetzen"],
    [30,["L =",root(total)],"L ≥ 0"]
  ],{size:40});
}
function check({ctx,p,m}){
  const pitch=m.at(track([0,.31],[15,.69],[36,.2]));
  const c=spaceFrame({view:[40,45,331,267],box,pitch,yaw:1.84});
  rightSpace(ctx,p,c,O,P,Q,{ink:p.other});
  rightSpace(ctx,p,c,O,Q,B,{mark:.5});
  line(ctx,[c.project(O),c.project(Q)],p.other,5);
  label(ctx,"(3 | 4 | 12)",195,352,{size:26,color:p.ink});
  group(ctx,{opacity:m.range(5,8)},()=>{
    const r=spaceFrame({view:[402,45,331,267],box:[[-3,0],[0,4],[0,12]],pitch,yaw:1.84});
    const mirror=([x,y,z])=>[-x,y,z];
    rightSpace(ctx,p,r,O,mirror(P),mirror(Q),{ink:p.other});
    rightSpace(ctx,p,r,O,mirror(Q),mirror(B),{mark:.5});
    line(ctx,[r.project(O),r.project(mirror(Q))],p.other,5);
    label(ctx,"(−3 | 4 | 12)",557,352,{size:26,color:p.ink});
  });
  group(ctx,{opacity:m.range(17,21)},()=>notation(ctx,p,"13",380,191,{size:43,ink:p.mark}));
}
sequence([
  {paint:journey,paper:"night",lines:[
    [0,"Ein Licht steigt geradlinig auf. Es bewegt sich in x-Richtung drei, in y-Richtung vier und nach oben zwölf Längeneinheiten."],
    [10,"Unter ihm wandert der senkrechte Schatten über den Boden. Der Schatten legt eine kürzere Strecke zurück als das Licht."],
    [19,"Drei, vier und zwölf zu addieren gäbe die Länge eines Umwegs entlang der Achsen. Wir suchen die direkte Verbindung."]
  ]},
  {paint:above,paper:"tide",lines:[
    [29,"Schau senkrecht auf den Boden. Die beiden waagerechten Richtungen stehen im rechten Winkel zueinander. Der Schatten ist die Hypotenuse."],
    [40,"Sein Längenquadrat ist drei zum Quadrat plus vier zum Quadrat. Neun und sechzehn ergeben fünfundzwanzig."],
    [50,"Die Länge ist die nichtnegative Wurzel daraus, also fünf. Jetzt kennen wir die erste Seite eines neuen Dreiecks."],
    [60,"Die Höhe ist in dieser Ansicht ganz verschwunden. Um sie mit der fünf zu verbinden, müssen wir die Blickrichtung ändern."]
  ]},
  {paint:turn,paper:"meadow",lines:[
    [70,"Drehe zuerst die Ansicht, bis der Schatten im Bild waagerecht liegt. Seine wirkliche Länge bleibt fünf."],
    [81,"Senke nun den Blick. Über dem Schatten öffnet sich die senkrechte Ebene des Flugs. Die Zeichnung passt ihren Maßstab an."],
    [91,"Die Höhe steht senkrecht auf dem ganzen Boden. Deshalb steht sie auch senkrecht auf dem Schatten, der im Boden liegt."]
  ]},
  {paint:upright,paper:"linen",lines:[
    [102,"Von der Seite ist das zweite rechtwinklige Dreieck unverzerrt zu sehen. Seine Katheten haben die Längen fünf und zwölf."],
    [111,"Das Quadrat der Fluglänge ist die Summe der beiden Kathetenquadrate. Wieder gilt der Satz des Pythagoras."],
    [119,"Fünfundzwanzig und hundertvierundvierzig ergeben zusammen hundertneunundsechzig."],
    [127,"Die positive Wurzel ist dreizehn. Der Weg über drei Achsen hätte neunzehn Einheiten erfordert."]
  ]},
  {paint:general,paper:"night",lines:[
    [137,"Nenne die Änderungen jetzt x, y und z. Wir nehmen drei senkrechte Richtungen in derselben Einheit. Das erste Dreieck liefert d² = x² + y²."],
    [147,"Das zweite Dreieck liefert L² = d² + z². Die Länge des Schattens spielt also zweimal eine Rolle."],
    [158,"Setze d² direkt ein. Wir müssen die Wurzel der ersten Summe gar nicht ausrechnen."],
    [167,"Die nichtnegative Wurzel der drei Quadrate ist der Betrag des Vektors. Bei einer reinen Höhenänderung bleibt |z|. Beim Nullvektor ist die Länge null."]
  ]},
  {paint:check,paper:"clay",lines:[
    [180,"Die Abbildung auf einer flachen Seite kann Längen verkürzen. In der Formel stehen deshalb die tatsächlichen Änderungen entlang der Raumachsen."],
    [190,"Spiegle den Flug nun an der yz-Ebene. Nur die erste Komponente wechselt von drei zu minus drei."],
    [200,"Beide Strecken sind dreizehn lang. Das Minus trägt die Richtung, das Quadrat der Änderung bleibt gleich."],
    [209,"Für die Entfernung zweier Orte bilde zuerst Ziel minus Start. Erst von dieser Verschiebung nimm den Betrag."]
  ]}
],{cover:20});
