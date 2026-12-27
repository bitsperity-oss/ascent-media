import { bridge } from "../../shared/math/tasks/bridge.js";
import { number } from "../../shared/math/tasks/answer.js";
import { statistics } from "../../shared/math/models/chance.js";
import { toss } from "../../shared/math/core/motion.js";
import { line,label,box,group } from "../../shared/math/view/draw.js";
import { pebble } from "../../shared/math/material/stone.js";

// Preserve every pebble's identity between a stable sort and the equal share.
function piles(values){
  const {sorted,mean,median}=statistics(values);
  const order=[0,1,2].sort((a,b)=>values[a]-values[b]);
  const x=i=>143+237*i,y=j=>290-37*Math.floor(j/3);
  const place=(i,j)=>[x(i)+43*((j%3)-1),y(j)];
  const holes=sorted.flatMap((v,i)=>Array.from({length:Math.max(0,mean-v)},(_,k)=>place(i,v+k)));
  const stones=[];
  values.forEach((v,i)=>{
    const rank=order.indexOf(i);
    for(let j=0;j<v;j++){
      const target=place(rank,j);
      stones.push({id:i*4+j,from:place(i,j),target,move:j>=mean?holes.shift():null});
    }
  });
  return ({ctx,p,m,model})=>{
    const f=m.range(.1,1.08),g=m.range(1.65,2.95);
    for(let i=0;i<3;i++){
      line(ctx,[[x(i)-85,316],[x(i)+85,316]],p.ink,3);
      if((f===1&&i===1&&g===0)||g===1) box(ctx,x(i)-60,326,120,59,p.glow,19);
      if(g===0||g===1) label(ctx,g===1?mean:f===1?sorted[i]:values[i],x(i),355,{color:g===1||f===1&&i===1?"#492717":p.ink,size:36});
    }
    for(const stone of stones){
      const a=toss(stone.from,stone.target,stone.from[0]>stone.target[0]?83:0,f);
      const [u,v]=stone.move?toss(a,stone.move,62,g):a;
      pebble(ctx,stone.id,u,v,21);
    }
    const text={size:31,color:p.ink,face:"Fraunces"};
    if(!model.show) label(ctx,"Wie groß ist die Mitte?",380,65,text);
    group(ctx,{opacity:f},()=>label(ctx,"Geordnet     "+sorted.join("  ·  ")+"     Median "+median,380,42,text));
    group(ctx,{opacity:g},()=>label(ctx,"Verteilt     "+[mean,mean,mean].join("  ·  ")+"     Mittelwert "+mean,380,88,{...text,color:p.mark}));
  };
}
function fields(median,mean){
  return [number("median","Median beim Ordnen",median,{wrong:"Sortiere die drei Anzahlen. Lies die zweite ab. Du brauchst keine Summe."}),
    number("mean","Arithmetisches Mittel beim Verteilen",mean,{wrong:"Alle Steine kommen zusammen. Teile ihre Gesamtzahl durch drei."})];
}
bridge({lead:"Die gleichen Steine lassen sich ordnen oder gerecht verteilen.",decoration:false,
  first:{title:"Acht, zwei, zwei",question:"Ein Haufen enthält acht Kiesel, die anderen beiden je zwei. Was ist die mittlere Anzahl nach dem Sortieren? Wie viel bekommt jeder bei gleicher Verteilung?",
    fields:fields(2,4),paint:piles([8,2,2]),paper:"clay",
    alt:"Drei Haufen mit acht, zwei und zwei Kieseln.",
    explain:"Geordnet sind die Anzahlen zwei, zwei, acht. Aus den zwölf Kieseln lassen sich drei Haufen zu vier bilden.",
    hint:"Die beiden Zweien zählen einzeln. Für die gleichmäßige Verteilung darfst du Steine von einem Haufen zum nächsten tragen.",
    solution:"Geordnet 2, 2, 8. In der Mitte steht 2, der Median. Für den Mittelwert zählen alle Steine. (8 + 2 + 2) ÷ 3 = 4."},
  retry:{title:"Der lange Streifen am Ufer",question:"Auf drei gleich großen Flächen liegen 1, 3 und 11 Steine. Vergleiche die beiden Kennzahlen.",
    fields:fields(3,5),paint:piles([1,3,11]),paper:"tide",
    alt:"Drei Flächen mit einem, drei und elf Kieseln.",explain:"Der mittlere Wert ist drei. Aus fünfzehn Steinen werden drei gleich große Gruppen zu fünf.",
    hint:"Die Zahlen stehen schon in Reihenfolge. Was würde passieren, wenn die letzte Anzahl noch größer wäre?",
    solution:"1 < 3 < 11. Der Median beträgt 3. Der Mittelwert beträgt (1 + 3 + 11) ÷ 3 = 5."},
  ending:"Lege in Gedanken drei Steine zur 11. Die mittlere Zahl bleibt 3. Der Mittelwert wächst um genau einen Stein auf 6."});
