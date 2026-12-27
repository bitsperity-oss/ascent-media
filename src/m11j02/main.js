import { sequence } from "../../shared/math/stage/sequence.js";
import { augmented,rowStep } from "../../shared/math/models/gauss.js";
import { rowBoard,rowText } from "../../shared/math/view/gauss.js";
import { line,group,label } from "../../shared/math/view/draw.js";
import { notation,parens,frac } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { spot3 } from "../../shared/math/view/space.js";

const start=augmented([[1,1,1,9],[1,-1,0,1],[0,1,1,5]]);
const swap=rowStep(start,{type:"swap",to:0,from:1});
const scale=rowStep(swap.rows,{type:"scale",to:0,factor:-2});
const add=rowStep(scale.rows,{type:"add",to:1,from:0,factor:"1/2"});
const remove=rowStep(add.rows,{type:"add",to:2,from:1,factor:"-1/2"});
const eqs=["x + y + z = 9","x − y = 1","y + z = 5"];
const cbox=[[0,6],[0,6],[0,6]];
function planes({ctx,p,m},turn=false){
  const u=turn?m.range(3,14):0;
  const c=spaceFrame({box:cbox,view:[17,25,427,349],yaw:2.86-.48*m.range(0,20),pitch:.33});
  const ink=[p.other,p.mark,"#695c96"];
  const rows=[[1-u,1+u,1,9-u],[1,-1,0,1],[0,1,1,5]];
  const opacity=turn?[1,1,.4]:[1,m.range(5,9),m.range(8,12)];
  glassPlanes(ctx,c,rows.map((row,i)=>({row,ink:ink[i],opacity:opacity[i],alpha:.24,stroke:2.4})));
  if(turn)line(ctx,[c.project([2,1,6]),c.project([5,4,0])],p.ink,3.8,[7,5]);
  group(ctx,{opacity:turn?1:m.range(10,13)},()=>spot3(ctx,p,c,[4,3,2],{name:"P",ink:p.ink,offset:[-15,-22]}));
  for(const [i,s] of eqs.entries())group(ctx,{opacity:opacity[i]},()=>{
    if(!i&&u>0&&u<1)label(ctx,"Die Ebene dreht sich",559,102,{size:25,color:ink[i]});
    else notation(ctx,p,!i&&u===1?"2y + z = 8":s,558,102+73*i,{size:35,width:316,ink:ink[i]});
  });
  group(ctx,{opacity:turn?1:m.range(10,13)},()=>label(ctx,"P (4 | 3 | 2)",558,335,{size:32,face:"Fraunces",color:p.ink}));
}
function translate({ctx,p,m}){
  const active=m.t<6?0:m.t<15?1:m.t<23?2:-1;
  rowBoard(ctx,p,start,{view:[42,110,676,255],focus:active>=0?[active]:[],col:m.t>=23?3:-1});
  notation(ctx,p,active>=0?["1x + 1y + 1z = 9","1x − 1y + 0z = 1","0x + 1y + 1z = 5"][active]:"Erweiterte Matrix",380,61,{size:40});
}
function transform(step,title,enter,length,end,exit){
  return ({ctx,p,m})=>{
    const a=m.range(enter,enter+length),b=end===undefined?0:m.range(end,exit);
    const reverse=end!==undefined&&m.t>end-3;
    rowBoard(ctx,p,null,{step,view:[41,87,678,279],progress:a-b});
    const text=reverse?rowText(step.inverse):m.t<enter-2?title:rowText(step.action);
    label(ctx,text,380,46,{color:p.ink,size:36,face:"Fraunces",max:685});
  };
}
function zero({ctx,p,m}){
  const bad=m.t>=4;
  const rows=[bad?[0,0,0,0]:[1,-1,0,1],...swap.rows.slice(1)];
  rowBoard(ctx,p,rows,{focus:[0],view:[42,12,676,233]});
  group(ctx,{opacity:m.range(6,9)},()=>notation(ctx,p,"(4 | 0 | 5)       4 + 0 + 5 = 9       0 + 5 = 5",380,293,{size:32,width:694}));
  group(ctx,{opacity:m.range(13,15)},()=>notation(ctx,p,"4 − 0 ≠ 1",380,354,{size:38,ink:p.mark}));
}
function work({ctx,p,m}){
  const half=frac(1,2);
  mathLines(ctx,p,m,[[0,"II      x + y + z = 9"],
    [5,[half," · I     ",half," · ",parens("−2x + 2y")," = ",half," · ",parens("−2")]],
    [12,"−x + y = −1"],[19,"(x − x) + (y + y) + z = 9 − 1"],
    [26,"II neu      2y + z = 8"]],{size:35});
}
function general({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"A = a         B = b"],
    [6,"A = a         B + kA = b + ka"],
    [13,"(B + kA) − kA = (b + ka) − ka"],
    [21,"A = a         B = b"]],{size:41});
}
function finale({ctx,p,m}){
  rowBoard(ctx,p,remove.rows,{view:[49,10,662,250],leading:[0,1,2],focus:[m.t<6?2:m.t<13?1:0]});
  const row=m.t<6?"z/2 = 1    ⇒    z = 2":m.t<13?"2y + 2 = 8    ⇒    y = 3":"−2x + 6 = −2    ⇒    x = 4";
  notation(ctx,p,row,380,315,{size:37});
  if(m.t>17)label(ctx,"P (4 | 3 | 2)",380,374,{color:p.mark,size:27});
}
sequence([
  {paint:f=>planes(f),paper:"linen",lines:[
    [0,"Eine Gleichung mit drei Unbekannten kann eine Ebene beschreiben. Jede passende Dreiergruppe ist ein Punkt auf ihr."],
    [6,"Wir verlangen drei Bedingungen zugleich. Der gemeinsame Punkt gehört zu jeder der drei Ebenen."],
    [13,"Probiere den Punkt P. Vier plus drei plus zwei ergibt neun, vier minus drei ergibt eins und drei plus zwei ergibt fünf.","P (4 | 3 | 2)"]
  ]},
  {paint:translate,paper:"meadow",lines:[
    [22,"Wir schreiben jede Gleichung als Zeile. Die Plätze von x, y und z bleiben fest. Wo nur x steht, ist sein Faktor eins."],
    [28,"Die zweite Zeile enthält minus y. An der y-Stelle steht also minus eins. Für das fehlende z halten wir den Platz mit null frei."],
    [37,"In der dritten Gleichung fehlt x. Die erste Zahl dieser Zeile ist null. Lies die Gleichung direkt aus der Zeile zurück."],
    [45,"Die senkrechte Linie trennt die Koeffizienten von den rechten Seiten. Die ganze Tabelle heißt erweiterte Matrix."]
  ]},
  {paint:transform(swap,"Reihenfolge",4,4,16,20),paper:"tide",lines:[
    [53,"Wir möchten die Rechnung einfacher machen. Jede Änderung soll genau dieselben gemeinsamen Lösungen behalten."],
    [59,"Tausche Zeile eins und zwei. Dabei wandern die Zahlen rechts vom Strich mit."],
    [66,"Wer beide Bedingungen erfüllt, erfüllt sie auch in anderer Reihenfolge. Derselbe Tausch führt wieder zurück."],
    [74,"So prüfen wir jede Regel. Kommt jede alte Lösung mit? Kann jede neue Lösung zurück?"]
  ]},
  {paint:transform(scale,"Ein gemeinsamer Faktor",4,3,20,24),paper:"linen",lines:[
    [81,"Nach dem ersten Tausch lautet die oberste Gleichung x minus y gleich eins. Multipliziere sie mit minus zwei."],
    [89,"Auf beiden Seiten muss derselbe Faktor wirken. So wird auch rechts aus der Eins eine negative Zwei.","−2x + 2y = −2"],
    [97,"Jede Lösung bleibt erhalten. Der Rückweg benutzt den Kehrwert des Faktors."],
    [104,"Multiplizieren mit minus einem Halb führt genau zum Ausgangspunkt zurück. Eine Zahl hat keinen Kehrwert. Welche?"]
  ]},
  {paint:zero,paper:"meadow",lines:[
    [112,"Versuchen wir es mit null. Aus der ganzen ersten Zeile wird null gleich null."],
    [120,"Jetzt passt plötzlich der Punkt vier, null, fünf. Er erfüllt beide anderen Zeilen und die leere Gleichung."],
    [127,"Vorher scheiterte er an vier minus null gleich eins. Die alte Bedingung ist verloren. Darum muss der Faktor ungleich null sein.","0 = 0   gilt für jeden Punkt"]
  ]},
  {paint:work,paper:"linen",lines:[
    [136,"Zurück zur gültigen Rechnung mit Faktor minus zwei. Wir wollen das x aus Zeile zwei entfernen."],
    [141,"Nimm dazu die Hälfte der ersten Zeile. Sie selbst bleibt in der Tabelle unverändert."],
    [148,"Die Kopie hat links minus x plus y und rechts minus eins. Das passt zum positiven x in Zeile zwei."],
    [155,"Addiere die Kopie auf beiden Seiten zur zweiten Zeile. Die x-Terme ergeben null. Die y-Terme addieren sich."],
    [162,"Die neue zweite Zeile ist kürzer. An der z-Stelle ist eine Eins geblieben, weil die Kopie dort eine Null hatte.","2y + z = 8"]
  ]},
  {paint:transform(add,"Ein Vielfaches addieren",4,3,18,21),paper:"tide",lines:[
    [169,"Die Regel steht jetzt über der Matrix. Der Pfeil zeigt auf diejenige Zeile, die ersetzt wird."],
    [176,"Die erste Zeile bleibt als Quelle erhalten. Genau sie brauchen wir für den Rückweg."],
    [183,"Ziehe die Hälfte der ersten Zeile wieder ab. Auch der Wert rechts vom Strich fällt an seinen alten Platz."]
  ]},
  {paint:general,paper:"linen",lines:[
    [192,"Nenne die beiden linken Seiten A und B, die rechten Seiten a und b."],
    [198,"Für jede gemeinsame Lösung dürfen wir auf beiden Seiten der zweiten Gleichung das k-Fache der ersten addieren."],
    [205,"Umgekehrt gilt die erste Gleichung noch. Wir können das gleiche Vielfache wieder abziehen."],
    [213,"Damit erfüllt auch jede neue Lösung die alten Bedingungen. k darf positiv, negativ oder null sein. Bei null ändert sich nichts."]
  ]},
  {paint:f=>planes(f,true),paper:"linen",lines:[
    [222,"Was ist im Raum passiert? Wir ersetzen x plus y plus z gleich neun durch die kürzere Gleichung."],
    [229,"Die blaue Ebene dreht sich um die Schnittgerade mit der roten. Jeder Punkt dieser Geraden erfüllt auch die neue Gleichung."],
    [237,"Die dritte Ebene wählt auf der Geraden unverändert denselben Punkt P aus."]
  ]},
  {paint:transform(remove,"Jetzt verschwindet y",2.5,2.4),paper:"meadow",lines:[
    [244,"Gehen wir noch einen Schritt. Ziehe von der dritten Zeile die Hälfte der neuen zweiten ab. Auch y fällt weg.","III ← III − ½ · II"]
  ]},
  {paint:finale,paper:"meadow",lines:[
    [252,"Unten steht nur noch ein halbes z gleich eins. Also z gleich zwei."],
    [258,"Setze zwei in der mittleren Zeile ein. Zwei y plus zwei gleich acht liefert y gleich drei."],
    [265,"Oben folgt x gleich vier. Alle Zeilenumformungen waren umkehrbar. Damit ist P die einzige Lösung."]
  ]}
],{cover:228});
