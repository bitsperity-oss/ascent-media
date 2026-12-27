import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { meanProcedure,meanTrials } from "../../shared/math/models/mean-interval.js";
import { rainThread } from "../../shared/math/scenes/rain-thread.js";
import { intervalStrands } from "../../shared/math/view/interval-strands.js";
import { brassRule } from "../../shared/math/material/brass-rule.js";
import { inversionBand } from "../../shared/math/view/inversion-band.js";
import { plane } from "../../shared/math/models/plane.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,tint } from "../../shared/math/view/notation.js";
import { decimal } from "../../shared/math/view/plot.js";
import { label,dot,line,group,box } from "../../shared/math/view/draw.js";

const plan=meanProcedure(16,2),data=meanTrials(12,plan,23,{seed:147,keep:true});
const rain=rainThread(data),ruler=brassRule(9,15),first=data.rows[0],lost=data.rows[12];
const g=plane([9,15],[9,15],[70,55,315,272]),band=inversionBand(g,plan.predict,plan.estimate);
const plot=intervalStrands(data.rows,12,{limits:[9.5,14.5],view:[53,46,654,252]});
const num=x=>decimal(x,2),text=v=>"[ "+num(v.lo)+"  |  "+num(v.hi)+" ]";
const extent=track([0,1],[9,1],[17,13,linear],[23,13],[29,23,linear]);
function measurements({ctx,p,m}){
  label(ctx,"Eine Reihe   ·   16 Messungen in °C",380,36,{size:31,color:p.ink,face:"Fraunces"});
  const v=m.range(12,17);
  for(const [i,x] of first.sample.entries()){
    const X=125+(i%4)*170,Y=93+54*Math.floor(i/4);
    group(ctx,{opacity:m.stagger(i,.32,0,.8)},()=>{
      box(ctx,X-67,Y-20,134,41,p.other+"16",12);
      label(ctx,num(x),X,Y,{size:28,color:p.other,weight:600});
      if(v&&v<1)dot(ctx,X+(380-X)*v,Y+(338-Y)*v,5.4,p.mark);
    });
  }
  group(ctx,{opacity:m.range(16,18)},()=>notation(ctx,p,["x̄ ≈ "+num(first.value)+" °C"],380,343,{size:38,ink:p.mark}));
}
function rulerDemo({ctx,p,m}){
  const stage=m.t<11?0:m.t<22?1:2;
  const forecast=plan.predict(data.mu);
  const x=stage===0?data.mu:stage===1?first.value:lost.value;
  const q=m.range(5,9),half=plan.half*q;
  ruler.paint(ctx,380,206,x,{lo:q?data.mu-half:undefined,hi:q?data.mu+half:undefined,
    caption:"Prognose    ·    μ = 12 °C    ·    n = 16",readout:(stage===0?"μ = ":"x̄ ≈ ")+num(x)+" °C"});
  if(q===1)label(ctx,"≈ "+text(forecast)+" °C",167,95,{size:25,color:p.ink,max:259});
}
function map({ctx,p,m},kind){
  const unknown=kind==="estimate",both=kind==="both";
  const v=unknown?0:both?1:m.range(5,9),h=unknown?m.range(3,6):both?1:0;
  const row=both&&m.t>=11?lost:first;
  const mark=both?1:unknown?m.range(19,22):m.range(16,19);
  band.paint(ctx,p,{parameter:data.mu,observed:row.value,progress:kind==="predict"?m.range(0,5):1,
    vertical:v,horizontal:h,point:mark,axes:{dx:1,dy:1,size:20,xTitle:"Parameter μ",yTitle:"Mittelwert x̄"}});
  if(both){
    label(ctx,"Reihe "+(row.i+1),576,51,{size:31,color:p.ink,face:"Fraunces"});
    for(const [i,[msg,color]] of [["μ = 12",p.mark],["x̄ ≈ "+num(row.value),p.other],
      [row.hit?"Paar im Band":"Paar außerhalb",p.ink],[row.hit?"beide stimmen":"beide verfehlen",p.ink]].entries()){
      label(ctx,msg,576,124+i*70,{size:26,max:312,color,weight:i===3?600:500});
    }
    return;
  }
  const value=unknown?first:plan.predict(data.mu),ink=unknown?p.other:p.mark;
  label(ctx,unknown?"Schätzung":"Prognose",575,53,{size:34,color:ink,face:"Fraunces"});
  label(ctx,unknown?"x̄ ≈ "+num(first.value)+" gegeben":"μ = 12 gegeben",575,134,{size:27,color:p.ink});
  group(ctx,{opacity:unknown?h:v},()=>{
    label(ctx,unknown?"Passende Werte für μ":"Bereich für x̄",575,202,{size:24,color:ink});
    label(ctx,"≈ "+text(value),575,250,{size:28,color:ink,max:308,weight:600});
  });
  group(ctx,{opacity:mark},()=>label(ctx,unknown?"μ = 12 liegt darin":"x̄ ≈ 12,23 liegt darin",575,330,{size:24,color:p.ink}));
}
function repeated({ctx,p,m}){
  const n=m.at(extent);
  plot.paint(ctx,p,{pin:p.mark,ink:p.other,miss:p.mark,active:({i})=>Math.max(0,Math.min(1,n-i)),
    opacity:({i,hit})=>n>=13&&n<14?i===12?1:.34:hit&&n>22?.75:1});
  plot.scale(ctx,p);
  label(ctx,"μ = 12",380,24,{size:24,color:p.mark,weight:600});
  const k=Math.floor(n),count=data.rows[k-1].hits;
  label(ctx,count+" von "+k+(k===1?" enthält μ":" enthalten μ"),380,373,{size:25,color:p.ink});
}
function logic({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["|x̄ − μ| ≤ c"]],
    [7,[tint("μ − c",p.mark),"≤ x̄ ≤",tint("μ + c",p.mark)]],
    [16,[tint("x̄ − c",p.other),"≤ μ ≤",tint("x̄ + c",p.other)]],
    [24,["c ≈ 0,98 °C"]]],{size:40});
}
function verdict({ctx,p,m}){
  const i=m.t<10?0:m.t<20?1:2;
  const points=[["Fest","Modell und Parameter μ"],["Zufällig","Messreihe und Intervall"],["Langfristig","Anteil der Treffer"]];
  for(const [k,[a,b]] of points.entries()){
    const active=k===i;
    group(ctx,{opacity:k<=i?1:.37},()=>{
      const y=77+118*k;
      box(ctx,51,y-44,658,88,active?p.other+"25":p.grid,17,active?p.other:null);
      label(ctx,a,83,y,{size:26,color:active?p.mark:p.ink,align:"left",weight:600});
      label(ctx,b,675,y,{size:28,color:p.ink,align:"right",max:407});
    });
  }
}
sequence([
  {paint:({ctx,p,m})=>rain(ctx,p,m,{extent:23,opening:1,accent:m.range(4,7)*(1-m.range(12,15))}),paper:"night",lines:[
    [0,"Dreiundzwanzig Messreihen. Einundzwanzig Intervalle erreichen den goldenen Faden. Zwei liegen rechts daneben."],
    [8,"Hinter dem Faden steckt ein fester Mittelwert. Hinter jedem Bogen stecken neue Messungen. Wir betrachten eine Reihe genauer."]
  ]},
  {paint:measurements,paper:"meadow",lines:[
    [17,"Wir simulieren einen Temperatursensor. Die Messwerte seien unabhängig und normalverteilt mit demselben Mittelwert μ und bekannter Standardabweichung zwei Grad Celsius."],
    [26,"Hier stehen die ersten sechzehn Einzelmessungen. Die angezeigten Zahlen sind gerundet. Für die Rechnung verwenden wir die ungerundeten Werte."],
    [34,"Die Summe geteilt durch sechzehn ergibt etwa 12,23 Grad. Wir schreiben dafür x quer. Der Mittelwert einer anderen Reihe kann anders ausfallen."]
  ]},
  {paint:rulerDemo,paper:"night",lines:[
    [44,"Erste Frage. Angenommen, wir kennen μ. Es beträgt zwölf Grad. Wo erwarten wir den Mittelwert der nächsten sechzehn Messungen?"],
    [51,"Ein Bereich von etwa 11,02 bis 12,98 Grad erfasst unter diesem Modell die mittleren 95 Prozent der möglichen Stichprobenmittelwerte. Die Rechnung folgt später."],
    [60,"Die erste Reihe landet darin. Das ist eine Prognose für einen künftigen Mittelwert. Eine einzelne Messung streut stärker."],
    [67,"Die dreizehnte Reihe liefert dagegen etwa 13,28 Grad. Auch bei richtigem Modell sind solche Werte möglich."]
  ]},
  {paint:f=>map(f,"predict"),paper:"linen",lines:[
    [76,"Trage waagerecht den Modellparameter μ auf, senkrecht den Mittelwert der Messreihe. Beide Achsen messen Grad Celsius."],
    [83,"Das Band ordnet jedem Modellwert seinen Prognosebereich zu. Für μ gleich zwölf schneiden wir das Band senkrecht."],
    [92,"Der markierte Abschnitt umfasst die vorhergesagten Mittelwerte. Der Punkt zeigt die erste Reihe bei 12,23."],
    [100,"Bei dieser Frage ist die senkrechte Linie fest. Der Punkt darauf kann sich bei einer neuen Messung nach oben oder unten bewegen."]
  ]},
  {paint:f=>map(f,"estimate"),paper:"tide",lines:[
    [110,"Zweite Frage. Jetzt kennen wir nur die Messreihe. Ihr Mittelwert 12,23 ist beobachtet. Welcher feste Parameter könnte dahinterliegen?"],
    [119,"Schneide dasselbe Band waagerecht. Sammle alle Modellwerte, bei denen unsere Beobachtung im jeweiligen Prognosebereich liegen würde."],
    [129,"Das ergibt ungefähr 11,25 bis 13,21 Grad. Dieses Konfidenzintervall enthält den wahren Wert zwölf. In einer echten Untersuchung kennen wir ihn gewöhnlich nicht."],
    [139,"Auch Parameter außerhalb des Intervalls können zu diesen Daten führen. Sie würden die Beobachtung nur außerhalb ihres mittleren Bereichs einordnen."]
  ]},
  {paint:logic,paper:"linen",lines:[
    [149,"Beide Lesarten beruhen hier auf derselben Bedingung. Der Abstand von x quer und μ darf höchstens c betragen."],
    [156,"Ist μ vorgegeben, liegt x quer zwischen μ minus c und μ plus c."],
    [165,"Ist x quer beobachtet, liegt jeder zugehörige Kandidat μ zwischen x quer minus c und x quer plus c."],
    [173,"Die Halbbreite beträgt hier etwa 0,98 Grad. Die Symmetrie folgt aus diesem speziellen Modell. Andere Verfahren können ungleiche Abstände zu den Grenzen liefern."]
  ]},
  {paint:f=>map(f,"both"),paper:"meadow",lines:[
    [184,"Die erste Reihe zeigt beide Lesarten zusammen. Die Beobachtung liegt im senkrechten Abschnitt, der wahre Parameter im waagerechten."],
    [195,"Nun die dreizehnte Reihe. Der Punkt liegt außerhalb des Bandes. 13,28 liegt oberhalb der Prognose. Das zugehörige Intervall für μ beginnt erst bei etwa 12,30."],
    [205,"In jeder Wiederholung treten beide Treffer gemeinsam ein oder beide bleiben aus. So lässt sich die Trefferwahrscheinlichkeit übertragen."]
  ]},
  {paint:repeated,paper:"linen",lines:[
    [216,"Nehmen wir viele neue Reihen bei demselben wahren Mittelwert zwölf. Das Intervall ändert sich mit jeder Reihe. Die senkrechte Linie bleibt fest."],
    [226,"Wir prüfen bei jeder neuen Reihe, ob ihr Intervall den festen Wert einschließt. Ein gestrichelter Abschnitt bedeutet hier einen Fehlschlag."],
    [237,"In dieser kurzen Serie sind es 21 Treffer bei 23 Versuchen. Das entspricht rund 91 Prozent. Die beobachtete Quote darf vom Niveau abweichen."]
  ]},
  {paint:verdict,paper:"tide",lines:[
    [247,"Bei einem Verfahren mit exakt 95 Prozent Überdeckung ist μ fest. Auch nach den Messungen ist sein Wert derselbe."],
    [257,"Vor der Messung sind die Daten und die Grenzen zufällig. Nachher enthält das berechnete Intervall μ oder es verfehlt ihn."],
    [267,"Die 95 Prozent beschreiben, wie häufig das Verfahren unter den Voraussetzungen bei vielen unabhängigen Wiederholungen trifft."]
  ]}
],{cover:202});
