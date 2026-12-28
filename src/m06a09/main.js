import { sequence } from "../../shared/math/stage/sequence.js";
import { stackSquare } from "../../shared/math/scenes/stack-square.js";
import { factors } from "../../shared/math/view/powers.js";
import { notation,pow,tint } from "../../shared/math/view/notation.js";
import { mix } from "../../shared/math/core/numbers.js";
import { layer } from "../../shared/math/view/surface.js";
import { label,group } from "../../shared/math/view/draw.js";

function card(ctx,p,n,k,value){
  notation(ctx,p,pow(tint(n,p.other),tint(k,p.mark)),579,89,{size:79,width:300});
  factors(ctx,p,n,k,{x:579,y:203,space:86,color:()=>p.other});
  label(ctx,"= "+value,579,313,{size:50,color:p.ink,face:"Fraunces"});
}
function three({ctx,p,m}){
  const t=m.t;
  const rows=1+m.range(8.6,9.25)+m.range(20.6,21.36);
  const tilt=m.range(46.3,53.8);
  const layers=1+m.range(57.7,59.7)+m.range(61.2,63.2);
  stackSquare(ctx,{rows,layers,unit:mix(90,60,tilt),pitch:mix(Math.PI/2,.47,tilt),
    yaw:-.63*tilt-.18*m.range(70,84),highlight:t<46?0:t<68?-1:t<75?2:0,
    lift:.72,center:[208,201]});
  if(t<26){
    const text=rows<2?"3":rows<3?"3 + 3":"3 + 3 + 3";
    const k=Math.floor(rows);
    label(ctx,text,576,142,{size:48,color:p.ink,face:"Fraunces"});
    if(k>1)label(ctx,k+" · 3 = "+k*3,576,243,{size:49,color:p.other,face:"Fraunces"});
  }else if(t<57)card(ctx,p,3,2,9);
  else if(layers===3)card(ctx,p,3,3,27);
  else label(ctx,"je 9",577,192,{size:55,color:p.ink,face:"Fraunces"});
}
const thousand=layer(340,340,ctx=>stackSquare(ctx,{n:10,layers:10,unit:18.3,pitch:.47,
  yaw:-.7,highlight:9,center:[170,170]}),1.7);
function ten({ctx,p,m}){
  if(m.t>=26){
    const small=m.range(26,27.7);
    for(let i=0;i<10;i++){
      const size=i?124:mix(340,124,small);
      const x=mix(207,87+146*(i%5),small),y=mix(201,86+137*Math.floor(i/5),small);
      group(ctx,{opacity:i?m.stagger(i,.32,27.6,.41):1},()=>ctx.drawImage(thousand,x-size/2,y-size/2,size,size));
    }
    const done=m.t>31;
    if(small===1)notation(ctx,p,done?[10,"·","1 000","=",pow(10,4)]:["je","1 000"],380,344,{size:44});
    return;
  }
  const tilt=m.range(12.7,16.3),layers=1+9*m.range(17.2,22.4);
  const rows=1+9*m.range(7,10.6);
  stackSquare(ctx,{n:10,rows,layers,unit:mix(30,18.3,tilt),pitch:mix(Math.PI/2,.47,tilt),
    yaw:-.7*tilt,highlight:layers===10?9:0,center:[207,201]});
  if(rows===1)card(ctx,p,10,1,10);
  else if(rows<10)label(ctx,"je 10",577,192,{size:48,color:p.ink,face:"Fraunces"});
  else if(layers===1)card(ctx,p,10,2,100);
  else if(layers===10)card(ctx,p,10,3,"1 000");
  else label(ctx,"je 100",577,192,{size:48,color:p.ink,face:"Fraunces"});
}

sequence([
  {paint:three,paper:"meadow",lines:[
    [0,"Im Setzkasten liegen drei Würfel nebeneinander. Was ändert sich, wenn wir die Drei zweimal nehmen?"],
    [8,"Eine zweite Reihe kommt dazu. Wir addieren zwei gleiche Zahlen, also zweimal drei.","3 + 3 = 2 · 3 = 6"],
    [16,"Für ein Quadrat mit drei Steinen an jeder Seite fehlt eine Reihe. Erst mit ihr haben wir dreimal drei Steine.","3 + 3 + 3 = 3 · 3"],
    [26,"Für das Produkt aus zwei gleichen Faktoren gibt es eine kurze Schreibweise. Drei hoch zwei. Das ergibt neun.","3² = 3 · 3 = 9"],
    [34,"Die große 3 ist die Basis. Die kleine 2 heißt Exponent. Sie zählt, wie oft die Basis als Faktor in der Rechnung steht."],
    [42,"Drei hoch zwei ist also etwas anderes als zweimal drei. Und weil die neun Steine ein Quadrat füllen, sagen wir auch „drei zum Quadrat“."],
    [50,"Von der Seite siehst du die Höhe. Wie viele Schichten braucht ein Würfel, der drei Steine hoch ist?"],
    [57,"Zur ersten Schicht kommen zwei dazu. Jede hat neun Plätze. Auch die Steine im Inneren zählen mit.","3 · 9 = 27"],
    [66,"Nun steht die 3 dreimal als Faktor da. Drei hoch drei nennen wir die dritte Potenz von drei.","3³ = 3 · 3 · 3 = 27"],
    [76,"Drei gleiche Faktoren brauchen nur zwei Malpunkte. Der Exponent zählt die Faktoren. Einer gehört zu jeder Richtung im Würfel."]
  ]},
  {paint:ten,paper:"linen",lines:[
    [87,"Kennst du diese Reihe? Zehn Einer ergeben einen Zehner. Eine einzige 10 als Faktor schreiben wir zehn hoch eins.","10¹ = 10"],
    [94,"Zehn solche Reihen bilden ein Quadrat mit hundert Plätzen. Die 10 kommt zweimal als Faktor vor.","10² = 10 · 10 = 100"],
    [103,"Wir stapeln zehn dieser Platten. Nun zählt der ganze Würfel tausend kleine Steine.","10³ = 10 · 10 · 10 = 1 000"],
    [113,"Zehn Tausenderwürfel zusammen. Jeder weitere Faktor 10 führt zum nächsten Stellenwert.","10⁴ = 10 · 1 000 = 10 000"]
  ]}
],{cover:27});
