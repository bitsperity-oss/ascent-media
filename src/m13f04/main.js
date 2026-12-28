import { sequence } from "../../shared/math/stage/sequence.js";
import { capillaries } from "../../shared/math/material/capillaries.js";
import { meanTrials,meanProcedure } from "../../shared/math/models/mean-interval.js";
import { replicatedMean } from "../../shared/math/models/replicate.js";
import { normal } from "../../shared/math/models/normal.js";
import { plane } from "../../shared/math/models/plane.js";
import { bell } from "../../shared/math/view/bell.js";
import { densityRegion } from "../../shared/math/view/density-chart.js";
import { chart } from "../../shared/math/view/chart.js";
import { pairGrid } from "../../shared/math/view/replicate.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,root,tint } from "../../shared/math/view/notation.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { line,group,label,brace,dot,box } from "../../shared/math/view/draw.js";

const plan=meanProcedure(16,2),rows=meanTrials(12,plan,2,{seed:147,keep:true}).rows;
const rack=capillaries([6,16]),independent=n=>replicatedMean(Array.from({length:n},(_,i)=>i),2);
const four=independent(4),sixteen=independent(16),copies=replicatedMean(Array(16).fill(0),2);
const Z=normal(),z=plan.z,centered=plane([-4,4],[0,.46],[76,54,625,236]);
const raw=plane([6,18],[0,.87],[79,70,630,225]);
const all=[1,4,16].map(n=>normal(12,2/Math.sqrt(n)));
function sensors({ctx,m},copy=false){
  const next=m.t>=10&&!copy,row=rows[Number(next)];
  const values=copy?Array(16).fill(row.sample[0]):row.sample;
  const mean=copy?values[0]:row.value;
  const positions=values.map((v,i)=>{
    const level=next?rows[0].sample[i]:copy?rows[1].sample[i]:8;
    return level+(v-level)*m.stagger(i,.067,next?10:0,1.7);
  });
  rack.paint(ctx,positions,{guide:(copy?m.t>=3:next?m.t>=13:m.t>=4)?mean:undefined,
    title:(copy?"Ein Messwert, 16 Einträge":"Messreihe "+(next?2:1))+"   ·   °C",
    legend:copy?m.t>=3?"Alle zeigen denselben Fehler":"Ein Wert wird kopiert":m.t<4||next&&m.t<13?"16 unabhängige Messungen":"Mittelwert ≈ "+decimal(mean,2)+" °C"});
}
function pair({ctx,p,m},mode){
  const a=mode==="cross",b=mode==="clone",data=a?four:b?copies:sixteen;
  const reveal=(i,j)=>a?(i===j?m.stagger(i,.32,6,.86):m.stagger(i+j,.24,16,.91)):
    i===j?1:b?m.stagger(Math.abs(i-j),.25,2,.81):1;
  pairGrid(ctx,p,data,{reveal,cell:()=>"σ²"});
  const se=decimal(data.se);
  const formula=a?[
    [0,["E(Dᵢ · Dⱼ)"]],[6,["i = j"," → ",tint("σ²",p.mark)]],
    [16,["i ≠ j"," → 0"]],[25,["Summe = 4σ²"]]]:
    [[0,[data.n," · ",data.n," Paare"]],[b?4:6,[tint(data.pairs+" · σ²",b?p.other:p.mark)," ≠ 0"]],
      [b?8:12,["Var(X̄) =",frac(data.pairs+" · 4",256)]],[b?12:18,["SE = "+se+" °C"]]];
  mathLines(ctx,p,m,formula,{x:551,w:325,size:33,y:18,h:359});
}
function define({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"Dᵢ = Xᵢ − μ","E(Dᵢ) = 0"],
    [7,["X̄ − μ =",frac("D₁ + ⋯ + Dₙ","n")]],
    [14,["Var(X̄) =",frac(["E[",pow("(D₁ + ⋯ + Dₙ)",2),"]"],pow("n",2))]],
    [24,[pow("(D₁ + D₂)",2),"=",pow("D₁",2),"+ D₁D₂ + D₂D₁ +",pow("D₂",2)]]],{size:37});
}
function formula({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["E(DᵢDⱼ) = E(Dᵢ) · E(Dⱼ) = 0"],"für i ≠ j"],
    [7,["E[",pow("(D₁ + ⋯ + Dₙ)",2),"] = nσ²"],"n Quadrate"],
    [15,["Var(X̄) =",frac("nσ²","n²"),"=",frac("σ²","n")],"durch n²"],
    [22,["SE = SD(X̄) =",tint(frac("σ",root("n")),p.other)],"Wurzel"]],{size:36});
}
function densities({ctx,p,m}){
  chart(ctx,p,raw,{dx:2,dy:.2,xTitle:"Mittelwert in °C",yTitle:"Dichte in 1/°C",size:21});
  const i=m.t<6?0:m.t<14?1:2;
  for(let k=0;k<=i;k++){
    const ink=[p.other,p.ink,p.mark][k];
    const X=all[k];
    group(ctx,{opacity:k===i?1:.64},()=>{
      curve(ctx,raw,X.height,ink,{width:k===i?5:3,dash:k===i?[]:[7,7]});
      label(ctx,"n = "+[1,4,16][k],99,122+40*k,{size:23,align:"left",weight:600,color:ink});
    });
  }
  const X=all[i];
  for(const a of [-1,1])dot(ctx,...raw.point(X.raw(a),X.height(X.raw(a))),7,p.paper,p.mark,3);
  label(ctx,"SE = "+decimal(X.sd)+" °C",694,39,{size:27,color:p.ink,align:"right"});
  label(ctx,"Die Punkte liegen je einen Standardfehler von μ entfernt.",380,373,{size:23,color:p.ink});
}
function quantiles({ctx,p,m}){
  const g=centered;
  chart(ctx,p,g,{dx:1,dy:.1,xTitle:"z",yTitle:"Dichte φ",size:21});
  const a=m.range(1,6),b=m.range(7,10);
  bell(ctx,p,g,Z,{lo:-z*a,hi:z*a,center:1,points:false});
  // Keep the live readout clear of even the narrowest hatched band.
  const mass=Z.between(-z*a,z*a);
  label(ctx,decimal(100*mass,1)+" %",g.x(0),28,{size:29,color:p.mark,weight:600});
  for(const s of [-1,1])group(ctx,{opacity:b},()=>{
    densityRegion(ctx,p,g,Z,s<0?-4:z,s<0?-z:4,{ink:p.mark,plot:false});
    const x=g.x(s*2.85);
    label(ctx,"2,5 %",x,144,{color:p.mark,size:28,weight:600});
    line(ctx,[[x,167],[x,216],[g.x(s*2.15),281]],p.mark,2.4);
  });
  group(ctx,{opacity:m.range(15,17)},()=>{
    brace(ctx,g.x(-z),g.x(z),322,10,p.other);
    label(ctx,m.t<24?"Φ(c) = 0,975":"c = 1,9599639845… ≈ 1,96",380,365,{size:29,color:p.other,weight:600});
  });
}
function width({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["Z =",frac("X̄ − μ","SE")],"SE = σ/√n"],
    [8,["−c ≤ Z ≤ c"]],
    [15,["−c · SE ≤ X̄ − μ ≤ c · SE"]],
    [23,[tint("X̄ − c · SE",p.other),"≤ μ ≤",tint("X̄ + c · SE",p.other)]]],{size:39});
}
function shrink({ctx,p,m}){
  label(ctx,"95 %   ·   σ = 2 °C   ·   c ≈ 1,96",380,43,{size:32,color:p.ink,face:"Fraunces"});
  for(const [i,n] of [4,16,64].entries()){
    const k=meanProcedure(n,2,{z:1.96}),y=121+99*i,w=119*k.half;
    const show=i?m.range(i*7-1,i*7+1):1;
    group(ctx,{opacity:show},()=>{
      label(ctx,"n = "+n,21,y,{size:25,color:p.ink,align:"left"});
      const b=show*w;
      line(ctx,[[380-b,y],[380+b,y]],p.other,8);
      line(ctx,[[380,y-28],[380,y+11]],p.ink,2.4,[6,4]);
      for(const x of [380-b,380+b])dot(ctx,x,y,8,p.mark,p.paper,2);
      label(ctx,"± "+decimal(k.half),729,y,{size:25,color:p.mark,align:"right"});
      label(ctx,"Breite "+decimal(k.width)+" °C",380,y+35,{size:24,color:p.ink});
    });
  }
}
sequence([
  {paint:sensors,paper:"night",lines:[
    [0,"Ein Wärmesensor, sechzehn unabhängige Messungen. Für alle nehmen wir dieselbe Normalverteilung an. Der wahre Mittelwert μ ist unbekannt."],
    [9,"Die goldene Linie zeigt das Mittel einer Reihe. Es wechselt bei neuen Daten. Wie stark schwankt es, wenn die Einzelwerte eine bekannte Standardabweichung σ von zwei Grad haben?"]
  ]},
  {paint:define,paper:"meadow",lines:[
    [20,"Die Abweichung D ist Messwert minus μ. Im Mittel heben sich die Abweichungen auf. Der Erwartungswert von D ist null."],
    [27,"Die Abweichung des Mittelwerts ist das Mittel der Abweichungen. Denn beim Summieren ziehen wir genau n Mal μ ab."],
    [34,"Die Varianz ist der Erwartungswert der quadrierten Abweichung. Wir quadrieren den ganzen Bruch. Aus dem Nenner n wird n Quadrat."],
    [44,"Schau auf zwei Summanden. Beim Ausmultiplizieren entstehen neben den Quadraten zwei gemischte Produkte. Was geschieht mit ihnen?"]
  ]},
  {paint:f=>pair(f,"cross"),paper:"linen",lines:[
    [53,"Vier Messungen ergeben 16 Produkte. In Zeile i und Spalte j steht der Erwartungswert des jeweiligen Produkts."],
    [60,"Auf der Diagonalen wird jede Abweichung mit sich selbst multipliziert. Der Erwartungswert dieses Quadrats ist immer die Einzelvarianz σ Quadrat."],
    [69,"Verschiedene Messungen sind unabhängig. Der Erwartungswert des Produkts ist dann das Produkt der Erwartungswerte, also null. Ein einzelnes Produkt kann durchaus groß sein."],
    [79,"Vier der 16 Beiträge bleiben. Die Summe der vier Abweichungen hat die Varianz 4σ²."]
  ]},
  {paint:formula,paper:"tide",lines:[
    [86,"Für beliebig viele unabhängige Messungen gilt derselbe Gedanke. In jedem Feld abseits der Diagonalen steht null."],
    [93,"Es bleiben genau n Quadrate auf der Diagonalen. Der Erwartungswert einer Summe ist die Summe der Erwartungswerte."],
    [101,"Für das Mittel müssen wir noch durch n Quadrat teilen. Ein n kürzt sich heraus. Die Varianz ist σ Quadrat durch n."],
    [108,"Ziehe die Wurzel. Die Standardabweichung des Mittelwertes heißt Standardfehler, kurz SE. Sie beträgt σ geteilt durch Wurzel n."]
  ]},
  {paint:f=>pair(f,"many"),paper:"linen",lines:[
    [116,"Zurück zu sechzehn Messungen. Von 256 geordneten Paaren tragen nur die sechzehn Diagonalfelder etwas bei."],
    [123,"Jede Einzelvarianz beträgt vier Quadratgrad. Die Summe der Beiträge ergibt sechzehn mal vier."],
    [129,"Teile die 64 durch 256. Die Varianz des Mittelwerts beträgt ein Viertel Quadratgrad."],
    [135,"Der Standardfehler ist damit ein halbes Grad. Wie lässt sich daraus ein Bereich für μ gewinnen?"]
  ]},
  {paint:densities,paper:"linen",lines:[
    [143,"Wir nutzen einen Satz über Normalverteilungen. Jede Summe unabhängiger normalverteilter Größen ist wieder normalverteilt."],
    [150,"Auch die Teilung durch n erhält die Normalform. Das gilt hier schon für kleine Stichproben. Bei vier Messungen halbiert sich die Streuung."],
    [158,"Bei sechzehn Messungen fällt sie auf ein Viertel der Einzelstreuung. Die Glocke wird höher, die gesamte Fläche bleibt eins."]
  ]},
  {paint:quantiles,paper:"night",lines:[
    [168,"Standardisiere. Ziehe μ ab und teile durch den Standardfehler. Suche die mittleren 95 % der Standardnormalverteilung."],
    [175,"Die übrigen fünf Prozent teilen sich wegen der Symmetrie gleichmäßig auf beide Seiten auf. Die Randflächen reichen unendlich weit."],
    [183,"Links von der positiven Grenze c liegen damit 97,5 Prozent. Suche diesen Wert in der Verteilungsfunktion Φ."],
    [192,"Die Umkehrfunktion liefert 1,95996 und weitere Ziffern. Mit 1,96 rechnen wir gerundet. Die Überdeckung liegt dann ganz knapp über 95 Prozent."]
  ]},
  {paint:width,paper:"meadow",lines:[
    [201,"Setze wieder ein, wie die standardisierte Größe Z aus dem zufälligen Mittelwert X quer entsteht."],
    [209,"Mit dem exakten c liegt Z mit Wahrscheinlichkeit 95 Prozent zwischen minus c und c."],
    [216,"Multipliziere alle Seiten mit dem positiven Standardfehler. Die Richtung der Ungleichungen bleibt erhalten."],
    [224,"Löse beide Seiten nach μ auf. So entstehen zufällige Grenzen um das Stichprobenmittel. Der feste Parameter liegt mit demselben Verfahren in 95 Prozent der Fälle darin."]
  ]},
  {paint:shrink,paper:"linen",lines:[
    [235,"Für die Halbbreite multiplizieren wir den Standardfehler mit c. Die gesamte Breite ist doppelt so groß."],
    [242,"Viermal so viele unabhängige Messungen halbieren bei gleichem σ und Niveau die Breite."],
    [249,"Von sechzehn auf vierundsechzig halbiert sie sich erneut. Würden Kopien auch helfen?"]
  ]},
  {paint:f=>sensors(f,true),paper:"night",lines:[
    [256,"Trage einen einzigen Sensorwert sechzehnmal in die Liste ein. Das Mittel ist exakt diese eine Messung mit ihrem ganzen Fehler."]
  ]},
  {paint:f=>pair(f,"clone"),paper:"linen",lines:[
    [264,"Nun enthalten alle Produkte das Quadrat derselben Abweichung. Die Unabhängigkeit fehlt."],
    [271,"Alle 256 Felder tragen die Einzelvarianz bei. Die Division durch 256 hebt diesen Faktor auf."],
    [277,"Der Standardfehler bleibt bei zwei Grad. Die schmale Spanne wäre irreführend."]
  ]},
  {paint:({ctx,p,m})=>{
    label(ctx,"Unabhängige Messungen",380,57,{size:32,color:p.ink,face:"Fraunces"});
    label(ctx,"gleiche Normalverteilung, n ≥ 2",380,112,{size:27,color:p.ink});
    mathLines(ctx,p,m,[[0,"σ bekannt","z-Intervall"],[0,"σ unbekannt","t-Intervall"]],
      {y:156,h:222,w:583,size:39});
  },paper:"meadow",lines:[
    [283,"Bei unbekanntem σ passt für unabhängige, gleich verteilte Normalmessungen das t-Intervall."]
  ]}
],{cover:14});
