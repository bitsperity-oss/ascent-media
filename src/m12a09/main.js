import { sequence } from "../../shared/math/stage/sequence.js";
import { mix,random } from "../../shared/math/core/numbers.js";
import { W,H,X0,X1,Y,board,brook,frog,crossing,hopsNeeded,group,line,polygon,dot,box,label,glow } from "./pond.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc",rose="#ff9a7d",dim="#5f7f86";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
function jumping({ctx,m}){
  ctx.drawImage(brook,0,0,W,H);
  const second=m.t>=11,t=second?m.t-12:m.t-2.5,hops=second?[.71,.47]:[.42,.25,.18,.3];
  const y=426;for(const [a,b] of [[X0,350],[530,X1]])line(ctx,[[a,y],[b,y]],cream,3);for(const x of [X0,X1])line(ctx,[[x,y-11],[x,y+11]],cream,3);text(ctx,"1 Meter",440,y,{size:40});
  if(crossing(ctx,hops,t))text(ctx,hops.length+" Sprünge",330,82,{color:gold,size:58,face:"Fraunces"});
}
const COUNT=10000,average=(()=>{const r=random(12),list=[];let sum=0;for(let i=1;i<=COUNT;i++){sum+=hopsNeeded(r);list.push(sum/i);}return list;})();
const gx=n=>mix(118,812,Math.log10(n)/4),gy=v=>mix(372,58,(v-2)/2);
function settle({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  line(ctx,[[118,58],[118,372],[826,372]],cream,3);
  for(const v of [2,3,4]){line(ctx,[[109,gy(v)],[127,gy(v)]],cream,3);text(ctx,String(v),84,gy(v),{size:36});}
  for(const n of [1,10,100,1000,10000]){line(ctx,[[gx(n),363],[gx(n),381]],cream,3);text(ctx,n.toLocaleString("de-DE"),Math.min(gx(n),790),408,{size:34});}
  text(ctx,"Frösche",470,444,{size:34,color:sea});
  const u=m.range(1.5,14,t=>t),end=10**(4*u),p=[];
  const e=m.range(13,14.5);if(e>0)group(ctx,{opacity:e},()=>{line(ctx,[[118,gy(Math.E)],[826,gy(Math.E)]],gold,4,[12,9]);text(ctx,"e ≈ 2,718",700,gy(Math.E)-42,{color:gold,size:52,face:"Fraunces"});});
  let last=-9;for(let n=1;n<=end;n++){const x=gx(n);if(x-last>1.6||n<40){p.push([x,gy(average[n-1])]);last=x;}}
  if(p.length>1)line(ctx,p,sea,5);const [x,y]=p.at(-1);frog(ctx,x,y-2,.8,0);
}
const pairs=(()=>{const r=random(77);return Array.from({length:300},()=>[r(),r()]);})();
const S=318,Q=[82,372],sq=(x,y)=>[Q[0]+x*S,Q[1]-y*S];
const C=[596,300],cube=(x,y,z)=>[C[0]+x*190-z*78,C[1]-y*190+z*66];
function why({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const half=m.range(11.5,13),body=m.range(20.5,22.5),side=mix(180,0,m.range(19.5,21));
  group(ctx,{x:side},()=>{
    if(half>0)group(ctx,{opacity:half},()=>polygon(ctx,[sq(0,0),sq(1,0),sq(0,1)],"#ffd36b3d"));
    const n=m.range(3,10,t=>t)*300;pairs.forEach(([a,b],i)=>{if(i<n)dot(ctx,...sq(a,b),4.6,half>.5?(a+b<1?gold:dim):sea);});
    polygon(ctx,[sq(0,0),sq(1,0),sq(1,1),sq(0,1)],null,cream,4);
    if(half>0)group(ctx,{opacity:half},()=>{line(ctx,[sq(1,0),sq(0,1)],gold,6);text(ctx,"1/2",...sq(.29,.27),{size:64,color:gold,face:"Fraunces"});});
    text(ctx,"1. Sprung",Q[0]+S/2,Q[1]+38,{size:36});group(ctx,{x:Q[0]-34,y:Q[1]-S/2,angle:-Math.PI/2},()=>text(ctx,"2. Sprung",0,0,{size:36}));
  });
  if(body>0)group(ctx,{opacity:body},()=>{
    const E=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]].map(p=>cube(...p)),grow=m.range(22.5,24.5);
    for(const [a,b] of [[0,1],[0,3],[0,4]])line(ctx,[E[a],E[b]],"#fff3cf88",3,[8,8]);
    if(grow>0){const o=E[0],[x,y,z]=[E[1],E[3],E[4]].map(p=>[mix(o[0],p[0],grow),mix(o[1],p[1],grow)]);polygon(ctx,[o,y,z],"#ffd36b88");polygon(ctx,[o,x,z],"#ffd36b55");polygon(ctx,[x,y,z],"#ffd36b77",gold,5);}
    for(const [a,b] of [[1,2],[2,3],[4,5],[5,6],[6,7],[7,4],[1,5],[2,6],[3,7]])line(ctx,[E[a],E[b]],cream,4);
    group(ctx,{opacity:m.range(24,25)},()=>text(ctx,"1/6",800,400,{size:64,color:gold,face:"Fraunces"}));
  });
}
const share=[1,1,1/2,1/6,1/24,1/120],names=["alle","alle","die Hälfte","ein Sechstel"],hue=["#6cc04f","#4fae8a","#4f9ec0","#8b86d6","#d987b8","#ff9a7d"],U=286,L=46;
function sum({ctx,m}){
  ctx.drawImage(board,0,0,W,H);const go=m.range(12.5,15);let x=0;
  share.forEach((v,i)=>{
    const o=m.range(1+i*1.9,2+i*1.9),y=mix(66+i*70,300,go),px=mix(L,L+x*U,go);x+=v;
    if(i>3&&go<=0)return;group(ctx,{opacity:i>3?go:o},()=>{
      box(ctx,px,y,Math.max(3,v*U-3),34,hue[i],6);const n=Math.round(v*8);for(let k=0;k<n;k++)frog(ctx,px+(k+.5)*U/8,y+2,.56,0);
      if(go<1&&i<4)group(ctx,{opacity:1-go},()=>text(ctx,(i+1)+". Sprung: "+names[i],L+U+36,y+8,{align:"left",size:40}));
      if(go>0&&i<4)group(ctx,{opacity:go},()=>text(ctx,["1","1","1/2","1/6"][i],px+v*U/2,y+66,{size:i===3?34:42}));
    });
  });
  const e=m.range(15,16.5);if(e>0)group(ctx,{opacity:e},()=>{const r=L+Math.E*U;for(const q of [L,r])line(ctx,[[q,164],[q,344]],gold,4);line(ctx,[[L,178],[r,178]],gold,5);text(ctx,"e = 2,718…",(L+r)/2,116,{size:76,color:gold,face:"Fraunces"});});
}

sequence([
  {paint:jumping,paper:"night",width:W,height:H,lines:[
    [0,"Ein Bach, einen Meter breit. Der Frosch springt zufällig weit: null bis ein Meter, jede Weite ist gleich wahrscheinlich."],
    [10,"Einmal braucht er vier Sprünge, einmal zwei. Und im Durchschnitt?"]]},
  {paint:settle,paper:"night",width:W,height:H,lines:[
    [18,"Lass zehntausend Frösche über den Bach springen und zähl bei jedem mit."],
    [27,"Der Durchschnitt zappelt erst, dann wird er ruhig. Er landet bei der Zahl e.","e ≈ 2,71828"]]},
  {paint:why,paper:"night",width:W,height:H,lines:[
    [38,"Warum ausgerechnet e? Ein Sprung reicht nie. Trag für viele Frösche den ersten und den zweiten Sprung als Punkt ein."],
    [48.5,"Unter der Schräge reichen beide zusammen nicht ans Ufer. Das ist genau die Hälfte.","x + y < 1"],
    [57.5,"Mit dem dritten Sprung wird aus dem Quadrat ein Würfel. Noch im Bach ist nur eine Ecke: ein Sechstel."]]},
  {paint:sum,paper:"night",width:W,height:H,lines:[
    [68.5,"Jetzt zähl die Sprünge. Den ersten und den zweiten macht jeder, den dritten noch die Hälfte, den vierten ein Sechstel."],
    [80,"Leg alle Anteile aneinander, und du bekommst den Durchschnitt.","1 + 1 + 1/2 + 1/6 + 1/24 + … = e"],
    [89,"Dieselbe Zahl steckt im Wachsen eines Farns. Der Frosch ist ihr einfach entgegengesprungen."]]}
],{cover:5});
