import { sequence } from "../../shared/math/stage/sequence.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { bean } from "../../shared/math/material/bean.js";
import { sleeve,pocket,caseOfSeeds } from "../../shared/math/material/seed-packet.js";
import { seedShelf,placeX,stockTiles,looseSpot,looseSeeds,packets,transferTen,transferCase } from "../../shared/math/scenes/seed-inventory.js";
import { stock,places,exchange } from "../../shared/math/models/place-value.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const start=places(98,10,3),ten=[start[0]+2,start[1],0];
const bag=exchange(ten,0),hundred=exchange(bag,1);
const home=[3,0,1];
const table=forestTable(),shelf=seedShelf();
const ink="#163e35",accent="#87360e";
function samePile({ctx,m}){
  table(ctx);
  box(ctx,85,40,579,328,"#35170b66",21);
  box(ctx,78,33,579,328,"#fff0c9",21,"#743723");
  const t=m.range(7.2,10.4),end=m.range(10.3,12);
  const x=mix(533,380,end);
  group(ctx,{opacity:1-t},()=>{
    box(ctx,105,58,286,277,"#f0d7a4",15,"#c28e49");
  });
  sleeve(ctx,x,194,296);
  for(let i=0;i<10;i++){
    const [u,v]=pocket(i);
    const fromX=244+64*(i%2-.5),fromY=194+53*(Math.floor(i/2)-2);
    bean(ctx,mix(fromX,x+u*296,t),mix(fromY,194+v*296,t),mix(31,24,t),{id:i+1});
  }
}

function add(ctx,n,arrival){
  const [x,y]=looseSpot(n);
  group(ctx,{opacity:Math.min(1,arrival*5)},()=>{
    bean(ctx,mix(x+58,x,arrival),y-23*4*arrival*(1-arrival),19,{id:n+1});
  });
}

// During an exchange the moving inventory is drawn only once. The two
// affected count labels wait until the packet reaches its destination.
function warehouse({ctx,m}){
  const t=m.t;
  const first=m.range(16.6,17.92),second=m.range(24.6,25.92);
  const wrap=m.range(32.4,37.8),boxUp=m.range(41.45,45.85);
  const added=Array.from({length:3},(_,i)=>m.range(62.95+i*.53,63.90+i*.53));
  const later=added.filter(u=>u===1).length;
  const loose=8+Number(first===1)+Number(second===1);
  const active=t<8?[1]:t<31?[0]:t<40?[0,1]:t<48?[1,2]:t<54?[2]:t<61?[0,1]:
    t<70?[0]:[1];
  const counts=wrap<1?[loose,9,null]:boxUp<1?bag:[later,hundred[1],hundred[2]];
  const moving=(wrap>0&&wrap<1)||(boxUp>0&&boxUp<1);
  shelf(ctx,counts,{active,moving,names:t<54?undefined:["Einer","Zehner","Hunderter"]});
  if(wrap<1){
    packets(ctx,start[1]);
    if(wrap===0){
      looseSeeds(ctx,8);
      add(ctx,8,first);add(ctx,9,second);
    }else transferTen(ctx,wrap);
  }else if(boxUp<1)transferCase(ctx,boxUp);
  else{
    caseOfSeeds(ctx,placeX(2),188,180);
    for(const [i,t] of added.entries())add(ctx,i,t);
  }
}

function ledger({ctx,m}){
  table(ctx);
  const rows=[stock(home),13,130];
  for(let i=0;i<3;i++){
    const amount=rows[i],y=86+i*113;
    const show=i===0?1:m.range(i===1?.37:14.2,i===1?1.67:15.5);
    group(ctx,{opacity:show,x:(1-show)*42},()=>{
      box(ctx,79,y-53,602,105,"#4f2c0f7a",12);
      box(ctx,75,y-55,602,104,"#fff4d8",12,"#986437");
      stockTiles(ctx,places(amount,10,3),{x:266,y:y-3,size:.665});
      line(ctx,[[435,y-36],[435,y+31]],"#68462685",2);
      label(ctx,amount,551,y-5,{size:60,weight:580,color:i===0?accent:ink,max:178});
    });
  }
}

sequence([
  {paint:samePile,paper:"clay",lines:[
    [0,"Vor uns liegen zwei Reihen mit je fünf Bohnen. Eine leere Tüte liegt bereit."],
    [7,"Alle zehn passen hinein. Beim Packen ist keine Bohne dazugekommen.","1 Tüte = 10 Bohnen"]
  ]},
  {paint:warehouse,paper:"linen",lines:[
    [15,"Im Lager liegen schon neun volle Tüten. In jeder stecken zehn Bohnen. Das sind zusammen neunzig.","9 · 10 = 90"],
    [23,"Rechts liegen acht einzelne Bohnen. Mit denen sind wir bei achtundneunzig.","90 + 8 = 98"],
    [30,"Eine neue Bohne rollt dazu. Jetzt liegen rechts neun einzelne. Für eine volle Tüte fehlt noch eine.","98 + 1 = 99"],
    [38,"Hier kommt sie. Jetzt liegen zehn einzelne Bohnen rechts. Genau genug für eine Tüte.","99 + 1 = 100"],
    [46,"Die zehn einzelnen wandern in ihre Tüte. Rechts bleibt nichts liegen. In der Mitte stehen jetzt zehn Tüten.","10 Tüten mit je 10 Bohnen"],
    [55,"Zehn volle Tüten passen in einen Karton. Die ganze Ernte steht jetzt links.","10 · 10 = 100"],
    [63,"Der Karton enthält hundert Bohnen. Daneben steht keine lose Tüte. Auch einzeln liegt keine Bohne mehr da."],
    [69,"Wir schreiben für jeden Platz eine Ziffer. Links steht die 1 für den Hunderter. Die zwei leeren Plätze bekommen je eine Null.","1 Hunderter + 0 Zehner + 0 Einer"],
    [77,"Drei Bohnen kommen noch dazu. Sie bleiben einzeln. Für eine weitere Tüte reichen sie nicht.","100 + 3 = 103"],
    [85,"In der Mitte steht die Null. Sie sagt uns, dass neben dem Karton keine volle Tüte steht.","1 · 100 + 0 · 10 + 3 · 1 = 103"]
  ]},
  {paint:ledger,paper:"meadow",lines:[
    [95,"Oben liegt ein Karton. Unten steht nach dem Wegwischen nur noch 13. Da zählt die 1 eine einzige Tüte.","13 = 10 + 3"],
    [102,"Im Karton sind zehn Tüten. Bleibt nur eine, fehlen neun Tüten mit je zehn Bohnen.","103 − 13 = 90"],
    [109,"Ganz unten steht die Null am Ende. Jetzt zählt die 3 ganze Tüten statt einzelner Bohnen.","130 = 100 + 30"],
    [117,"Der Platz einer Ziffer bestimmt ihren Wert. Vom rechten Platz aus ist jeder nächste nach links zehnmal so viel wert."],
    [125,"Für unsere Ernte passt die oberste Zeile. Ein Karton, keine zusätzliche Tüte, drei einzelne Bohnen.","103 Bohnen"]
  ]}
],{cover:83});
