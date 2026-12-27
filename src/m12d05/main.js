import { sequence } from "../../shared/math/stage/sequence.js";
import { confluence } from "../../shared/math/scenes/confluence.js";
import { stream,currents } from "../../shared/math/models/streams.js";
import { currentPanels } from "../../shared/math/view/current-panels.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { integral,integralLine } from "../../shared/math/view/integral.js";
import { frac,sub,parens } from "../../shared/math/view/notation.js";
import { group,label,line,dot } from "../../shared/math/view/draw.js";

const pond=confluence();
const f=stream([0,1,2],[2,1]),g=stream([0,.5,2],[1,3]);
const add=currents([f],[g]),twice=currents([f,2]),net=currents([f,2],[g,-1]);
function scene({ctx,p,m},out=false){
  const t=Math.min(2,m.t/8),early=t<.5,late=t>=1;
  const a=late?1:2,b=early?1:3,u=2*Math.min(t,1)+Math.max(t-1,0),v=Math.min(t,.5)+3*Math.max(t-.5,0);
  const c=out?2:1,d=out?-1:1;
  const time=m.reduced?0:m.t;
  pond(ctx,p,time,[{name:out?"2f":"f",rate:a*c,phase:m.reduced?0:3*u*c},{name:out?"−g":"g",rate:b*d,phase:m.reduced?0:3*v*d}],
    {caption:(a*c+b*d>0?"+":"")+(a*c+b*d)+" l/min netto"});
}
const report=(ctx,p,t)=>label(ctx,t,380,373,{size:25,color:p.ink,max:707});
function join({ctx,p,m,index}){
  const split=index>0;
  currentPanels(ctx,p,[{s:split?add.parts[0]:f,title:"f"},{s:split?add.parts[1]:g,title:"g",ink:p.mark},
    {s:add.net,title:"f + g",ink:p.ink,opacity:m.range(14,17)}].map(v=>({...v,highlight:index===2?1:-1})),{range:[0,6]});
  report(ctx,p,index<2?"Höhe in l/min     ·     Zeit in min":index===2?"2 + 3 = 5 l/min      ·      0,5 min → 2,5 l":"1,5 l + 2,5 l + 4 l = 8 l");
}
function double({ctx,p,m}){
  currentPanels(ctx,p,[{s:f,title:"f"},{s:twice.net,title:"2f",ink:p.other,opacity:m.range(0,4)}],{range:[0,5]});
  report(ctx,p,"2 · (2 l + 1 l) = 4 l + 2 l = 6 l");
}
function opposite({ctx,p,m,index}){
  currentPanels(ctx,p,[{s:net.parts[0],title:"2f"},{s:net.parts[1],title:"−g",ink:p.mark},
    {s:net.net,title:"2f − g",ink:p.ink,opacity:m.range(6,9)}].map(v=>({...v,highlight:index===1?2:-1})),{range:[-3,4]});
  report(ctx,p,["Höhe in l/min      ·      Zeit in min","Letzte Minute      2 − 3 = −1 l/min","1,5 l + 0,5 l − 1 l = 1 l"][index]);
}
const rows=items=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size:38});
const z=sub("t","k"),w=sub("Δt","k"),F=["f",parens(z)],G=["g",parens(z)];
function law({ctx,p,m}){
  const q=(body,ink)=>integral("a","b",body,"t",ink);
  integralLine(ctx,p,[q("(c f(t) + d g(t))")],380,94,{size:43,height:168});
  group(ctx,{opacity:m.range(2,5)},()=>{
    line(ctx,[[76,194],[684,194]],p.grid,2);
    integralLine(ctx,p,["= c",q("f(t)",p.other),"+ d",q("g(t)",p.mark)],380,290,{size:40,height:168});
  });
}
function totals({ctx,p,m}){
  const s=(body,ink)=>integral(0,2,body,"t",ink);
  integralLine(ctx,p,[s("(2f(t) − g(t))"),"=","2 ·",s("f(t)",p.other),"−",s("g(t)",p.mark)],380,113,{size:38,height:179});
  group(ctx,{opacity:m.range(3,6)},()=>{
    for(const [x,ink,title] of [[230,p.other,"6 l hinein"],[530,p.mark,"5 l hinaus"]]){
      dot(ctx,x-85,252,9,ink);
      label(ctx,title,x+17,252,{size:29,color:ink});
    }
    label(ctx,"Bilanz   +1 l       ·       bewegt   11 l",380,336,{color:p.ink,size:32});
  });
}
sequence([
  {paint:f=>scene(f),paper:"meadow",lines:[
    [0,"Zwei Bäche speisen einen Teich. Die obere Leitung f liefert zuerst zwei Liter pro Minute. Die untere Leitung g liefert einen."],
    [4,"Nach einer halben Minute wird der untere Zufluss stärker. Der obere ändert sich erst später."],
    [8,"Nach einer Minute sinkt f auf einen Liter pro Minute. Beide laufen bis Minute zwei. Wie viel kommt zusammen an?"]
  ]},
  {paint:join,paper:"meadow",lines:[
    [17,"Die Höhen zeigen die Raten, die Zahlen unten die Minuten. f ändert sich nach einer Minute, g schon nach einer halben."],
    [25,"Schneide beide Bilder an beiden Wechselstellen. Das Aufteilen ändert die einzelnen Flächen nicht."],
    [33,"Jetzt addieren wir die Höhen desselben Zeitstreifens. Im mittleren Streifen macht das fünf Liter pro Minute, für eine halbe Minute also zweieinhalb Liter."],
    [42,"Multipliziere auch die anderen beiden Höhen mit ihrer Dauer. Die drei Beiträge ergeben acht Liter."]
  ]},
  {paint:rows([[0,"2 · 1 + 1 · 1 = 3","Leitung f"],[7,[1,"·",frac(1,2),"+ 3 ·",frac(3,2),"= 5"],"Leitung g"],
    [15,"3 + 5 = 8","zusammen"],[22,"(u + v) · Δt = u · Δt + v · Δt"]]),paper:"linen",lines:[
    [51,"Rechne nun jede Leitung für sich ab. Aus der oberen Leitung fließen zwei Liter in der ersten und einer in der zweiten Minute."],
    [58,"Der untere Bach liefert einen halben Liter, dann viereinhalb. Das sind fünf Liter."],
    [66,"Wieder acht Liter. Es spielt keine Rolle, ob wir zuerst die gleichzeitigen Raten oder am Schluss die Mengen addieren."],
    [73,"Der Grund liegt im einzelnen Streifen. Dieselbe Breite multipliziert beide Höhen. Das ist das Distributivgesetz."]
  ]},
  {paint:double,paper:"tide",lines:[
    [82,"Eine zweite identische Leitung neben f verdoppelt jede Höhe. Die Zeit läuft für beide zugleich."],
    [90,"Aus drei Litern werden sechs. Der Faktor zwei vergrößert jede Rechteckfläche, denn die Breite bleibt gleich."]
  ]},
  {paint:f=>scene(f,true),paper:"meadow",lines:[
    [98,"Jetzt kehrt die untere Leitung ihre Richtung um. Ihre Rate wird negativ. Oben bleibt der doppelte Zufluss."],
    [106,"In der letzten Minute fließen zwei Liter pro Minute hinein und drei hinaus. Der Teich verliert Wasser."]
  ]},
  {paint:opposite,paper:"meadow",lines:[
    [115,"Spiegle die unteren Beiträge an der Zeitachse. Addiere in jedem Streifen die Höhen mit ihren Vorzeichen."],
    [123,"Der letzte Streifen reicht unter die Achse. Sein Beitrag ist minus ein Liter."],
    [131,"Die Bilanz aller drei Streifen ist plus ein Liter. Dasselbe ergibt zweimal drei minus fünf."]
  ]},
  {paint:rows([[0,[parens(["c",F,"+ d",G]),"·",w]],
    [8,["= c",F,w,"+ d",G,w]],[16,"S(c f + d g) = c S(f) + d S(g)"]]),paper:"linen",lines:[
    [139,"Auch bei veränderlichen Raten wählen wir pro Streifen dieselbe Messstelle für beide Kurven. c und d sind feste Zahlen."],
    [147,"Multipliziere wieder aus. Ein negativer Faktor ändert das Vorzeichen des Beitrags."],
    [155,"Addieren über alle Streifen liefert diese Gleichung für die Näherungssummen S. Sie gilt mit jeder gemeinsamen Teilung."]
  ]},
  {paint:law,paper:"tide",lines:[
    [163,"Bei stetigen Raten konvergieren die Summen, wenn die größte Streifenbreite gegen null geht. Grenzwerte vertragen sich mit Addition und festen Faktoren."],
    [172,"Diese Eigenschaft heißt Linearität des Integrals. Die Grenzen a und b bleiben überall dieselben."]
  ]},
  {paint:totals,paper:"meadow",lines:[
    [179,"Im Teich ist ein Liter mehr. Durch die beiden Leitungen haben sich insgesamt elf Liter bewegt."]
  ]}
],{cover:10});
