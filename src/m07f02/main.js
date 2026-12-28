import { film } from "../../shared/math/stage/film.js";
import { pebble } from "../../shared/math/material/stone.js";
import { arc } from "../../shared/math/view/geometry.js";
import { line, dot, label, box, group, arrow, brace } from "../../shared/math/view/draw.js";
import { numberLine } from "../../shared/math/view/plot.js";
import { toss, track } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";
import { morph, arrange } from "../../shared/math/view/algebra.js";

const transfer=track([0,0],[29,0],[34,1],[46,1],[50,0],[54,0],[59,1],[67,1],[70,0]);
const center=track([0,5],[69,5],[71,6],[77,6],[79,7],[85,7],[89,4],[96,4],[100,5]);

function rows({ctx,m,p}){
  const n=Math.round(m.at(center)), progress=m.at(transfer);
  const unit=Math.min(78,485/(n+1)), r=unit*0.435;
  const pos=(i,j)=>[125+j*unit,79+i*107];
  const start=pos(2,n), end=pos(0,n-1), edge=end[0]+unit/2;
  const rowLength=[n-1,n,n+1];
  const move=m.t>=29 && m.t<70;
  group(ctx,{opacity:m.range(3,6)},()=>{
    line(ctx,[[edge,16],[edge,354]],p.mark,2.4,[4,6]);
    label(ctx,"Mitte",edge,376,{size:23,color:p.mark});
  });
  for (let i=0;i<3;i++){
    const y=pos(i,0)[1];
    const reveal=m.arrive(i*0.6,2.1);
    group(ctx,{opacity:reveal},()=>{
      line(ctx,[[68,y+43],[636,y+43]],p.grid,2);
      const disp=m.t>=92 ? ["n − 1","n","n + 1"][i]:String(move&&progress>0.5?n:rowLength[i]);
      const color=i===1 ? p.ink:p.mark;
      group(ctx,{opacity:m.range(7.5,8.5)},()=>label(ctx,disp,684,y,{color,size:m.t>=92?36:50,face:"Fraunces"}));
    });
    for(let j=0;j<rowLength[i];j++){
      if(i===2 && j===n) continue;
      const enter=m.stagger(i*6+j,0.28,0,1.3);
      const [x,y]=pos(i,j);
      group(ctx,{opacity:enter},()=>pebble(ctx,9*i+j,x,y-14*(1-enter),r));
    }
  }
  group(ctx,{opacity:m.range(18,20)*(1-progress)},()=>{
    arc(ctx,end,r,0,2*Math.PI,p.mark,2.5,[6,6]);
    label(ctx,"−1",...end,{color:p.mark,size:26});
  });
  if(m.t>=23 && m.t<70) group(ctx,{opacity:m.range(23,25)*(1-progress)},()=>{
    arc(ctx,start,r+5,0,2*Math.PI,p.mark,3);
  });
  const a=toss(start,end,18,progress);
  const sweep=Math.sin(progress*Math.PI);
  group(ctx,{opacity:m.arrive(4.7,1.3)},()=>pebble(ctx,8,a[0]+114*sweep,a[1],r,sweep));
}

function general({ctx,p,m}){
  const left=113, unit=85, middle=left+5*unit;
  const t=m.range(106,111),joined=m.range(112,114);
  const positions=[80,174,268];
  positions.forEach((y,i)=>{
    const end=middle+(i===0&&joined<1?-unit:0);
    box(ctx,left,y-26,end-left,52,p.soft,6,p.ink);
    group(ctx,{opacity:i===0&&joined<1?1-Math.min(1,2.4*joined):1},()=>
      label(ctx,i===0&&joined<1?"n − 1":"n",left+(end-left)/2,y,{size:36,color:p.ink,face:"Fraunces"}));
    // The brick stays visible in the gap while the longer bar grows out of both.
    if(i===0&&joined>0&&joined<1)group(ctx,{opacity:joined},()=>{
      box(ctx,left,y-26,middle-left,52,p.soft,6,p.ink);
      group(ctx,{opacity:Math.max(0,2*joined-1)},()=>label(ctx,"n",left+(middle-left)/2,y,{size:36,color:p.ink,face:"Fraunces"}));
    });
    if(i===0&&t<1){
      line(ctx,[[end+2,y-26],[middle,y-26],[middle,y+26],[end+2,y+26]],p.mark,2,[6,4]);
      label(ctx,"−1",middle-unit/2,y,{size:24,color:p.mark});
    }
  });
  line(ctx,[[middle,22],[middle,311]],p.ink,1.5,[4,6]);
  const x=mix(middle,middle-unit,t)+104*Math.sin(t*Math.PI);
  const y=mix(268,80,t);
  group(ctx,{opacity:1-joined},()=>{
    box(ctx,x,y-26,unit,52,p.mark,5);
    label(ctx,"+1",x+unit/2,y,{size:31,color:p.paper});
  });
  const collapse=m.range(117,123);
  const terms=["n","− 1","+ n","+ n","+ 1"];
  const expr=(terms,ids)=>arrange(ctx,terms.map((text,i)=>({text,id:ids[i],color:ids[i]%2?p.mark:p.ink})),380,355,{size:37,gap:12});
  morph(ctx,expr(terms,[0,1,2,4,3]),expr(["n","+ n","+ n"],[0,2,4]),collapse,p);
  group(ctx,{opacity:m.range(123,126)},()=>{
    brace(ctx,left,middle,31,-12,p.ink);
    label(ctx,"3n",640,174,{size:58,face:"Fraunces",color:p.ink});
  });
}

function negative({ctx,p,m}){
  const pos=numberLine(ctx,-6,2,74,210,612,p,{size:24});
  const t=m.range(132,136);
  for(const [i,n] of [-3,-2,-1].entries()){
    const color=i===1?p.ink:p.mark;
    group(ctx,{opacity:t},()=>{
      dot(ctx,pos(n),210,10,color);
      label(ctx,["−3","−2","−1"][i],pos(n),158,{size:32,color,face:"Fraunces"});
    });
  }
  for(const d of [-1,1]){
    const f=m.range(137,141);
    const x=pos(-2+d*f);
    arrow(ctx,[pos(-2),109],[x,109],p.mark,3);
    group(ctx,{opacity:f},()=>label(ctx,d>0?"+1":"−1",pos(-2+d/2),79,{size:25,color:p.mark}));
  }
  const scale=m.range(146,153);
  for(let i=0;i<3;i++) {
    const x=pos(-2*i),u=pos(-2*i-2);
    arrow(ctx,[x,303],[mix(x,u,Math.min(1,Math.max(0,3*scale-i))),303],p.other,3,13);
    if(3*scale>i+0.6) label(ctx,"−2",(x+u)/2,338,{size:26,color:p.other});
  }
  group(ctx,{opacity:m.range(153,155)},()=>dot(ctx,pos(-6),210,10,p.other));
}

film({cues:[
  [0,"Drei Reihen. Schau zuerst nur auf die mittlere. Wie viele Plätze sind hier besetzt?"],
  [8,"Fünf. Oben liegt ein Stein weniger und unten einer mehr. Die gestrichelte Linie hält die Länge der Mitte fest.","4 + 5 + 6"],
  [18,"Oben fehlt genau der Platz, der unten über die Linie hinausragt.","5 − 1,      5,      5 + 1"],
  [26,"Ein einziger Stein kann das ausgleichen. Er wandert von der längsten zur kürzesten Reihe."],
  [36,"Nun enden alle drei Reihen an derselben Linie. Die mittlere Reihe ist unberührt geblieben.","5 + 5 + 5"],
  [45,"Gehen wir zurück. Die Menge bleibt gleich, obwohl sich die Form verändert.","4 + 5 + 6 = 15"],
  [54,"Jetzt vorwärts. Dieselben fünfzehn Kiesel lassen sich dreimal in der Länge der Mitte zählen.","4 + 5 + 6 = 3 · 5"],
  [63,"War das ein Zufall? Wir verändern jetzt alle drei Anzahlen gemeinsam."],
  [70,"Aus der Fünf wird eine Sechs. Die Nachbarn sind fünf und sieben. Die Lücke und der Überstand bleiben genau eins groß.","5 + 6 + 7 = 3 · 6"],
  [78,"Die Mitte wächst noch einmal. Auch die beiden Nachbarn wachsen mit.","6 + 7 + 8 = 3 · 7"],
  [85,"Und wenn die Mitte schrumpft? Noch immer gleicht derselbe Schritt die Reihen aus."],
  [92,"Nenne die mittlere Zahl n. Dann heißen die direkten Nachbarn n minus eins und n plus eins.","n − 1,      n,      n + 1"],
  [101,"Jede Reihe wird zum Balken. Wo fehlt ein Stück? Wo steht eins über?"],
  [106,"Das zusätzliche Stück schließt genau die Lücke. Die Gesamtmenge ändert sich dabei nicht."],
  [115,"Im Term kannst du die Reihenfolge der Summanden ändern. Minus eins und plus eins ergeben zusammen null.","(n − 1) + n + (n + 1)"],
  [123,"Übrig bleibt dreimal die Mitte. Weil n ganz ist, ist diese Summe ein Vielfaches von drei.","n + n + n = 3n"],
  [132,"Negative Anzahlen gibt es bei Steinen nicht. Auf der Zahlengeraden geht es weiter.","−3,  −2,  −1"],
  [138,"Links von −2 liegt −3, rechts davon −1. Ein Schritt nach links und einer nach rechts gleichen sich aus.","(−2 − 1) + (−2) + (−2 + 1)"],
  [146,"Dreimal minus zwei führt in drei gleich langen Schritten von null bis minus sechs.","3 · (−2) = −6"],
  [154,"Drei aufeinanderfolgende ganze Zahlen ergeben dreimal die Mitte. Das gilt auch bei null.","(n − 1) + n + (n + 1) = 3n"],
].map(([at,say,math])=>({at,say,math,paint:at<101?rows:at<132?general:negative,paper:at>=132?"tide":"linen"}))});
