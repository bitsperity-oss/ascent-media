import { sequence } from "../../shared/math/stage/sequence.js";
import { beaker,strip } from "../../shared/math/view/amount.js";
import { fraction } from "../../shared/math/view/algebra.js";
import { line,arrow,label,group,brace,box,dot } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const face={face:"Fraunces",size:32};
function unit({ctx,p,m}){
  const first=m.range(1,6), second=m.range(9,14);
  const vessel={y:348,w:160,unit:221,capacity:1.35,parts:1};
  const left=219,right=540;
  const a=beaker(ctx,p,{...vessel,x:left,volume:first});
  // The shared level ends at the glass walls. Leave both outer scales clear.
  const guide=mix(left,right,m.range(7,10))+vessel.w/2;
  line(ctx,[[left-vessel.w/2,a(1)],[guide,a(1)]],p.ink,2,[7,6]);
  group(ctx,{opacity:m.range(7,10)},()=>{
    const b=beaker(ctx,p,{...vessel,x:right,
      volume:second*(1-.5*m.range(18,21)),markers:[0,1],tickRight:true,refine:4,reveal:m.range(22,25)});
    const k=m.range(24,27);
    for(let i=1;i<=4;i++)group(ctx,{opacity:k},()=>{
      label(ctx,i,right,b((i-.5)/4),{size:25,color:p.ink});
    });
  });
  group(ctx,{opacity:m.range(27,30)},()=>{
    label(ctx,"2 von 4",right,55,{...face,color:p.mark});
  });
}
function stripes({ctx,p,m}){
  const a=m.range(.1,4),b=m.range(8,12), k=m.range(16,21);
  const first=strip(ctx,p,{y:80,parts:3,fine:12,reveal:m.range(25,29),amount:a/3});
  strip(ctx,p,{y:226,parts:4,fine:12,reveal:m.range(33,37),amount:b/4,paint:p.mark});
  for(const [x,text] of [[77,"0"],[677,"1 l"]]){
    line(ctx,[[x,60],[x,308]],p.ink,2,[6,6]);
    label(ctx,text,x,34,{size:31,color:p.ink});
  }
  for(const [y,n,d,at] of [[111,1,3,4],[257,1,4,12]]){
    group(ctx,{opacity:m.range(at,at+1)},()=>{
      fraction(ctx,n,d,34,y,p,25);
    });
  }
  const u=first(1/4),v=first(1/3);
  group(ctx,{opacity:k},()=>{
    line(ctx,[[u,147],[u,220]],p.mark,2.4,[4,6]);
    line(ctx,[[v,147],[v,220]],p.other,2.4,[4,6]);
    box(ctx,u,164,v-u,33,p.glow,2,p.ink);
    label(ctx,m.t<40?"?":"1/12 l",v+69,182,{...face,color:p.ink});
  });
  for(const [at,n,y] of [[26,4,111],[34,3,257]])for(let i=0;i<n;i++){
    group(ctx,{opacity:m.stagger(i,.6,at,.7)},()=>{
      label(ctx,i+1,102+50*i,y,{size:27,color:p.paper});
    });
  }
  group(ctx,{opacity:m.range(41,44)},()=>{
    brace(ctx,77,677,313,22,p.ink);
    label(ctx,"12 gleiche Teile",377,365,{...face,color:p.ink});
  });
}
function equivalent({ctx,p,m,index,beat}){
  const n=index<2?3:4, factor=12/n;
  const u=beat.range(.6,3.8);
  const fine=index%2?1-u:u;
  strip(ctx,p,{x:80,unit:600,y:105,height:97,amount:1/n,parts:n,fine:12,reveal:fine});
  brace(ctx,80,80+600/n,92,-21,p.mark,3);
  label(ctx,"1/"+n+" l",80+300/n,39,{...face,color:p.ink});
  const divide=index%2===1;
  const mark=divide?"÷":"·";
  const a=divide?factor:1,b=divide?12:n;
  const c=divide?1:factor,d=divide?n:12;
  fraction(ctx,a,b,167,299,p,34);
  line(ctx,[[228,263],[380,263]],p.grid,2);
  line(ctx,[[228,335],[380,335]],p.grid,2);
  label(ctx,mark+" "+factor,305,247,{size:25,color:p.mark});
  label(ctx,mark+" "+factor,305,358,{size:25,color:p.mark});
  arrow(ctx,[224,300],[227+163*u,300],p.mark,3);
  group(ctx,{opacity:u},()=>fraction(ctx,c,d,459,300,p,34));
  label(ctx,divide?"kürzen":"erweitern",613,300,{...face,color:p.other});
}
function more({ctx,p,m}){
  const n=[1,6,11,16,24].reduce((sum,t)=>sum+m.range(t,t+3),0);
  const h=beaker(ctx,p,{x:201,y:353,w:151,unit:210,parts:4,volume:n/4});
  for(let i=1;i<=5;i++){
    const u=h(i/4);
    group(ctx,{opacity:m.range(12+i,13+i)},()=>{
      line(ctx,[[281,u],[364,u]],p.ink,2,[6,5]);
      fraction(ctx,i,4,396,u,p,21);
    });
  }
  group(ctx,{opacity:m.range(20,23)},()=>{
    brace(ctx,135,267,138,-10,p.mark,3);
    label(ctx,"4/4 l = 1 l",580,144,{...face,color:p.ink});
  });
  group(ctx,{opacity:m.range(28,30)},()=>{
    label(ctx,"5/4 l",580,90,{...face,color:p.mark});
    arrow(ctx,[535,126],[535,108],p.mark,2);
    label(ctx,"1 l + ¼ l",580,260,{...face,size:37,color:p.mark});
    label(ctx,"1,25 l",580,318,{...face,size:37,color:p.ink});
  });
}
function axis({ctx,p,m}){
  const f=m.range(.6,4);
  const pos=strip(ctx,p,{x:60,y:120,unit:320,height:59,wholes:2,parts:4,amount:1.25});
  for(let i=0;i<3;i++)label(ctx,i+" l",pos(i),79,{...face,color:p.ink});
  const y=mix(180,275,f);
  arrow(ctx,[60,y],[723,y],p.ink,3);
  for(let i=0;i<=8;i++){
    const x=pos(i/4);
    line(ctx,[[x,y-12],[x,y+12]],p.ink,2);
    if(i%4===0)label(ctx,i/4,x,y+44,{size:32,color:p.ink});
  }
  const k=m.range(7,15);
  line(ctx,[[pos(1.25),179],[pos(1.25),y]],p.mark,2,[6,6]);
  dot(ctx,pos(1.25),y,10,p.mark);
  for(let i=0;i<5;i++){
    const z=m.stagger(i,1.15,7,.8),x=pos(i/4);
    group(ctx,{opacity:z},()=>arrow(ctx,[x,226],[x+80*z,226],p.mark,3));
  }
  group(ctx,{opacity:k},()=>fraction(ctx,5,4,pos(1.25),335,p,31));
}
function combine({ctx,p,m}){
  const dx=m.range(5,9),dy=m.range(10,14);
  strip(ctx,p,{y:86,parts:3,amount:1/3,fine:12,reveal:m.range(2,5)});
  strip(ctx,p,{y:223,parts:4,amount:0,fine:12,reveal:m.range(2,5)});
  const x=77+200*dx,y=223-137*dy;
  for(let i=0;i<3;i++){
    box(ctx,x+i*50,y,50,62,p.mark,1,p.paper);
    if(dy===1)label(ctx,5+i,x+i*50+25,y+31,{size:26,color:p.paper});
  }
  if(m.t>5)for(let i=0;i<4;i++)label(ctx,i+1,102+i*50,117,{size:26,color:p.paper});
  label(ctx,"1 l",677,49,{...face,color:p.ink});
  group(ctx,{opacity:m.range(14,17)},()=>{
    brace(ctx,77,427,165,22,p.ink,3);
    label(ctx,"7 von 12",253,204,{...face,color:p.ink});
  });
}

sequence([
  {paint:unit,paper:"tide",lines:[
    [0,"Im Messglas steigt die Wasserlinie. Sobald sie die feste Marke erreicht, haben wir genau einen Liter.","1 l"],
    [7,"Daneben steht ein zweites Glas mit derselben Form. Beide sind innen gerade und gleich breit. Wo steht das Wasser bei einem Liter?"],
    [16,"Gleiche Füllhöhen bedeuten hier gleiche Mengen. Nimm aus dem zweiten Glas genau die Hälfte heraus."],
    [23,"Teile die Strecke von null bis zum Literstrich in vier gleich lange Stücke. Zwei davon reichen bis zur Hälfte.","2/4 l = 1/2 l"]
  ]},
  {paint:stripes,paper:"linen",lines:[
    [31,"Wir legen die Skala waagerecht. Die ganze Länge bedeutet immer noch einen Liter. Die obere Skala hat drei gleiche Abschnitte.","Ein Drittelliter"],
    [39,"Teile unten denselben Liter in vier gleiche Abschnitte. Der Nenner nennt die Anzahl der gleich großen Teile des Ganzen.","Ein Viertelliter"],
    [47,"Je mehr gleiche Teile wir aus demselben Liter machen, desto kleiner ist ein einzelner Teil. Wie viel liegt zwischen den beiden Marken?","1/3 l > 1/4 l"],
    [56,"Teile jedes Drittel noch einmal in vier. Es entstehen zwölf Abschnitte. Vier davon reichen bis zur ursprünglichen Drittelmarke.","1/3 = 4/12"],
    [64,"Teile jetzt jedes Viertel in drei. Wieder entstehen zwölf gleich lange Abschnitte. Diesmal sind drei gefüllt.","1/4 = 3/12"],
    [72,"Der Unterschied ist jetzt genau ein gemeinsamer Abschnitt. Du misst ihn mit demselben Maßstab wie beide Mengen.","4/12 l − 3/12 l = 1/12 l"]
  ]},
  {paint:equivalent,paper:"meadow",lines:[
    [81,"Aus jedem Teil werden vier Teile. Deshalb vervierfachen sich sowohl die Anzahl der markierten Teile als auch die aller Teile.","1/3 = (1 · 4)/(3 · 4) = 4/12"],
    [91,"Bündelst du je vier Zwölftel wieder zusammen, teilst du beide Zahlen durch vier. Das heißt kürzen.","4/12 = 1/3"],
    [100,"Beim Viertel brauchst du drei kleine Teile für einen alten Teil. Die Länge bleibt gleich. Nur die Zählweise wechselt.","1/4 = (1 · 3)/(4 · 3) = 3/12"],
    [110,"Rückwärts wird aus drei Zwölfteln wieder ein Viertel. Beim Kürzen teilst du Zähler und Nenner durch denselben gemeinsamen Teiler.","3/12 = 1/4"]
  ]},
  {paint:more,paper:"tide",lines:[
    [120,"Das Messglas reicht über den Literstrich hinaus. Zähle diesmal in Viertellitern."],
    [130,"Ein Viertel, zwei Viertel, drei Viertel. Welche Zahl steht am Literstrich?"],
    [140,"Der Nenner gibt die Einteilung an. Der Zähler zählt die Schritte.","4/4 = 1"],
    [145,"Gehe noch einen Schritt. Der Nenner bleibt vier. Die Größe eines einzelnen Schritts hat sich nicht geändert.","5/4 l"],
    [152,"Fünf Viertel sind ein ganzer Liter und ein Viertelliter. Ein Bruch kann größer als eins sein.","5/4 l = 1,25 l"]
  ]},
  {paint:axis,paper:"linen",lines:[
    [160,"Die Strecke reicht von 0 bis 2. Die Länge von 0 bis 1 bleibt unsere Einheit."],
    [167,"Gehe von null aus fünf Viertelschritte. Du landest rechts von eins. Bis zur Zwei fehlen noch drei Viertel.","5/4 + 3/4 = 2"],
    [176,"Die Skala zeigt die Zahl. Erst die Angabe Liter macht daraus eine Flüssigkeitsmenge. Mit Metern könnte dieselbe Zahl eine Länge beschreiben."]
  ]},
  {paint:combine,paper:"meadow",lines:[
    [185,"Zum Schluss kommen beide Mengen in ein Gefäß. Ein Drittel und ein Viertel. Du brauchst wieder gleich große Teile.","1/3 l + 1/4 l"],
    [193,"Jeder gefüllte Abschnitt ist jetzt ein Zwölftel. Schiebe die drei Abschnitte direkt hinter die vier anderen."],
    [201,"Vier plus drei ergibt sieben Teile. Der Nenner bleibt zwölf, denn wir zählen immer noch Zwölftel.","4/12 l + 3/12 l = 7/12 l"],
    [208,"Ein Drittel ist mehr als ein Viertel. Die Summe muss über einem halben Liter liegen. Passt das?","7/12 l > 1/2 l"]
  ]}
],{cover:75});
