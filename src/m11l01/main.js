import { sequence } from "../../shared/math/stage/sequence.js";
import { terrarium } from "../../shared/math/material/terrarium.js";
import { unfurl } from "../../shared/math/material/unfurl.js";
import { pondBench,pierGauge } from "../../shared/math/scenes/pond-bench.js";
import { quadraticStock } from "../../shared/math/models/quadratic-stock.js";
import { stockPanels } from "../../shared/math/view/stock-pair.js";
import { group,label,box,dot } from "../../shared/math/view/draw.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { decimal } from "../../shared/math/view/plot.js";

const glass=terrarium(),bench=pondBench(),water=quadraticStock([6,4,-1],0,3);
const board=stockPanels(water,{stockRange:[5,11],rateRange:[-2,4],view:[323,60,359,280]});
const clock=track([0,0],[12,0],[22,1,linear],[33,1],[46,2,linear],[55,2],[64,3,linear],[75,3]);
function fern({ctx,m}){
  glass(ctx,{mist:.4-.18*m.range(0,7),light:0},()=>{
    for(let i=0;i<11;i++){
      const sign=i%2?1:-1,d=.14+.083*i;
      unfurl(ctx,{x:380+sign*d*86,y:322,seed:172+i,tint:i%3,stage:.82+.15*m.range(0,9)-.01*i,
        length:277-i*8,lean:sign*d*.94,bend:sign*(.21+.03*i)});
    }
  });
  group(ctx,{opacity:m.range(4,8)},()=>{
    box(ctx,179,128,402,137,"#082b2be3",23,"#ebc476");
    for(const [i,y] of [8,12,15].entries()){
      dot(ctx,254+126*i,232-5*y,7,"#ffdf89");
      label(ctx,y+" cm²",254+126*i,229,{size:25,color:"#fff5d0"});
    }
  });
}
function dock({ctx,p,m}){
  const t=Math.round(m.at(clock)*100)/100,sample=water.at(t);
  const x=339-215*m.range(2,9);
  bench(ctx,p,m.reduced?0:m.t);
  pierGauge(ctx,x,sample.value);
  const appear=m.range(4,10);
  group(ctx,{opacity:appear},()=>{
    box(ctx,251,13,494,370,"#112e2ef2",22,"#ffe293");
    board.paint(ctx,p,t,{rateShow:m.range(23,29),tangent:m.range(20,25),areas:m.range(27,31),
      full:false,marks:[0,1,2].filter(v=>v<=t)});
    if(m.t<22)for(const [i,v] of [6,9,10].entries()){
      if(i<=t)continue;
      dot(ctx,...board.upper.point(i,v),6,p.paper,p.ink,1.8);
    }
    if(m.t<24)group(ctx,{opacity:1-m.range(18,23)},()=>{
      label(ctx,"0 min          1 min          2 min",497,259,{size:24,color:p.ink});
      label(ctx,"6 l                9 l              10 l",497,313,{size:29,face:"Fraunces",color:p.mark});
    });
    box(ctx,42,349,155,42,"#163938",14,"#d4ad6f");
    label(ctx,decimal(t,2)+" min",119,370,{color:p.ink,size:25});
  });
  group(ctx,{opacity:m.range(32,38)},()=>{
    const signed=x=>(x>0?"+":"")+decimal(x,2);
    label(ctx,"Bilanz  "+signed(sample.change)+" l",526,188,{size:21,color:p.mark,weight:600});
  });
}
sequence([
  {paint:fern,paper:"night",lines:[
    [0,"Vor einem Jahr lag ein Farn unter Glas. Wir kannten ein paar Messwerte und suchten ein Modell für die Zeit dazwischen."],
    [7,"Heute nehmen wir dieselbe Frage mit ans Wasser."]
  ]},
  {paint:dock,paper:"night",lines:[
    [12,"Am Teich steht ein gerades Messbecken. Die Skala zeigt Liter. Zu Beginn lesen wir sechs ab."],
    [20,"Nach einer Minute neun, nach zwei Minuten zehn. Die hellen Ringe markieren unsere Beobachtungen."],
    [26,"Eine mögliche Modellkurve setzt die Punkte miteinander in Beziehung. Sie steigt zunächst ziemlich steil."],
    [35,"Beim ersten Neun-Liter-Stand legen wir eine Tangente an. Ihre Steigung ist die Rate für genau diesen Moment.","V = 9 l      V′ = +2 l/min"],
    [43,"Unten bekommt die Rate eine eigene Spur. Die Fläche zwischen ihr und der Zeitachse sammelt die Änderung."],
    [51,"Die Kurve oben steigt noch, während die Rate unten bereits fällt. Das Becken gewinnt immer langsamer Wasser hinzu."],
    [59,"Bei zehn Litern ruht der Pegel für einen Augenblick. Die Tangente ist waagerecht. Die positive Fläche hat vier Liter gesammelt."],
    [68,"Im Modell läuft die Uhr noch eine Minute weiter. Die Rate rutscht unter null. Jetzt verlieren wir Wasser."],
    [77,"Wieder sind es neun Liter. Aber die Tangente fällt. Dieselbe Höhe, eine andere Geschichte.","V = 9 l      V′ = −2 l/min"],
    [85,"Vier Liter hinzu und einer wieder fort. Die Bilanz kennt den Unterschied zwischen Anfang und Ende.","6 l + 4 l − 1 l = 9 l"],
    [92,"Wie viel von dieser Geschichte steckt schon in drei Messwerten?"]
  ]}
],{cover:60});
