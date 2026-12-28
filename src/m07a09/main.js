import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,label,polygon } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { landscape,pine } from "../../shared/math/material/valley.js";
import { bark } from "../../shared/math/material/bark.js";
import { pebble } from "../../shared/math/material/stone.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random,mix } from "../../shared/math/core/numbers.js";
import { cicada,nymph,eyes } from "./cicada.js";

const W=880,H=440,ground=118;
const serif={face:"Fraunces",color:"#fff1cc"};
const above=landscape(),forest=landscape();

// The same roots in the first and the last picture. One twig ends at the animal.
const roots=(()=>{
  const rand=random(17),all=[];
  function grow(x,y,angle,length,width){
    const path=[[x,y]];
    for(let i=0;i<12;i++){
      angle+=(rand()-.5)*.34+(Math.PI/2-angle)*.03;
      x+=Math.cos(angle)*length/12;y+=Math.sin(angle)*length/12;
      path.push([x,y]);
      if(y<ground+10)angle=Math.abs(angle)*.6+.5;
      if(width>3.4&&i>3&&rand()<.2)grow(x,y,angle+(rand()<.5?-1:1)*(.4+rand()*.4),length*.55,width*.45);
    }
    all.push([path,width]);
  }
  for(const [a,l] of [[2.78,330],[2.3,210],[1.72,270],[1.2,200],[.36,330]])grow(440,ground+4,a,l,13);
  return all;
})();
const earth=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,ground,0,H),"#4a2c1c","#2d1a16","#150f16");
  g.fillRect(0,ground,W,H-ground);
  const rand=random(71);
  for(let i=0;i<1500;i++){
    ellipse(g,rand()*W,ground+rand()*(H-ground),1+rand()**4*7,1+rand()**4*4,rand()*3);
    g.fillStyle=i%3?"#0d080b59":"#a5673a2e";g.fill();
  }
  for(const [x,y,r,i] of [[96,236,22,1],[180,392,30,4],[322,410,17,2],[610,402,25,6],[828,214,16,5],[812,366,33,3],[52,340,14,0]])pebble(g,i,x,y,r);
  g.fillStyle=gradient(g.createLinearGradient(0,ground,0,H),"#0a081200","#0a08128c");g.fillRect(0,ground,W,H-ground);
  for(const [path,w] of roots){
    // Tapering roots, dark towards the deep soil so that the animal stays the brightest thing.
    for(let i=1;i<path.length;i++){
      const k=1-.8*i/path.length,part=[path[i-1],path[i]];
      line(g,part,"#1a0f0c",w*k+3);line(g,part,i<5?"#77492a":"#5d3822",w*k);line(g,part,"#c98f5630",w*k*.35);
    }
  }
  polygon(g,[[404,0],[476,0],[482,70],[520,ground+8],[360,ground+8],[398,70]],gradient(g.createLinearGradient(398,0,482,0),"#26160f","#6a4226","#1f120d"));
  for(let i=0;i<30;i++){const x=404+rand()*72;line(g,[[x,0],[x+4*rand()-2,60],[x+(x-440)*.35,ground+4]],"#0f0a0a66",1+rand()*2.4);}
  for(let x=0;x<W;x+=5)line(g,[[x,ground+3],[x+5*rand()-2,ground-5-rand()*11]],rand()<.5?"#203d2f":"#2f5539",2);
  grain(g,12,38);
},1.4);

const home=[300,322];
function burrow(ctx,year,m,{size=year/17}={}){
  above(ctx,W,ground+40,"night",38);
  ctx.drawImage(earth,0,0,W,H);
  const breath=m.reduced?0:Math.sin(m.t*1.5);
  // Sap runs down towards the animal.
  const twig=[[440,ground+6],[414,170],[388,214],[356,250],[330,284],[322,304]];
  line(ctx,twig,"#8b5a35",6);line(ctx,twig,"#ffcf7d55",2.4);
  if(!m.reduced)for(let i=0;i<3;i++){
    const u=((m.t*.13+i/3)%1)*(twig.length-1),k=Math.floor(u),[a,b]=[twig[k],twig[Math.min(k+1,twig.length-1)]];
    glow(ctx,mix(a[0],b[0],u-k),mix(a[1],b[1],u-k),11,"#ffd68a",.8*Math.sin(Math.PI*u/(twig.length-1)));
  }
  ellipse(ctx,...home,76,44);ctx.fillStyle="#0c0809";ctx.fill();
  ellipse(ctx,...home,72,40);ctx.fillStyle=gradient(ctx.createRadialGradient(...home,6,...home,74),"#a35c25","#4d2817","#1b0f0e");ctx.fill();
  nymph(ctx,home[0]+4,home[1]+4,mix(38,92,size),breath);
}
function calendar(ctx,years,partial=1){
  for(let i=0;i<17;i++){
    const x=512+(i%9)*38+(i>8?19:0),y=292+(i>8?42:0);
    dot(ctx,x,y,8,"#0d090c8c","#c9976066",1.4);
    const a=i<years-1?1:i<years?partial:0;
    if(a>0){glow(ctx,x,y,19,"#ffc763",.7*a);group(ctx,{opacity:a},()=>dot(ctx,x,y,7,"#ffd98d"));}
  }
}
function waiting({ctx,m}){
  const u=1+16*m.range(6,19.5,t=>t),year=Math.min(17,Math.floor(u));
  burrow(ctx,u,m);
  group(ctx,{opacity:m.range(5,6.5)},()=>{
    calendar(ctx,year,m.reduced?1:Math.min(1,(u-year)*4+(year===17?1:0)));
    label(ctx,year===1?"1 Jahr":year+" Jahre",664,232,{...serif,size:42});
  });
}

const trunk=bark("roof",317);
const crowd=(()=>{
  const rand=random(29),list=[];
  for(let i=0;list.length<46&&i<4000;i++){
    const x=308+rand()*264,y=44+rand()*340;
    if(list.every(c=>Math.hypot(c.x-x,(c.y-y)*.8)>38))list.push({x,y,angle:(rand()-.5)*.55,start:rand()*4.5,size:29+rand()*9});
  }
  return list.sort((a,b)=>a.y-b.y);
})();
function song({ctx,m}){
  forest(ctx,W,H,"autumn",83);
  ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,0,H),"#3a16324a","#7a2f1c30","#160d1a8c");ctx.fillRect(0,0,W,H);
  group(ctx,{x:250},()=>{
    ctx.save();ctx.beginPath();
    ctx.moveTo(30,-5);ctx.bezierCurveTo(48,160,34,330,-22,H+5);ctx.lineTo(402,H+5);ctx.bezierCurveTo(346,330,332,160,350,-5);ctx.closePath();
    ctx.clip();ctx.drawImage(trunk,-25,-5,430,H+10);
    ctx.fillStyle=gradient(ctx.createLinearGradient(-10,0,390,0),"#170b10d9","#5b2c1833","#160a10e0");ctx.fillRect(-30,-5,440,H+10);
    ctx.restore();
  });
  const leave=m.range(16,20);
  for(const [i,c] of crowd.entries()){
    const climb=m.range(c.start,c.start+3.2),open=m.range(7.4+c.start*.4,9.4+c.start*.4);
    const hum=m.reduced?0:.05*Math.sin(m.t*2.1+i);
    const y=mix(H+50+i%7*14,c.y,climb);
    group(ctx,{opacity:(1-leave)*Math.min(1,climb*8)},()=>{
      glow(ctx,c.x,y,c.size*1.25,"#ffb658",.42*open);
      cicada(ctx,c.x,y,c.size,{angle:c.angle,open:open*(.62+hum)});
    });
  }
  // The next generation falls as light and disappears in the soil.
  for(let i=0;i<34;i++){
    const fall=m.range(17+i*.1,20.4+i*.1),x=80+(i*137)%730;
    if(fall>0&&fall<1)glow(ctx,x+(m.reduced?0:12*Math.sin(m.t+i)),mix(60+(i*61)%130,H+10,fall),13,"#ffe3a0",Math.sin(Math.PI*fall));
  }
}

// No moon here. The eyes and the cicadas are the only lights.
const thicket=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#0a1a29","#0e2430","#0b1717");g.fillRect(0,0,W,H);
  const rand=random(52);
  for(let i=0;i<70;i++)dot(g,rand()*W,rand()*150,.5+rand()*.8,"#e9f3e44d");
  for(let i=0;i<34;i++)pine(g,i*27+rand()*14-10,H+30,150+rand()*120,"#0c1f25",i+3);
  for(let i=0;i<26;i++)pine(g,i*37+rand()*18-20,H+60,120+rand()*90,"#091518",i+60);
  grain(g,9,41);
},1.3);
const dark=ctx=>ctx.drawImage(thicket,0,0,W,H);
function three({ctx,m}){
  dark(ctx);
  for(const [i,n] of [16,17,18].entries()){
    const x=200+240*i,on=m.stagger(i,.7,.2,.9),pick=i===1?m.range(3.2,4.6):0;
    group(ctx,{opacity:on*(i===1?1:1-.45*m.range(3.2,4.6))},()=>{
      if(i===1)dot(ctx,x,170,190,gradient(ctx.createRadialGradient(x,170,0,x,170,190),"#ffb6584d","#ffb65800"));
      cicada(ctx,x,142,mix(66,84,pick),{open:.55*pick});
      label(ctx,n,x,292,{...serif,size:mix(76,98,pick),color:i===1?"#ffd98d":"#e7dfc6"});
      label(ctx,"Jahre",x,360,{color:"#d5ceb8",size:25});
    });
  }
}

const hunters=[2,3,6,9],x18=t=>150+t*37.4,rowY=i=>62+62*i;
function lanes(ctx,m,from){
  dark(ctx);
  for(const [i,n] of hunters.entries()){
    const y=rowY(i),start=from+i*.9;
    group(ctx,{opacity:m.range(start,start+.8)},()=>{
      label(ctx,"alle "+n,120,y,{...serif,size:31,align:"right"});
      line(ctx,[[x18(0),y],[x18(18),y]],"#d9e2d02e",2);
      for(let t=n;t<=18;t+=n)eyes(ctx,x18(t),y,7,m.range(start+.05*t,start+.05*t+.6));
    });
  }
  line(ctx,[[x18(0),330],[x18(18),330]],"#d9b98a",3);
  for(let t=0;t<=18;t++)line(ctx,[[x18(t),324],[x18(t),t%6?334:340]],"#d9b98a",t%6?1.5:3);
  label(ctx,"0",x18(0),364,{color:"#efe3c4",size:27});
  label(ctx,"Jahre",x18(6),364,{color:"#efe3c4",size:27});
}
function eighteen({ctx,m}){
  lanes(ctx,m,.4);
  const come=m.range(9,11),caught=m.range(15,16.4),x=x18(18);
  group(ctx,{opacity:come},()=>{
    line(ctx,[[x,34],[x,320]],"#ff9b5a",mix(1.5,4,caught),caught<1?[4,8]:[]);
    glow(ctx,x,378,60,"#ffb658",.6);
    cicada(ctx,x-1,mix(430,384,come),52,{open:.4*come});
    label(ctx,"18 Jahre",x-100,384,{...serif,size:32});
  });
  if(caught>0)for(const i of hunters.keys()){
    glow(ctx,x,rowY(i),44,"#ff7a35",.8*caught);eyes(ctx,x,rowY(i),mix(7,10.5,caught),1);
  }
}
function seventeen({ctx,m}){
  lanes(ctx,m,-10);
  const step=m.range(1,3),free=m.range(6,8),x=x18(18-step);
  if(free>0){
    ctx.save();ctx.globalAlpha=free;
    ctx.fillStyle=gradient(ctx.createLinearGradient(x-19,0,x+19,0),"#ffe3a000","#ffe3a04a","#ffe3a000");ctx.fillRect(x-19,30,38,290);
    ctx.restore();
  }
  line(ctx,[[x,34],[x,320]],step<1?"#ff9b5a":"#ffe3a0",2.5,[4,8]);
  glow(ctx,x,378,mix(60,96,free),"#ffc763",.75);
  cicada(ctx,x-1,384,mix(52,60,free),{open:.4+.4*free});
  label(ctx,step<.5?"18 Jahre":"17 Jahre",x-108,384,{...serif,size:32,color:step<.5?"#fff1cc":"#ffd98d"});
}
const x51=t=>88+t*14;
function meeting({ctx,m}){
  dark(ctx);
  label(ctx,"Jäger, alle 3 Jahre",88,56,{...serif,size:28,align:"left"});
  label(ctx,"Zikaden, alle 17 Jahre",88,402,{...serif,size:28,align:"left"});
  const now=51*m.range(.6,9.6,t=>t);
  line(ctx,[[x51(0),226],[x51(51),226]],"#d9b98a55",3);
  line(ctx,[[x51(0),226],[x51(now),226]],"#ffd98d",4);
  for(let t=0;t<=51;t+=3)if(t&&t<=now)eyes(ctx,x51(t),140,t===51?mix(5.4,11,m.range(9.6,10.8)):5.4,1);
  for(const t of [17,34,51]){
    const on=m.reduced?Number(now>=t):Math.max(0,Math.min(1,(now-t+.6)/.6));
    group(ctx,{opacity:on},()=>{
      line(ctx,[[x51(t),t===51?168:206],[x51(t),262]],t===51?"#ff9b5a":"#ffe3a0",t===51?4:2.5,t===51?[]:[4,7]);
      glow(ctx,x51(t),306,58,t===51?"#ff7a35":"#ffc763",.7);
      cicada(ctx,x51(t),306,52,{open:.45});
      label(ctx,t,x51(t)-(t===51?48:0),t===51?226-28:192,{...serif,size:32,color:"#ffd98d"});
    });
  }
}
function again({ctx,m}){
  burrow(ctx,1,m,{size:.06});
  group(ctx,{opacity:m.range(1,3)},()=>calendar(ctx,m.t>=17?1:0,m.range(17,18.4)));
  group(ctx,{opacity:m.range(17,18.4)},()=>label(ctx,"1 Jahr",664,232,{...serif,size:42}));
}

sequence([
  {paint:waiting,paper:"night",width:W,height:H,lines:[
    [0,"Tief unter einem Baum sitzt ein kleines Tier im Dunkeln."],
    [6,"Es trinkt aus den Wurzeln und wächst. Ein Jahr vergeht. Dann noch eins."],
    [13,"Zehn Jahre. Zwölf. Fünfzehn. Oben ahnt niemand, dass es da ist."]]},
  {paint:song,paper:"night",width:W,height:H,lines:[
    [21,"Im siebzehnten Jahr graben sich alle auf einmal nach oben. Nicht eines. Millionen."],
    [29,"Es sind Zikaden. Ein paar Wochen lang singen sie so laut wie ein Rasenmäher."],
    [37,"Dann wird es still. Ihre Kinder warten wieder siebzehn Jahre."]]},
  {paint:three,paper:"night",width:W,height:H,lines:[
    [45,"Warum gerade siebzehn? Warum nicht sechzehn oder achtzehn?"]]},
  {paint:eighteen,paper:"night",width:W,height:H,lines:[
    [52,"Stell dir Jäger vor, die auch nicht jedes Jahr kommen. Einer kommt alle zwei Jahre, andere alle drei, sechs oder neun."],
    [61,"Nun kämen die Zikaden alle achtzehn Jahre. Wer wartet dann auf sie?"],
    [67,"Alle vier. Achtzehn lässt sich durch zwei, drei, sechs und neun teilen.","18 = 2 · 9 = 3 · 6"]]},
  {paint:seventeen,paper:"night",width:W,height:H,lines:[
    [76,"Jetzt kommen sie ein Jahr früher. Schau auf die Siebzehn."],
    [82,"Keiner ist da. Siebzehn lässt sich nur durch eins und durch sich selbst teilen. So eine Zahl heißt Primzahl.","17 = 1 · 17"]]},
  {paint:meeting,paper:"night",width:W,height:H,lines:[
    [92,"Trifft ein Jäger, der alle drei Jahre kommt, sie denn nie? Nicht nach 17 Jahren und nicht nach 34."],
    [101,"Erst nach 51 Jahren. Bei achtzehn wäre es jedes Mal passiert.","3 · 17 = 51"]]},
  {paint:again,paper:"night",width:W,height:H,lines:[
    [110,"Ob die Zikaden wirklich deshalb so lange warten, weiß niemand. Einen solchen Jäger hat man bisher nicht gefunden."],
    [120,"Vielleicht lag es an der Kälte der Eiszeit. Vielleicht an etwas ganz anderem. Das Rätsel ist offen."],
    [127,"Unter dem Baum zählt es schon wieder. Eins."]]}
],{cover:33});
