import { sequence } from "../../shared/math/stage/sequence.js";
import { daisySurvey } from "../../shared/math/scenes/daisy-survey.js";
import { bloom } from "../../shared/math/material/flower.js";
import { group,dot,box,line } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";

const {field,grass,point,frame,word,flower,fieldView}=daisySurvey();
const ink="#123b36",cream="#fff7d4",gold="#ffcb64",mint="#aaf3e4";
const first=field.every(3,0),second=field.every(3,1),all=field.count();
function note(ctx,s,color=gold){
  box(ctx,47,322,666,63,ink,13,cream);
  word(ctx,s,380,354,{size:35,color,max:642});
}
function macro({ctx,m,index}){
  ctx.drawImage(grass,0,0,760,400);
  const a=m.range(.1,5.6),b=m.range(7.4,11.8);
  const x=380-164*b;
  dot(ctx,x-8,161,96+11*a,"#1223186d");
  bloom(ctx,x,162,145,{n:12,open:.43+.57*a,rotation:.1+.22*a});
  group(ctx,{opacity:b},()=>{
    flower(ctx,458,101,63,.5);flower(ctx,623,123,84,.18);flower(ctx,495,241,61,.03);
  });
  note(ctx,index?"Heute   ·   offene Blütenköpfe":"Was genau zählen wir heute?");
}
function population({ctx,m,index}){
  const grid=m.range(1.03,4.87);
  fieldView(ctx,{grid});
  if(index)group(ctx,{opacity:m.range(8.15,10.05)},()=>frame(ctx,...point(4,0)));
}
const move=track([0,point(0,0)],[1.68,point(0,0)],[4.42,point(3,0)],
  [5.67,point(3,0)],[7.68,point(0,1)],[9.24,point(3,1)],[10.89,point(0,2)],[12.47,point(3,2)]);
function sample({ctx,m,index}){
  const n=[1,4.42,7.68,9.24,10.89,12.47].filter(t=>t<=m.t).length;
  fieldView(ctx,{selected:first.sample.slice(0,n),dim:.35,show:index===2?first.sample:[]});
  if(index!==2)frame(ctx,...m.at(move));
}
function border({ctx,m,index}){
  ctx.drawImage(grass,0,0,760,400);
  const scale=242,left=380-scale,y=60;
  const a=m.range(2,3.8),b=m.range(7.13,9.32);
  for(let i=0;i<2;i++){
    const x=left+i*scale;
    frame(ctx,x,y,scale,{color:i?gold:cream});
    word(ctx,i?"B4":"B3",x+scale/2,30,{size:33,color:i?gold:cream});
  }
  group(ctx,{opacity:b},()=>box(ctx,384,y+4,scale-8,scale-8,"#ffcf6445"));
  for(let i=0;i<2;i++){
    const plot=field.plots[8+i];
    for(const head of plot.heads){
      const x=left+scale*(head.x-2),v=y+scale*(head.y-1);
      flower(ctx,x,v,35,head.x);
    }
  }
  group(ctx,{opacity:a},()=>{
    line(ctx,[[380,y],[380,y+scale]],ink,4.7,[5,6]);
    dot(ctx,380,181,6,cream,ink,2.4);
  });
  if(index===2)for(let i=0;i<2;i++){
    const plot=field.plots[8+i];
    group(ctx,{opacity:m.stagger(i,2.4,15,.8)},()=>{
      const x=i?680:80;
      dot(ctx,x,181,33,ink,i?gold:cream,3.6);
      word(ctx,String(plot.heads.length),x,181,{size:42});
    });
  }
  note(ctx,["Die Mitte liegt genau auf der Linie.","Hier gilt das Feld rechts der Linie.","B3 hat einen Kopf. B4 hat drei."][index]);
}
function result({ctx,index,beat}){
  const set=[first,first,second,all,all][index];
  if(index===1){
    ctx.drawImage(grass,0,0,760,400);
    const t=beat.range(1.43,5.55);
    for(let i=0;i<6;i++)frame(ctx,54+112*i,131,92);
    for(let i=0;i<12;i++){
      const tx=81+112*Math.floor(i/2)+38*(i%2),ty=177;
      const x=89+53*i;
      flower(ctx,x+(tx-x)*t,64+(ty-64)*t+15*Math.sin(Math.PI*t)*((i%3)-1),19-.7*t,.21*i);
    }
    note(ctx,"Zwölf Köpfe, sechs gleich große Felder");
    return;
  }
  const shown=index===4?1:beat.range(.2,1.58);
  if(shown<1)fieldView(ctx,{selected:index<3?set.sample:[],dim:.58});
  group(ctx,{opacity:shown},()=>fieldView(ctx,{selected:index<3?set.sample:[],show:set.sample,dim:.58}));
}
sequence([
  {paint:macro,paper:"night",lines:[
    [0,"Ein Gänseblümchen öffnet sich. Wir zählen jeden offenen Blütenkopf einmal. Eine Pflanze kann mehrere tragen."],
    [7,"Wie viele offene Köpfe stehen heute im Schnitt auf einem Quadratmeter dieser Wiese? Das ist unsere Frage."]
  ]},
  {paint:population,paper:"night",lines:[
    [14,"Die ganze Wiese besteht aus 18 Feldern von je einem Quadratmeter. Alle 18 zusammen sind unsere Grundgesamtheit."],
    [22,"Für jedes Feld interessiert uns die Anzahl offener Köpfe. Das ist unser Merkmal. In A5 hat es den Wert neun."]
  ]},
  {paint:sample,paper:"night",lines:[
    [29,"Wir schaffen heute nur sechs Felder. Ein Los hat A1 als Start bestimmt. Dann nehmen wir jedes dritte Feld."],
    [36,"Nach A4 folgt B1. Wir versetzen denselben Rahmen in jeder Reihe genau nach Plan. Ein leeres Feld bleibt dabei."],
    [44,"Unsere sechs goldenen Felder bilden die Stichprobe. Wir haben sie ausgewählt, bevor wir die Blüten gezählt haben."]
  ]},
  {paint:border,paper:"night",lines:[
    [51,"Und dieser Kopf zwischen B3 und B4? Die Mitte liegt genau auf dem Rand. Würden ihn beide Gruppen zählen?"],
    [58,"Auf inneren Linien gilt unsere feste Regel. Bei senkrechten Linien zählt der Kopf rechts, bei waagerechten unten."],
    [66,"Links bleibt ein Kopf, rechts sind es drei. So geht an der Linie keiner verloren und keiner zählt doppelt."]
  ]},
  {paint:result,paper:"night",lines:[
    [73,"Auf den sechs Feldern stehen drei, null, zwei, drei, zwei und zwei Köpfe. Das sind zusammen zwölf.","3 + 0 + 2 + 3 + 2 + 2 = 12"],
    [80,"Wir verteilen die zwölf gedanklich gleich auf sechs Felder. In unserer Stichprobe sind das zwei Köpfe je Quadratmeter.","12 : 6 = 2"],
    [88,"Hätten wir A2 gezogen, kämen wir auf 24 Köpfe in sechs Feldern. Das wären vier pro Quadratmeter.","24 : 6 = 4"],
    [96,"Am gleichen Tag zählt eine zweite Gruppe alle 18 Felder aus. Auf der ganzen Wiese stehen 54 Köpfe. Im Schnitt sind es drei.","54 : 18 = 3"],
    [104,"Auch eine gut geplante Stichprobe kann abweichen. Sag deshalb immer dazu, welche Felder du gezählt hast."]
  ]}
],{cover:40});
