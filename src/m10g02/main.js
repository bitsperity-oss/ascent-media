import { sequence } from "../../shared/math/stage/sequence.js";
import { calendar,weather as table,dayPosition,weatherScreen } from "../../shared/math/scenes/weather.js";
import { weatherLeaves } from "../../shared/math/material/weather-leaf.js";
import { fourFields } from "../../shared/math/view/contingency.js";
import { label,group,line,dot } from "../../shared/math/view/draw.js";
import { notation,tint,frac } from "../../shared/math/view/notation.js";
import { mix } from "../../shared/math/core/numbers.js";
import { interpolate } from "../../shared/math/models/plane.js";

const screen=weatherScreen(),leaf=weatherLeaves();
const names={rows:["Regen","trocken"],columns:["Wind","windstill"],unit:"Tage"};
const bucket=e=>2*Number(!e.rain)+Number(!e.wind);
const days=[0,1,2,3].map(key=>calendar.filter(e=>bucket(e)===key));
function sort({ctx,p,m}){
  screen(ctx,m.reduced?0:m.t,{opacity:1-m.range(1,5)});
  if(m.t<1)return;
  const center=fourFields(ctx,p,table,{...names,x:12,y:14,h:93,width:736,
    weights:[1.1,1.8,1.8,1],opacity:m.range(1,5),
    reveal:(i,j)=>i<2&&j<2?m.range(21,24):j===2&&i<2?m.range(28,31):i===2&&j<2?m.range(34,37):m.range(41,43)});
  for(const [key,items] of days.entries()){
    const [x,y]=center(Math.floor(key/2),key%2);
    for(const [k,e] of items.entries()){
      const n=items.length>6?5:items.length>2?3:2;
      const T=[x+(k%n-(n-1)/2)*44,y+(items.length>2?Math.floor(k/n)*35-17:0)];
      const u=m.stagger(e.id,.17,4,5),v=m.range(19,22);
      const pt=interpolate(interpolate(dayPosition(e),T,u),[x,y],v);
      group(ctx,{opacity:m.range(1,5)*(1-v)},()=>{
        leaf(ctx,e,...pt,{scale:mix(1,.36,u)*(1-v),angle:-.12+Math.sin(Math.PI*u)*.85});
      });
    }
  }
}
function condition(kind){
  return ({ctx,p,m})=>{
    const row=kind==="rain"?0:undefined,column=kind==="wind"?0:undefined;
    const pass=m.t>=5;
    const n=row===0?table.a:column===0?table.b:table.total;
    const q=table.p(0,0),ratio=row===0?table.givenRow(0,0):column===0?table.givenColumn(0,0):q;
    const event=kind==="rain"?"W | R":kind==="wind"?"R | W":"R ∩ W";
    fourFields(ctx,p,table,{...names,y:17,h:60,size:29,row,column,numerator:pass?[0,0]:null});
    notation(ctx,p,["P("+event+")","=",frac(tint(pass?6:"?",p.mark),tint(n,p.other))],261,322,{size:35,width:410});
    group(ctx,{opacity:m.range(12,14)},()=>{
      notation(ctx,p,["=",frac(String(ratio.n),String(ratio.d)),"=",ratio.number()*100+" %"],573,322,{size:34});
    });
  };
}
function divide({ctx,p,m}){
  const pair=frac("6","24"),base=frac("8","24");
  const rows=[
    ["P(W | R)","=",frac(6,8)],
    ["=",frac(pair,base),"=",frac("P(W ∩ R)","P(R)")],
    ["P(B | A)","=",frac("P(B ∩ A)","P(A)")]
  ];
  rows.forEach((v,i)=>group(ctx,{opacity:i?m.stagger(i,11,0,1.5):1},()=>{
    notation(ctx,p,v,380,[51,193,338][i],{size:37,height:i===1?150:96,width:621,ink:i===2?p.other:p.ink});
  }));
}
function impossible({ctx,p,m}){
  for(const d of [0,1]){
    const x=184+393*d;
    label(ctx,d?"kein Tag mit Schnee":"8 Regentage",x,55,{size:29,color:p.ink,max:331});
    line(ctx,[[x-133,194],[x+133,194]],p.other,3.8);
    for(let i=0;i<8;i++){
      const u=x-108+(i%4)*72;
      if(!d){
        dot(ctx,u,221+49*Math.floor(i/4),15,p.other);
        if(i<6)dot(ctx,u,107+49*Math.floor(i/4),15,p.mark);
      }
    }
    group(ctx,{opacity:m.range(5,7)},()=>{
      if(d){
        label(ctx,"0",x,143,{size:42,color:p.mark});
        label(ctx,"0",x,236,{size:42,color:p.other});
      }
      label(ctx,d?"nicht definiert":"6 von 8",x,347,{size:36,color:p.ink});
    });
  }
}
function reverse({ctx,p,m}){
  for(const i of [0,1]){
    const row=i===0;
    const x=199+362*i;
    const n=row?8:12;
    notation(ctx,p,row?"P(W | R)":"P(R | W)",x,56,{size:35});
    for(let j=0;j<n;j++){
      const c=j<6?p.mark:p.other;
      const t=m.stagger(j,.21,1,.5);
      dot(ctx,x-93+62*(j%4),135+58*Math.floor(j/4),21*t,j<6?p.mark:p.paper,c,3);
    }
    group(ctx,{opacity:m.range(6,9)},()=>notation(ctx,p,[frac(tint(6,p.mark),n),"=",row?"75 %":"50 %"],x,328,{size:37}));
  }
}
sequence([
 {paper:"linen",paint:sort,lines:[
   [0,"Wähle im Modell einen der 24 Tage zufällig. Jeder Tag ist gleich wahrscheinlich. R bedeutet Regen, W bedeutet Wind."],
   [9,"Sortiere die Blätter in zwei Zeilen. Die mit Tropfen liegen oben, alle trockenen Tage unten. Der Wind bestimmt die Spalte."],
   [18,"Jeder Tag gehört in genau eines der vier inneren Felder. Zähle die Blätter. Oben links treffen beide Zeichen zusammen."],
   [27,"In der ersten Zeile stehen sechs und zwei. Zusammen sind das acht Regentage. Darunter liegen sechzehn trockene Tage."],
   [35,"In der ersten Spalte stehen sechs nasse und sechs trockene Tage mit Wind. Zusammen zwölf. Ebenso viele waren windstill."],
   [43,"Die Summen außen heißen Randsummen. Über beide Zeilen oder beide Spalten findest du wieder alle 24 Tage."]
 ]},
 {paper:"tide",paint:condition("both"),lines:[
   [51,"Wie wahrscheinlich sind Regen und Wind am selben Tag? Noch ist jeder der 24 Tage möglich."],
   [58,"Das Zeichen zwischen R und W steht für die Schnittmenge. Wir brauchen die sechs Tage mit beiden Zeichen."],
   [66,"Sechs von 24 sind ein Viertel. Beide Bedingungen zugleich treffen also mit 25 Prozent Wahrscheinlichkeit zu."]
 ]},
 {paper:"linen",paint:condition("rain"),lines:[
   [75,"Nun erfährst du, dass es geregnet hat. Decke die trockene Zeile ab. Die acht Regentage sind jetzt deine ganze Auswahl."],
   [84,"Lies den senkrechten Strich als „unter der Bedingung“. Gesucht ist Wind unter der Bedingung Regen. Rechts steht, was wir bereits wissen."],
   [94,"Die sechs gemeinsamen Tage zählen jetzt unter acht. Damit beträgt die Wahrscheinlichkeit für Wind unter den Regentagen 75 Prozent."]
 ]},
 {paper:"meadow",paint:condition("wind"),lines:[
   [104,"Wechsle die Frage. Es war windig. Wie wahrscheinlich ist jetzt Regen? Rechts vom Strich steht W."],
   [112,"Die Spalte mit Wind ist die neue Bezugsmenge. Das Feld oben links bleibt gleich."],
   [120,"Diesmal teilen wir sechs durch zwölf. An der Hälfte der windigen Tage hat es geregnet."]
 ]},
 {paper:"dusk",paint:divide,lines:[
   [130,"Kehre zur Frage nach Wind unter den Regentagen zurück. Sie lässt sich auch mit den ursprünglichen Wahrscheinlichkeiten beantworten."],
   [140,"Teile im Bruch sechs durch acht sowohl den Zähler als auch den Nenner durch 24. Am Verhältnis ändert sich nichts."],
   [151,"Oben steht nun die Wahrscheinlichkeit für beide Ereignisse, unten die Wahrscheinlichkeit der Bedingung."],
   [161,"Allgemein teilen wir die gemeinsame Wahrscheinlichkeit durch P(A), wenn A die Bedingung ist. Vorausgesetzt, P(A) ist positiv.","P(A) > 0"]
 ]},
 {paper:"linen",paint:impossible,lines:[
   [172,"Warum diese Voraussetzung? Nimm an, im Kalender habe es keinen einzigen Schneetag gegeben. Wir fragen nach Wind unter der Bedingung Schnee."],
   [182,"Null gemeinsame Tage bei null möglichen Schneetagen. Hier gibt es keine Auswahl, in der wir einen Anteil bilden könnten."],
   [191,"Null durch null ist nicht definiert. Daraus folgt keine Aussage darüber, wie oft es an einem Schneetag windig wäre."]
 ]},
 {paper:"tide",paint:reverse,lines:[
   [201,"Jeder Punkt steht für einen noch möglichen Tag. Die sechs ausgefüllten Punkte gehören zu beiden Ereignissen."],
   [210,"Links sind acht Tage möglich, rechts zwölf. Das ergibt verschiedene bedingte Wahrscheinlichkeiten."],
   [219,"Frage vor jeder Rechnung zuerst, welche Information feststeht. Genau diese Information bestimmt den Nenner."]
 ]}
],{cover:99});
