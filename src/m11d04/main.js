import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { millwheel } from "../../shared/math/material/wheel.js";
import { landscape } from "../../shared/math/material/valley.js";
import { arrow,line,dot,label,box,group } from "../../shared/math/view/draw.js";
import { orbitPoint } from "../../shared/math/view/wave.js";
import { notation,pow,frac,tint } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { decimal } from "../../shared/math/view/plot.js";
import { sectorSandwich } from "../../shared/math/view/squeeze.js";
import { circleSqueeze } from "../../shared/math/models/squeeze.js";
const wheel=millwheel(),valley=landscape(),r=142,center=[202,201],tau=2*Math.PI;
function shadow(end){
  return ({ctx,m})=>{
    const angle=m.at(track([0,0],[end?26:24,tau,linear]));
    valley(ctx,760,400,end?"autumn":"lake",32);
    wheel(ctx,...center,r,angle);
    const P=orbitPoint(center,r,angle),Q=[438,P[1]];
    box(ctx,426,35,24,332,"#fff1c8",7,"#754832");
    for(let i=-4;i<=4;i++){
      const y=201-i*r/4;
      line(ctx,[[427,y],[i%4?435:449,y]],"#5b432c",1.9);
    }
    line(ctx,[P,Q],"#ffe998",6);
    line(ctx,[P,Q],"#57261e",2.4,[4,7]);
    dot(ctx,...P,10,"#fbd572","#472512",3.3);
    dot(ctx,...Q,9,"#54291e","#ffed9f",2.7);
    box(ctx,493,67,242,262,"#112d2deb",16,"#ffdf95");
    for(const [j,name,value] of [[0,"Höhe · sin x",Math.sin(angle)],[1,end?"Rate · cos x":"Rate",end?Math.cos(angle):null]]){
      const y=112+122*j;
      label(ctx,name,614,y,{size:25,color:"#ffeab2"});
      label(ctx,value===null?"?":"≈ "+decimal(value,2),614,y+50,{size:37,color:"#fff9df",face:"Fraunces"});
    }
    if(end)arrow(ctx,[469,Q[1]],[469,Q[1]-61*Math.cos(angle)],"#fff1a4",5.5,15);
  };
}
const S=frac("sin h","h"),C=frac("cos h − 1","h");
function areas({ctx,p,m}){
  const u=sectorSandwich(ctx,p,.794,{inner:m.range(4,8),sector:m.range(15,18),outer:m.range(25,28)});
  label(ctx,"0 < h < π/2",554,39,{size:26,color:p.ink});
  for(const [i,[at,name,area,ink]] of [[4,"OAB","sin h",p.mark],[15,"Sektor","h",p.ink],[25,"OAT","tan h",p.other]].entries()){
    group(ctx,{opacity:m.range(at,at+3)},()=>notation(ctx,p,[name,"  ",frac(area,2)],552,108+92*i,{size:37,width:314,ink}));
  }
  group(ctx,{opacity:m.range(36,38)},()=>label(ctx,[u.inner,u.sector,u.outer].map(x=>decimal(x,3)).join("  <  "),548,367,{size:24,color:p.ink,max:340}));
}
function close({ctx,p,m}){
  const h=m.at(track([0,.81],[8,.38],[17,.09],[23,.02]));
  const q=sectorSandwich(ctx,p,h,{letters:1-m.range(1,6)});
  for(const [i,[text,value,c]] of [["h",h,p.ink],["cos h",q.lower,p.other],["sin h / h",q.sinc,p.mark],["oben",1,p.ink]].entries()){
    const y=82+79*i;
    label(ctx,text,382,y,{size:26,color:c,align:"left"});
    label(ctx,(i===1||i===2?"≈ ":"")+decimal(value,5),731,y,{size:27,color:c,align:"right"});
  }
}
function expand(sine){
  const name=sine?"sin":"cos",other=sine?"cos":"sin",sign=sine?"+":"−";
  const first=name+" x",second=other+" x";
  return ({ctx,p,m})=>mathLines(ctx,p,m,[
    [0,[name+"(x + h) = "+first+" · cos h "+sign+" "+second+" · sin h"]],
    [9,[frac([name+"(x + h) − "+first],"h"),"=",
       frac([first+" · (cos h − 1) "+sign+" "+second+" · sin h"],"h")]],
    [18,["= "+first+" ·",tint(C,p.other),sign,second+" ·",tint(S,p.mark)]],
    [28,["→ "+first+" · 0 "+sign+" "+second+" · 1 =",sine?"cos x":"−sin x"]]
  ],{size:37,w:712});
}
sequence([
  {paint:shadow(false),paper:"tide",lines:[
    [0,"Am Mühlrad aus Klasse 10 sitzt ein goldener Zapfen. Waagerechtes Licht wirft seinen Schatten auf eine senkrechte Leiste."],
    [8,"Wir messen die Höhe vom Mittelpunkt aus in Radien. Nach einer Vierteldrehung ist die Höhe eins. Der Schatten kehrt dort um."],
    [16,"Wie schnell wandert er pro Radiant? Wir suchen die Ableitung der Höhe sin x. Starte an der rechten Seite des Rads bei x = 0."],
    [25,"Dort ist die mittlere Änderung über einen kleinen Drehwinkel h gleich sin h geteilt durch h. Warum sollte das gegen eins gehen?"]
  ]},
  {paint:areas,paper:"linen",lines:[
    [34,"Vergrößere den rechten Teil des Einheitskreises. A liegt bei (1 | 0). B ist um h nach oben gedreht. Zuerst gilt 0 < h < π/2."],
    [42,"Das Dreieck OAB hat die Grundseite eins. Seine Höhe ist die zweite Koordinate sin h. Seine Fläche ist also der halbe Sinuswert."],
    [51,"Der Kreissektor enthält das Dreieck. Sein Anteil am Einheitskreis ist h geteilt durch 2π. Multipliziert mit der Kreisfläche π bleibt h/2."],
    [60,"Verlängere OB bis zur Tangente durch A. In T beträgt die Höhe sin h geteilt durch cos h, also tan h. Das äußere Dreieck umschließt den Sektor."],
    [70,"Die Flächen sind streng geordnet. Die Zahlen unten zeigen den gezeichneten Fall, die eingeschlossenen Flächen begründen alle zulässigen Winkel."]
  ]},
  {paper:"meadow",paint({ctx,p,m}){mathLines(ctx,p,m,[
    [0,[frac("sin h",2),"<",frac("h",2),"<",frac("tan h",2)]],
    [8,["sin h < h <",frac("sin h","cos h")]],
    [17,["sin h < h", "   ","h · cos h < sin h"]],
    [26,["cos h <",S,"< 1"]]
  ]);},lines:[
    [79,"Ordne die drei Flächen. Links steht das innere Dreieck, in der Mitte der Sektor und rechts das äußere Dreieck."],
    [87,"Verdopple alle drei Flächen und ersetze den Tangens durch den Quotienten aus Sinus und Kosinus."],
    [96,"Der Kosinus ist in diesem Winkelbereich positiv. Multiplizieren damit lässt das rechte Ungleichheitszeichen unverändert."],
    [105,"Teile die beiden Ungleichungen durch h. Auch h ist positiv. Jetzt sitzt der gesuchte Quotient zwischen Kosinus und eins."]
  ]},
  {paper:"tide",paint:close,lines:[
    [114,"Beim Verkleinern des Winkels zieht die untere Grenze nach oben. Für einen Beweis brauchen wir noch, dass cos h wirklich gegen eins geht."],
    [123,"Die linke Dreiecksfläche hat bereits sin h < h geliefert. Mit der Spiegelung des Sinus folgt auch für negative kleine Winkel |sin h| ≤ |h|."],
    [132,"Verwende diese Schranke jetzt beim halben Winkel. So können wir die Annäherung des Kosinus ohne jede Ableitung sichern."]
  ]},
  {paper:"night",paint({ctx,p,m}){mathLines(ctx,p,m,[
    [0,["1 − cos h = 2",pow("sin",2),"(h/2)"]],
    [9,["0 ≤ 1 − cos h ≤ 2 ·",pow("(|h|/2)",2),"=",frac(pow("h",2),2)]],
    [18,["cos h → 1", "   ⇒   ",S,"→ 1"]],
    [28,["0 ≤",frac("1 − cos h","|h|"),"≤",frac("|h|",2),"   ⇒   ",C,"→ 0"]]
  ]);},lines:[
    [141,"Das Additionstheorem für cos(u + u) liefert cos²u − sin²u. Mit cos²u = 1 − sin²u und u = h/2 entsteht die erste Zeile."],
    [150,"Die Abschätzung des Sinus liefert die obere Schranke h²/2. Sie geht gegen null. Damit geht der Kosinus gegen eins."],
    [159,"Zwischen zwei Grenzen, die gegen eins gehen, muss auch sin h durch h gegen eins gehen. Bei negativem h wechseln oben und unten die Vorzeichen. Der Quotient bleibt gleich."],
    [169,"Teilen durch |h| liefert zugleich die zweite Grenze. Der Betrag von (cos h − 1)/h ist höchstens |h|/2. Er geht von beiden Seiten gegen null."]
  ]},
  {paper:"linen",paint:expand(true),lines:[
    [181,"Jetzt an einer beliebigen festen Stelle x. Zerlege die Drehung um x + h mit dem Additionstheorem aus Klasse 10."],
    [190,"Ziehe die alte Höhe sin x ab, klammere sin x aus den passenden Teilen aus und teile alles durch den Schritt h ungleich null."],
    [199,"Hier sind unsere beiden vertrauten Quotienten. Die Faktoren mit x verändern sich während der Annäherung nicht."],
    [209,"Der erste Quotient geht gegen null, der zweite gegen eins. Übrig bleibt cos x. Die Ableitung des Sinus ist der Kosinus."]
  ]},
  {paper:"clay",paint:expand(false),lines:[
    [219,"Wechsle die Projektion. Die waagerechte Koordinate ist cos x. In ihrem Additionstheorem steht ein Minus zwischen den Produkten."],
    [228,"Ziehe die alte waagerechte Koordinate ab und teile durch h. Jetzt begleitet cos x die Differenz cos h − 1."],
    [237,"Der erste Quotient verschwindet wieder. Beim zweiten steht diesmal −sin x als fester Faktor."],
    [247,"Die Ableitung des Kosinus ist −sin x. Das Minus beschreibt die Richtung. Am obersten Punkt bewegt sich der Zapfen nach links."]
  ]},
  {paper:"dusk",paint:shadow(true),lines:[
    [257,"Zurück am Rad. Pro Radiant ist die Höhenänderung rechts maximal. Oben bleibt der Schatten kurz stehen und sinkt dann."],
    [266,"Wenn das Rad eine Drehgeschwindigkeit von einem Radiant pro Sekunde hat, ist der Zahlenwert der Rate zugleich die Geschwindigkeit in Radien pro Sekunde."],
    [276,"Warum Bogenmaß? Nur dann war die Sektorfläche h/2. Ein Grad entspricht π/180 Radiant. Pro Grad wäre die Änderung um diesen Faktor skaliert."],
    [286,"Die beiden Pinsel vom Anfang haben präzise Namen. Die Höhe ist sin x. Ihre momentane Änderung pro Radiant ist cos x."]
  ]}
],{cover:260});
