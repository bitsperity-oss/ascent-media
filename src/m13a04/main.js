import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { expGap } from "../../shared/math/models/exp-gap.js";
import { plane } from "../../shared/math/models/plane.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { chart } from "../../shared/math/view/chart.js";
import { gapGlass } from "../../shared/math/view/gap-glass.js";
import { box,line,label,group,dot } from "../../shared/math/view/draw.js";
import { layer } from "../../shared/math/view/surface.js";
import { palette } from "../../shared/math/material/editions.js";
import { frond } from "../../shared/math/material/botany.js";
import { wood } from "../../shared/math/material/wood.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { pow,parens,notation,frac } from "../../shared/math/view/notation.js";

const F=Math.exp,L=x=>1+x,R=x=>expGap(x).error,paper=palette("linen");
const table=layer(760,400,ctx=>{
  wood(ctx,760,400,211);
  for(const [a,b,h,s] of [[807,36,272,2.77],[780,-46,319,2.3],[726,450,243,-1.7],[29,464,335,-1.16]])
    frond(ctx,a,b,h,s,139+a);
},1.6);
const glass=(ctx,x,unit,u=568)=>gapGlass(ctx,F,L,x,unit,{x:u,r:143});
function board(ctx,x,unit){
  ctx.drawImage(table,0,0,760,400);
  const g=plane([-1,1],[0,3],[63,62,273,236]);
  box(ctx,24,28,351,351,"#3d231880",12);
  box(ctx,19,17,351,351,paper.paper,12);
  chart(ctx,paper,g,{dx:.5,dy:1,size:19});
  curve(ctx,g,F,"#175e65",{width:4.7});
  curve(ctx,g,L,"#a03d20",{width:3.3,dash:[10,6]});
  const mid=(F(x)+L(x))/2,[u,v]=g.point(x,mid);
  line(ctx,[[u,g.y(0)],[u,v]],paper.ink,1.9,[6,3]);
  dot(ctx,u,v,11,"#efb64697",paper.ink,2.3);
  label(ctx,(x===Number(x.toFixed(3))?"x = ":"x ≈ ")+decimal(x,3),195,343,{color:paper.ink,size:25});
  label(ctx,"Kurve",149,43,{color:"#175e65",size:21});
  label(ctx,"Tangente",273,43,{color:"#a03d20",size:21});
  glass(ctx,x,unit);
  box(ctx,413,346,312,43,"#143730ef",15);
  label(ctx,"Abstand "+(x===0?"= 0":R(x)<.000005?"< 0,00001":"≈ "+decimal(R(x),5)),569,368,{color:"#fff1c8",size:26,max:291});
}
const enter=track([0,72],[8,72],[22,720],[31,7200],[35,7200]);
const slide=track([0,0],[4,0],[15,.1,linear],[21,.1],[32,-.1,linear],[44,-.1]);
const expo=x=>pow("e",x);
const g=plane([-1,1],[0,3],[94,55,570,261]);
function remove({ctx,p,m}){
  const k=m.range(7,22);
  const top=x=>R(x)+(1-k)*L(x),lineAt=x=>(1-k)*L(x);
  chart(ctx,p,g,{dx:.5,dy:.5,size:21,yTitle:k===1?"Fehler R(x)":"Höhe",xTitle:"x"});
  curve(ctx,g,top,p.other,{width:5});
  curve(ctx,g,lineAt,p.mark,{width:4,dash:[9,7]});
  for(const x of [-.9,-.6,0,.6,.9]){
    const a=g.point(x,lineAt(x)),b=g.point(x,top(x));
    line(ctx,[a,b],p.ink,3.8);
    dot(ctx,...a,5,p.glow,p.ink,2);dot(ctx,...b,5,p.glow,p.ink,2);
  }
  notation(ctx,p,k===1?["R(x) =",expo("x"),"− (1 + x)"]:
    ["Beide Höhen","−",decimal(k,2),"· (1 + x)"],360,371,{size:31,width:555});
}
const dials=track([0,.1],[3,.1],[13,.5],[19,.5],[27,.9],[30,.9]);
function sides({ctx,m},finish=false){
  const h=finish ? .1:m.at(dials),unit=finish?18500:185;
  ctx.drawImage(table,0,0,760,400);
  for(const [cx,x] of [[190,-h],[570,h]]){
    glass(ctx,x,unit,cx);
    box(ctx,cx-161,344,322,48,"#0e302df1",14);
    const txt=(x===Number(x.toFixed(2))?"x = ":"x ≈ ")+decimal(x,2)+"     R ≈ "+decimal(R(x),5);
    label(ctx,txt,cx,368,{color:"#fff7d7",size:24,max:300});
  }
}
sequence([
  {paint:({ctx,m})=>board(ctx,0,m.at(enter)),paper:"linen",lines:[
    [0,"Eine durchgezogene Kurve und eine gestrichelte Gerade berühren sich. Die Lupe steht bei x = 0. Beide Höhen sind dort eins."],
    [8,"Wir vergrößern die Umgebung, in beiden Richtungen gleich stark. Am kleinen Maßstab im Glas kannst du ablesen, wie schmal der Ausschnitt wird."],
    [16,"Jetzt lassen sich die beiden Spuren fast nicht mehr trennen. Wie genau kann die Gerade die Kurve ersetzen?"],
    [26,"Eine Tangente hat am Berührpunkt dieselbe Steigung. Das allein sagt uns noch nicht, wie weit vom Punkt entfernt wir ihr vertrauen dürfen."]
  ]},
  {paint:({ctx,p,m})=>mathLines(ctx,p,m,[
    [0,["f(x) =",expo("x")],"Funktion"],
    [8,["f(0) = 1","  ","f′(0) = 1"]],
    [16,["L(x) = f(0) + f′(0) · (x − 0)"]],
    [24,["L(x) = 1 + x"],"Tangente"]
  ]),paper:"meadow",lines:[
    [35,"Die Kurve ist die natürliche Exponentialfunktion. Beim Ableiten erhalten wir dieselbe Funktion zurück."],
    [43,"An der Stelle null sind Funktionswert und Ableitung beide eins. Diese zwei Angaben bestimmen eine Gerade vollständig."],
    [51,"Wir starten auf Höhe eins und zählen die horizontale Änderung mal der Anfangssteigung dazu."],
    [59,"So wird aus dem Rechnen mit einer Exponentialfunktion eine Addition. Für x = 0,1 liefert die Gerade 1,1. Wie viel fehlt?"]
  ]},
  {paint:({ctx,m})=>board(ctx,m.at(slide),18500),paper:"linen",lines:[
    [69,"Die Lupe behält jetzt ihren Maßstab. Sie folgt dem goldenen Punkt. Wir messen entlang einer Senkrechten bei demselben x."],
    [77,"Rechts löst sich die Kurve nach oben von der Tangente. Der Strich in der Mitte verbindet die beiden Höhen."],
    [84,"Bei einem Schritt von 0,1 nach rechts beträgt der Abstand rund 0,00517. Die Gerade liefert einen zu kleinen Wert."],
    [91,"Wir fahren zurück zum Berührpunkt und gleich weit nach links. Nach links nimmt die Höhe der Geraden um genau die jeweilige Schrittweite ab."],
    [102,"Auch hier liegt die Kurve über der Geraden. Der Abstand beträgt rund 0,00484. Die Abweichung ist kleiner als beim gleich großen Schritt nach rechts."]
  ]},
  {paint:remove,paper:"tide",lines:[
    [113,"Wie prüfen wir diese Beobachtung? An jeder Stelle markieren wir den vertikalen Unterschied. Die Verbindungsstücke haben verschiedene Längen."],
    [120,"Jetzt ziehen wir an jeder Stelle einen Teil der Geradenhöhe ab. Für beide Graphen genau gleich viel. Jedes Verbindungsstück behält seine Länge."],
    [128,"Das ist keine Drehung. Jede Senkrechte bleibt an ihrem Ort. Nur die beiden Höhen auf dieser Senkrechten verschieben sich."],
    [136,"Zum Schluss liegt die Gerade auf null. Die Kurve zeigt jetzt den vorzeichenbehafteten Fehler R, also Funktionswert minus Näherung."],
    [146,"Bei null war der Fehler null. Wenn R nie negativ wird, ist R zugleich der absolute Fehler. Dazu brauchen wir eine Begründung für alle x."]
  ]},
  {paint:({ctx,p,m})=>mathLines(ctx,p,m,[
    [0,["R(x) =",expo("x"),"− 1 − x"]],
    [8,["R′(x) =",expo("x"),"− 1"]],
    [16,["x < 0","⇒","R′(x) < 0"],"Fallend"],
    [25,["x > 0","⇒","R′(x) > 0"],"Steigend"],
    [35,["R(x) ≥ R(0) = 0"],"Minimum"]
  ],{size:39}),paper:"linen",lines:[
    [155,"Wie weit sinkt die Fehlerkurve? Wir suchen ihr kleinstes Ergebnis auf der ganzen Zahlengeraden."],
    [163,"Die Ableitung ist e hoch x minus eins. Sie wird genau bei null selbst null."],
    [171,"Links von null ist die Exponentialfunktion kleiner als eins. Der Fehler sinkt, wenn wir von links zum Berührpunkt laufen."],
    [180,"Rechts von null ist die Exponentialfunktion größer als eins. Der Fehler steigt dort streng."],
    [190,"Das globale Minimum ist also null. Die Gerade liegt auf beiden Seiten unter der Kurve. Nur bei null sind die Werte gleich.","eˣ ≥ 1 + x"]
  ]},
  {paint:f=>sides(f),paper:"tide",lines:[
    [199,"Jetzt fahren zwei Lupen gleichzeitig vom Berührpunkt weg. Beide haben dieselbe, hier wieder gröbere Skala."],
    [207,"Links messen wir bei −h, rechts bei +h. Achte auf die senkrechten Strecken, während die beiden Eingaben gleich weit von null entfernt bleiben."],
    [213,"Bei einem halben Schritt links ist der Fehler etwa 0,107. Rechts erreicht er schon fast 0,149."],
    [221,"Beide Fehler wachsen. Der rechte wächst schneller. Liegt das am gewählten Ausschnitt oder gilt es für jede Schrittweite h größer null?"]
  ]},
  {paint:({ctx,p,m})=>mathLines(ctx,p,m,[
    [0,["D(h) = R(h) − R(−h)"]],
    [7,["D(h) =",expo("h"),"−",expo("−h"),"− 2h"]],
    [14,["D′(h) =",expo("h"),"+",expo("−h"),"− 2"]],
    [21,["D′(h) =",pow(parens([expo(frac("h",2)),"−",expo(frac("−h",2))]),2),"> 0"],"h > 0"],
    [32,["D(h) > D(0) = 0"],"h > 0"]
  ],{size:36}),paper:"clay",lines:[
    [229,"Vergleichen wir direkt. Der Fehler rechts minus der Fehler links heißt D von h."],
    [236,"Beide Einsen verschwinden. Der lineare Beitrag von links hat das entgegengesetzte Vorzeichen. Insgesamt bleiben minus zwei h."],
    [243,"Beim Ableiten des negativen Exponenten entstehen zwei Minuszeichen. Darum werden die Exponentialterme addiert."],
    [250,"Die Ableitung ist ein Quadrat. Multipliziere es aus. Der gemischte Term ist minus zwei, weil die Exponentialfaktoren zusammen eins ergeben."],
    [257,"Für positives h sind die beiden Exponentialwerte in der Differenz verschieden. Das Quadrat ist positiv."],
    [262,"Also wächst D von null aus streng an. Für jeden positiven Abstand zur Berührstelle ist der Fehler rechts größer."]
  ]},
  {paint:f=>sides(f,true),paper:"tide",lines:[
    [271,"Noch einmal mit der feinen Skala. Unsere Obergrenze für den absoluten Fehler beträgt 0,005. Wir vergleichen die beiden Strecken damit."],
    [280,"Ein Zehntel nach links bleibt innerhalb der Toleranz. Ein Zehntel nach rechts überschreitet sie. Die Reichweite einer Näherung hängt auch von der Richtung ab."]
  ]}
],{cover:85});
