import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { spaceLine,relative3 } from "../../shared/math/models/space-line.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { pair3 } from "../../shared/math/view/line-pair.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { group,label,line } from "../../shared/math/view/draw.js";

const g=spaceLine([0,0,1],[1,1,0]);
const shifted=y=>spaceLine([2,y,1],[-2,-2,0]);
const across=z=>spaceLine([-3,3,z],[2,-1,0]);
const h=[shifted(2),shifted(0),across(1),across(3)];
const cases=["identisch","echt parallel","schneidend","windschief"];
const extent=[[-4,4],[-4,4],[0,4]];
const camera=(pitch,yaw=.12,view=[19,26,438,344])=>spaceFrame({box:extent,pitch,yaw,view});
function panel(ctx,p,c,i,{witness=false,...opts}={}){
  const pair=h[i],answer=relative3(g,pair);
  const sol=answer.result.witness??answer.result;
  pair3(ctx,p,c,g,pair,{...opts,...(witness?{pins:[sol.a,sol.b],gap:1}:{})});
}
function heading(ctx,p,left,right,progress=1){
  for(const [i,t] of [left,right].entries()){
    const color=i?p.other:p.mark,y=90+104*i;
    line(ctx,[[470,y],[525,y]],color,5,i?[11,6]:[]);
    label(ctx,t,635,y,{size:27,max:209,color,face:"Fraunces"});
  }
  group(ctx,{opacity:progress},()=>label(ctx,"v = −2u",583,298,{size:40,color:p.ink,face:"Fraunces"}));
}
function intro({ctx,p,m}){
  const a=m.at(track([0,Math.PI/2],[8,Math.PI/2],[19,.28]));
  panel(ctx,p,camera(a,.16,[30,30,700,342]),3,{progress:[m.range(0,4),m.range(3,8)],witness:m.t>8,shadows:.65});
}
function parallel({ctx,p,m}){
  const y=m.t<15?0:2*m.range(15,24);
  const c=camera(.66,.38+m.range(22,39)*.48);
  // Only screen geometry varies during the translation.
  const second=shifted(Math.round(y*100)/100);
  pair3(ctx,p,c,g,second,{progress:[1,m.range(1,6)],pins:[0,0],directions:[[0,1],[0,1]],widths:[8.7,5]});
  heading(ctx,p,"u = (1 | 1 | 0)","v = (−2 | −2 | 0)",m.range(5,10));
  if(m.t>24)label(ctx,"ein gemeinsamer Punkt",584,350,{size:24,color:p.ink});
}
function same({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"g(t) = (t | t | 1)"],[7,"h(s) = (2 − 2s | 2 − 2s | 1)"],[15,"t = 2 − 2s"],[23,"s = (2 − t) / 2"]],{y:15,h:310,size:38});
  if(m.t>23)label(ctx,"jede Zahl t erreichbar",380,357,{size:28,color:p.other});
}
function direction({ctx,p,m}){
  const c=camera(.62,.27);
  panel(ctx,p,c,2,{progress:[1,m.range(0,6)],directions:[[0,1],[0,1]]});
  for(const [i,row] of [[1,1,0],[2,-1,0]].entries())
    arrayMath(ctx,p,[i?"v =":"u =",col(row,{ink:i?p.other:p.mark})],582,95+i*146,{size:38});
  group(ctx,{opacity:m.range(9,12)},()=>label(ctx,"2 ≠ −1",583,353,{size:37,color:p.ink}));
}
function pairEq({ctx,p,m}){
  arrayMath(ctx,p,[col(["t","t","1"],{ink:p.mark}),"=",col(["−3 + 2s","3 − s","1"],{ink:p.other})],380,78,{size:38,width:660});
  mathLines(ctx,p,m,[[4,"−3 + 2s = 3 − s"],[14,"3s = 6   ⇒   s = 2"],[24,"t = 3 − 2 = 1"],[32,"1 = 1"]],{size:34,y:157,h:235});
}
function meet({ctx,p,m}){
  const t=m.range(0,9,linear),r=m.range(6,15,linear);
  panel(ctx,p,camera(.69,.31+m.range(16,25)*.5),2,{pins:[t,2*r]});
  for(const [i,x] of ["t = 1","s = 2","(1 | 1 | 1)"].entries()){
    const k=m.range(i?12+i:6,i?14+i:9);
    group(ctx,{opacity:k},()=>label(ctx,x,574,104+92*i,{size:36,color:[p.mark,p.other,p.ink][i],face:"Fraunces"}));
  }
}
function skew({ctx,p,m}){
  const c=camera(m.at(track([0,.66],[8,Math.PI/2],[15,Math.PI/2],[28,.15],[35,.56])),.05);
  panel(ctx,p,c,3,{witness:true,shadows:.6});
  for(const [i,s] of ["t = 1","s = 2","z₁ = 1","z₂ = 3"].entries()){
    group(ctx,{opacity:m.range(2+5*i,5+5*i)},()=>label(ctx,s,579,65+i*76,{size:37,color:i%2?p.other:p.mark,face:"Fraunces"}));
  }
}
function summary({ctx,p,m}){
  for(const [i,title] of cases.entries()){
    const x=i%2*369+13,y=Math.floor(i/2)*195+8;
    group(ctx,{opacity:.23+.77*m.range(3*i,3*i+2)},()=>{
      panel(ctx,p,camera(.66,.03+.26*m.range(8,19),[x+20,y+4,321,131]),i,{witness:i>=2,widths:[6.5,3.8]});
      label(ctx,title,x+178,y+162,{size:27,color:p.ink,face:"Fraunces"});
    });
  }
}
sequence([
  {paper:"night",paint:intro,lines:[
    [0,"Stell dir zwei gespannte, unbegrenzt verlängerte Fäden vor. Die durchgezogene Gerade nennen wir g, die gestrichelte h."],
    [8,"Von oben laufen sie auf denselben Punkt zu. Was würde ein Schnitt im Raum verlangen?"],
    [16,"Die Höhen müssten ebenfalls übereinstimmen. Wir suchen eine Entscheidung, die von der Blickrichtung unabhängig ist."]
  ]},
  {paper:"linen",paint:parallel,lines:[
    [23,"Erste Frage. Sind die beiden Richtungen kollinear? Beide Richtungsvektoren müssen vom Nullvektor verschieden sein."],
    [31,"Der zweite Vektor ist das Minuszweifache des ersten. Die zwei Pfeile zeigen in entgegengesetzte Richtungen auf parallelen Bahnen.","v = −2u"],
    [38,"Unser g enthält alle (t | t | 1). Der Stützpunkt (2 | 0 | 1) von h liegt nicht darauf, weil 2 und 0 verschieden sind.","echt parallel"],
    [46,"Verschiebe den Stützpunkt nach (2 | 2 | 1). Jetzt liegt er auf g. Die Richtungsvektoren bleiben kollinear."],
    [55,"Von diesem einen gemeinsamen Ort gehen beide Geraden in beide Richtungen beliebig weit. Sie decken sich vollständig.","identisch"]
  ]},
  {paper:"meadow",paint:same,lines:[
    [63,"Warum genügt bei kollinearen Richtungen ein gemeinsamer Punkt? Schreiben wir beide Wege auf."],
    [70,"Die zweite Gerade startet bei (2 | 2 | 1). Ihr Schritt ändert x und y jeweils um minus zwei."],
    [78,"Für jedes s bekommen wir auf g denselben Ort, wenn wir t gleich 2 − 2s wählen."],
    [86,"Auch umgekehrt finden wir zu jedem t genau ein s. Damit enthalten beide Geraden dieselben Punkte.","gleiche Punktmenge"]
  ]},
  {paper:"tide",paint:direction,lines:[
    [94,"Was ändert sich, wenn h jetzt die Richtung (2 | −1 | 0) hat? Vergleiche wieder mit u = (1 | 1 | 0)."],
    [103,"In der ersten Zeile bräuchten wir Faktor zwei, in der zweiten minus eins. Die Richtungen sind linear unabhängig."],
    [110,"Hätten beide Geraden zwei verschiedene Punkte gemeinsam, wäre der Schritt zwischen ihnen zu beiden Richtungen parallel. Es bleibt höchstens ein Schnittpunkt."]
  ]},
  {paper:"linen",paint:pairEq,lines:[
    [116,"Zweite Frage. Gibt es einen gemeinsamen Punkt? Links steht g(t), rechts die neue Gerade h(s). Wir wählen zwei unabhängige Parameter.","g(t) = h(s)"],
    [125,"Die ersten beiden Koordinaten links heißen beide t. Deshalb müssen die beiden Ausdrücke rechts gleich sein.","t = −3 + 2s    und    t = 3 − s"],
    [132,"Addiere s und dann drei auf beiden Seiten. Wir erhalten 3s = 6. Also brauchen wir auf h zwei Schritte."],
    [141,"Setze s = 2 in eine der beiden Zeilen ein. Auf g brauchen wir nur einen Schritt."],
    [149,"Prüfe die dritte Koordinate separat. Beide Geraden liegen bei z = 1. Damit stimmen alle drei Gleichungen." ]
  ]},
  {paper:"meadow",paint:meet,lines:[
    [158,"Beide Markierungen machen sich auf den Weg. Die eine startet in (0 | 0 | 1), die andere in (−3 | 3 | 1)."],
    [166,"Mit t = 1 hält die erste Marke. Die zweite sucht noch. In einer Ortsfrage dürfen die Parameter verschieden sein."],
    [174,"Jetzt liegen die beiden Marken ineinander. Die Geraden schneiden sich im Punkt (1 | 1 | 1).","g(1) = h(2)"],
    [181,"Eine gemeinsame Stelle sagt noch nichts über eine gemeinsame Ankunftszeit."]
  ]},
  {paper:"night",paint:skew,lines:[
    [186,"Heben wir nur h um zwei Einheiten an. Alle x- und y-Werte bleiben unverändert. Die Richtung auch."],
    [194,"In der Draufsicht ergibt sich wieder das Paar t = 1 und s = 2. Kein anderes Paar erfüllt beide waagerechten Gleichungen."],
    [204,"Die Höhe fordert jetzt 1 = 3. Dieser Widerspruch schließt den einzigen Kandidaten aus.","(1 | 1 | 1) ≠ (1 | 1 | 3)"],
    [213,"Die Richtungen sind unabhängig und es gibt keinen Schnittpunkt. Solche Geraden heißen windschief."],
    [220,"In einer gemeinsamen Ebene wäre das unmöglich. Dort müssen sich Geraden mit unabhängigen Richtungen schneiden."]
  ]},
  {paper:"linen",paint:summary,lines:[
    [225,"Vergleiche erst die Richtungen. Bei kollinearen Vektoren prüfe einen Stützpunkt. Passt er, sind die Geraden identisch. Sonst sind sie echt parallel."],
    [236,"Bei unabhängigen Richtungen löse die Ortsgleichung. Eine Lösung bedeutet Schnitt. Ohne Lösung sind die Geraden windschief."],
    [245,"Vier Lagen, zwei Fragen. Sind die Richtungen kollinear? Gibt es einen gemeinsamen Ort?"]
  ]}
],{cover:20});
