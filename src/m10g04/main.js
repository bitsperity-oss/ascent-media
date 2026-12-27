import { sequence } from "../../shared/math/stage/sequence.js";
import { weather as table } from "../../shared/math/scenes/weather.js";
import { fourFields,binaryTree } from "../../shared/math/view/contingency.js";
import { flow } from "../../shared/math/view/flow.js";
import { notation,tint,frac } from "../../shared/math/view/notation.js";
import { group,label,line } from "../../shared/math/view/draw.js";

const names={rows:["Regen","trocken"],columns:["Wind","windstill"]};
const rain=["R","¬R"],wind=["W","¬W"];
function counts({ctx,p,m}){
  const u=m.range(7,11);
  const a=u<.5;
  fourFields(ctx,p,table,{...names,unit:"Tage",h:61,y:16,row:a?0:undefined,column:a?undefined:0,numerator:[0,0]});
  notation(ctx,p,a?["P(W | R)","=",frac(6,8)]:["P(R | W)","=",frac(6,12)],380,322,{size:41});
}
function tree(reverse=false){
  const data=reverse?table.transpose():table;
  return ({ctx,p,m})=>{
    const first=m.range(0,4),second=m.range(9,14),totals=m.range(18,21);
    binaryTree(ctx,p,data,{
      firstNames:reverse?wind:rain,secondNames:reverse?rain:wind,
      first,second,totals,unit:39,top:40,gap:99,
      result:node=>node.count+" / 24",
      focus:m.t>=25?node=>node.path.every(k=>k===0):null
    });
  };
}
function bands({ctx,p,m}){
  const stage=m.t<8?0:m.t<16?1:m.t<25?2:3;
  const name=["Nach Regen sortiert","Die sechs gemeinsamen Tage","Wind aus beiden Gruppen","Nach Wind sortiert"][stage];
  label(ctx,name,380,34,{size:29,color:p.ink,face:"Fraunces"});
  flow(ctx,p,table,{...names,top:79,height:303,phase:m.range(1,6),
    focus:stage===1?link=>!link.i&&!link.j:stage===2?link=>!link.j:null});
}
function intersect({ctx,p,m}){
  const pairs=[["P(R)","P(W | R)",8],["P(W)","P(R | W)",12]];
  for(const [i,[start,then,d]] of pairs.entries()){
    group(ctx,{opacity:i?m.range(8,10):1},()=>{
      const y=52+196*i;
      notation(ctx,p,[start,"·",then],380,y,{size:34});
      notation(ctx,p,[frac(tint(d,p.other),24),"·",frac(6,tint(d,p.other)),"=",tint(frac(6,24),p.mark)],380,y+83,{size:36});
    });
  }
  line(ctx,[[42,195],[718,195]],p.grid,2.4);
}
function bayes({ctx,p,m}){
  const steps=[
    ["P(A ∩ B)","=",tint("P(A) · P(B | A)",p.mark)],
    ["P(A ∩ B)","=",tint("P(B) · P(A | B)",p.other)],
    ["P(B) ·","P(A | B)","=",tint("P(A) · P(B | A)",p.mark)],
    ["P(A | B)","=",frac(tint("P(A) · P(B | A)",p.mark),tint("P(B)",p.other))]
  ];
  steps.forEach((v,i)=>group(ctx,{opacity:i?m.stagger(i,9,0,1.8):1},()=>{
    notation(ctx,p,v,380,[49,124,206,315][i],{size:34,width:685,height:102});
  }));
}
function total({ctx,p,m}){
  const u=m.range(10,12),v=m.range(18,19);
  notation(ctx,p,["P(W)","=","P(R ∩ W)","+","P(¬R ∩ W)"],380,54,{size:34,width:693});
  group(ctx,{opacity:m.range(4,6)},()=>notation(ctx,p,["=",frac(8,24),"·",frac(6,8),"+",frac(16,24),"·",frac(6,16)],380,153,{size:35}));
  group(ctx,{opacity:u},()=>notation(ctx,p,["=",frac(6,24),"+",frac(6,24),"=",tint(frac(12,24),p.other)],380,244,{size:34}));
  group(ctx,{opacity:v},()=>notation(ctx,p,["P(R | W)","=",frac(6,24),"÷",tint(frac(12,24),p.other),"=",frac(1,2)],380,341,{size:34}));
}
function close({ctx,p,m}){
  flow(ctx,p,table,{...names,top:25,height:246,focus:({j})=>j===0});
  const u=m.range(2,3);
  notation(ctx,p,["P(R | W)","=",frac("6","6 + 6"),...(u?["=",frac(1,2)]:[])],380,333,{size:35});
}
sequence([
 {paper:"linen",paint:counts,lines:[
   [0,"Unser Wetterkalender. Sechs der acht Regentage sind windig. Das beantwortet die Frage nach Wind unter der Bedingung Regen."],
   [9,"Gefragt sei jetzt nach Regen unter der Bedingung Wind. Die Tafel gibt die Antwort sofort. Aber wie drehen wir einen ganzen Wahrscheinlichkeitsbaum um?"]
 ]},
 {paper:"tide",paint:tree(false),lines:[
   [19,"Ordne die Tage zuerst nach Regen. R ist Regen. Das Zeichen ¬ vor dem R bedeutet, dass es trocken blieb."],
   [28,"Die ersten Äste tragen acht von 24 und sechzehn von 24 Tagen. Danach fragen wir in jeder Gruppe nach Wind."],
   [38,"Unter den acht Regentagen gab es sechs Windtage. Unter den sechzehn trockenen Tagen ebenfalls sechs."],
   [47,"Folge dem obersten Pfad. Acht Vierundzwanzigstel mal sechs Achtel ergeben sechs Vierundzwanzigstel. Der Baum beschreibt eine zufällige Tageswahl.","P(R ∩ W) = P(R) · P(W | R)"],
   [57,"Die zweite Verzweigung ist eine Bedingung auf dieselbe Beobachtung. Die Reihenfolge im Baum sagt hier nichts über zeitliche Ursachen aus."]
 ]},
 {paper:"linen",paint:bands,lines:[
   [67,"Stell dir jeden Tag als schmalen Streifen vor. Links liegen acht Tage mit Regen und darunter sechzehn ohne. Die Höhe jeder Gruppe entspricht ihrer Anzahl."],
   [76,"Sechs Streifen verbinden Regen und Wind. Egal von welcher Seite du liest, es bleiben dieselben sechs."],
   [84,"Zu den Windtagen gehören auch sechs trockene Tage. Die beiden Gruppen schließen einander aus. Wir dürfen sie also addieren."],
   [93,"Rechts liegen nun zwölf Windtage und zwölf windstille Tage. Damit kennen wir den ersten Ast des umgekehrten Baums."]
 ]},
 {paper:"meadow",paint:tree(true),lines:[
   [103,"Setze diesmal Wind an die erste Verzweigung. W und ¬W erhalten je zwölf von 24 Tagen."],
   [113,"Unter den zwölf windigen Tagen finden sich sechs mit Regen und sechs ohne. Unter den zwölf windstillen Tagen sind nur zwei nass."],
   [123,"Die mittleren Enden im Baum haben ihre Plätze getauscht. Ein trockener Windtag bleibt ein trockener Windtag."],
   [132,"Rechne den obersten Pfad nach. Zwölf Vierundzwanzigstel mal sechs Zwölftel ergibt wieder sechs Vierundzwanzigstel.","P(R ∩ W) = P(W) · P(R | W)"]
 ]},
 {paper:"dusk",paint:intersect,lines:[
   [143,"Erst Regen, dann Wind. Die Acht im Zähler und die Acht im Nenner kürzen sich."],
   [152,"Erst Wind, dann Regen. Jetzt kürzt sich die Zwölf. Am Ende steht in beiden Rechnungen dieselbe gemeinsame Wahrscheinlichkeit."],
   [161,"Wenn die Pfadprodukte gleich sind und wir drei der vier Faktoren kennen, können wir den vierten berechnen."]
 ]},
 {paper:"linen",paint:bayes,lines:[
   [170,"Schreibe A und B für zwei beliebige Ereignisse mit positiven Wahrscheinlichkeiten. Das erste Produkt beschreibt A und dann B."],
   [179,"Beim zweiten Produkt ist die Reihenfolge umgekehrt. Beide zählen den Schnitt."],
   [188,"Setze die Produkte gleich. Gesucht ist P von A unter der Bedingung B."],
   [197,"Teile durch P(B). Die Gleichung heißt Satz von Bayes. Sie zeigt, warum wir zum Umkehren auch die Ausgangswahrscheinlichkeit P(A) brauchen."]
 ]},
 {paper:"tide",paint:total,lines:[
   [207,"Und wenn der Nenner fehlt? Addiere alle Wege zu Wind. Hier gibt es genau zwei, mit Regen und ohne Regen."],
   [217,"Beide tragen sechs von 24 Tagen bei. Diese Zerlegung heißt Satz der totalen Wahrscheinlichkeit."],
   [226,"Teile den Regenpfad durch die Summe der Windpfade. Das ergibt die Hälfte."]
 ]},
 {paper:"linen",paint:close,lines:[
   [232,"Bayes fragt also, welcher Teil aller Wege zum beobachteten Ergebnis über die gesuchte Gruppe führt."]
 ]}
],{cover:135});
