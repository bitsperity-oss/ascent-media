import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { airspace } from "../../shared/math/scenes/airspace.js";
import { tern } from "../../shared/math/material/tern.js";
import { move3,shadow3 } from "../../shared/math/models/space-frame.js";
import { label,box,line,group,dot } from "../../shared/math/view/draw.js";

const lake=airspace(),flights=[
  {A:[-6,-3,2],v:[1.5,.75,0],ink:"#fff2b0"},
  {A:[6,-3,6],v:[-1.5,.75,0],ink:"#ffb18e"}
];
function watch(ctx,t){
  box(ctx,306,12,148,49,"#0c2b32e6",24,"#f1d69b");
  dot(ctx,332,36,13,null,"#f6d692",1.9);
  const a=t*Math.PI/4;
  line(ctx,[[332,36],[332+10*Math.sin(a),36-10*Math.cos(a)]],"#ffebc5",2.4);
  label(ctx,t.toFixed(1).replace(".",",")+" s",395,37,{face:"Fraunces",color:"#fff6d8",size:30});
}
function flight(ctx,t,pitch,birds=1,ruler=0){
  const c=lake(ctx,pitch,t),ground=q=>c.project(shadow3(q,2));
  for(const [i,{A,v,ink}] of flights.entries()){
    const q=move3(A,v,t);
    line(ctx,[ground(A),ground(q)],"#0f302d",5.2);
    line(ctx,[ground(A),ground(q)],ink,3.8,i?[11,7]:[]);
    group(ctx,{opacity:.78},()=>tern(ctx,c,q,v,{phase:t*8.6+1.5*i,shadow:true}));
  }
  if(ruler>0)group(ctx,{opacity:ruler},()=>{
    const [x,bottom]=c.project([0,0,0]);
    const y=z=>c.project([0,0,z])[1];
    line(ctx,[[x+65,bottom],[x+65,y(6)]],"#183330",5);
    line(ctx,[[x+65,bottom],[x+65,y(6)]],"#ffeab0",2.2);
    for(let i=0;i<=6;i++){
      const len=i%2?7:13;
      line(ctx,[[x+65-len,y(i)],[x+65+len,y(i)]],"#fff9cf",3.3);
      if(![0,2,6].includes(i))continue;
      line(ctx,[[x,y(i)],[x+62,y(i)]],"#fff9cf",2,[4,5]);
    }
  });
  group(ctx,{opacity:birds},()=>{
    for(const [i,{A,v,ink}] of flights.entries()){
      const q=move3(A,v,t);
      if(pitch<1.57){
        line(ctx,[c.project(A),c.project(q)],"#152e3bba",6);
        line(ctx,[c.project(A),c.project(q)],ink,3.8,i?[11,7]:[]);
        line(ctx,[c.project(q),ground(q)],"#fff5da",1.9,[5,6]);
      }
      tern(ctx,c,q,v,{phase:t*8.6+1.5*i,dark:!!i});
    }
  });
  if(ruler>0)group(ctx,{opacity:ruler},()=>{
    for(const z of [0,2,6]){
      const [x,y]=c.project([0,0,z]);
      box(ctx,x+89,y-20,91,40,"#113235",11);
      label(ctx,z+" m",x+134,y,{size:27,color:"#fff5d5"});
    }
  });
}
const time=track([0,0],[18,4,linear],[49,4],[65,8,linear]);
const pitch=track([0,Math.PI/2],[22,Math.PI/2],[37,0],[52,0],[64,.5]);
function opening({ctx,m}){
  const t=m.at(time);
  flight(ctx,t,m.at(pitch),m.range(20,25),m.range(35,38)-m.range(46,49));
  watch(ctx,t);
}
function replay({ctx,p,m}){
  const t=4*m.range(0,10,linear);
  for(const i of [0,1]){
    group(ctx,{x:10+375*i,y:105,sx:.48},()=>flight(ctx,t,i?0:Math.PI/2,i));
    label(ctx,i?"Vom Ufer":"Auf dem Wasser",192+i*375,351,{size:31,color:p.ink,face:"Fraunces"});
  }
  watch(ctx,t);
}
sequence([
  {paper:"night",paint:opening,lines:[
    [0,"Senkrechtes Licht fällt auf den See. Von zwei Vögeln sehen wir zuerst nur die Schatten."],
    [8,"Die helle und die gestrichelte Spur wachsen aufeinander zu. Werden die Vögel zusammenstoßen?"],
    [18,"Vier Sekunden. Beide Schatten liegen zur selben Zeit am selben Ort. Wir halten die Szene an.","t = 4 s"],
    [25,"Die Uhr steht still. Wir wandern mit dem Blick vom Himmel hinunter ans Ufer."],
    [37,"Über demselben Punkt fliegt ein Vogel zwei Meter hoch. Der andere fliegt sechs Meter hoch.","z₁ = 2 m   und   z₂ = 6 m"],
    [43,"Die Lücke ist genau vier Meter lang. Die Draufsicht hat diese ganze Richtung verschluckt.","6 m − 2 m = 4 m"],
    [50,"Die Zeit läuft weiter. Die Vögel wechseln die Seiten, jeder auf seiner Höhe."],
    [58,"Jeder Schatten verrät zwei Zahlen. Die Höhe müssen wir am Vogel selbst ablesen.","(x | y | z)  →  (x | y | 0)"]
  ]},
  {paper:"linen",paint:replay,lines:[
    [66,"Noch einmal, mit beiden Ansichten an einer Uhr. Beobachte den Moment, in dem links die Spuren eins werden."],
    [76,"Für einen Zusammenstoß müssen zur selben Zeit alle drei Ortskoordinaten übereinstimmen.","(0 | 0 | 2) ≠ (0 | 0 | 6)"]
  ]}
],{cover:31});
