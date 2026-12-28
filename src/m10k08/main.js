import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,board,sky,height,mountain,moon,sea,planet,group,line,polygon,dot,label,glow } from "./peaks.js";

const cream="#fff3cf",gold="#ffd36b",teal="#9fe0dc",rose="#f7a98f";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
function shore({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const u=m.range(1.5,8.5),r=150*(6000**u),top=mix(78,262,Math.min(1,u*2.2)),near=m.range(2.3,3.6);
  if(near<1)planet(ctx,440,top+Math.min(r,2600),Math.min(r,2600),.4+(m.reduced?0:m.t*.03));
  if(near>0)group(ctx,{opacity:near},()=>sea(ctx,440,top,r,near));
  const boat=m.range(8,9);
  if(boat>0)group(ctx,{opacity:boat},()=>{
    const y=262+(m.reduced?0:1.5*Math.sin(m.t*1.6));polygon(ctx,[[640,y-10],[700,y-10],[690,y+6],[652,y+6]],"#8a4a2c");polygon(ctx,[[668,y-14],[668,y-78],[704,y-18]],"#fff6df");polygon(ctx,[[663,y-14],[663,y-66],[640,y-18]],"#f3d9a6");
  });
  const o=m.range(10,11);
  if(o>0)group(ctx,{opacity:o},()=>{line(ctx,[[180,330],[700,330]],cream,3.5);for(const x of [180,700])line(ctx,[[x,318],[x,342]],cream,3.5);text(ctx,"1 km",440,366,{size:40,halo:"#17507f"});text(ctx,"nur 8 cm Krümmung",440,422,{size:38,color:gold,halo:"#0e3a66"});});
}
const P=[440,250];
function magnify({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const zoom=100**m.range(2,8),s=230*zoom,x0=.4,f=x=>x*x,slope=m.range(9.5,11);
  if(zoom<8)group(ctx,{opacity:Math.min(1,(8-zoom)/5)},()=>{line(ctx,[[0,P[1]+f(x0)*s],[W,P[1]+f(x0)*s]],"#fff3cf88",2.4);line(ctx,[[P[0]-x0*s,0],[P[0]-x0*s,H]],"#fff3cf88",2.4);});
  line(ctx,Array.from({length:177},(_,i)=>{const X=i*5,x=x0+(X-P[0])/s;return [X,P[1]-(f(x)-f(x0))*s];}),teal,7);
  if(slope>0)group(ctx,{opacity:slope},()=>{line(ctx,[P,[P[0]+200,P[1]],[P[0]+200,P[1]-160]],gold,5);text(ctx,"1",P[0]+100,P[1]+34,{color:gold,size:44});text(ctx,"0,8",P[0]+246,P[1]-80,{color:gold,size:44});});
  dot(ctx,...P,10,gold,"#10231f",3);
  text(ctx,"× "+Math.round(zoom),130,70,{size:72,face:"Fraunces"});
}
function build({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);moon(ctx,776,92);
  const steps=[1.5,4.5,7,9,10.5,11.7,12.7,13.5];let n=0;for(const t of steps)n+=m.range(t,t+(t<5?1.6:1));n+=m.range(14.2,17)*10;
  if(n>0)mountain(ctx,{levels:n,at:[340,412-570*height(1/3,n)]});
  line(ctx,[[130,412],[740,412]],"#fff3cf88",2.5);
  const o=m.range(17.5,18.5);
  if(o>0)group(ctx,{opacity:o},()=>{line(ctx,[[90,412],[90,32]],gold,4);for(const y of [32,412])line(ctx,[[78,y],[102,y]],gold,4);line(ctx,[[150,424],[720,424]],gold,4);text(ctx,"2",60,222,{size:44,color:gold,halo:"#0b1530"});text(ctx,"3",756,430,{size:44,color:gold,halo:"#0b1530"});});
}
function deep({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);moon(ctx,776,92,30);
  const e=m.reduced?Math.floor(m.range(1,28,t=>t)*5):m.range(1,28,t=>t)*6,zoom=4**e,u=Math.min(1,e);
  mountain(ctx,{zoom,at:[mix(340,440,u),mix(32,150,u)]});
  text(ctx,"× "+(zoom<10?zoom.toFixed(1).replace(".",",").replace(",0",""):Math.round(zoom).toLocaleString("de-DE")),24,64,{size:64,face:"Fraunces",align:"left",halo:"#0b1530"});
}
function whole({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);moon(ctx,776,92);mountain(ctx,{});
  const drift=m.reduced?0:m.t*7;
  group(ctx,{opacity:.5},()=>{for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse((i*230+drift)%1100-110,400+(i%2)*22,190,17,0,0,7);ctx.fillStyle="#a9bddf55";ctx.fill();}});
}

sequence([
  {paint:shore,paper:"night",width:W,height:H,lines:[
    [0,"Die Erde ist eine Kugel. Warum sieht das Meer am Strand dann flach aus?"],
    [9.5,"Weil du so nah dran bist. Auf einem ganzen Kilometer krümmt es sich nur um acht Zentimeter."]]},
  {paint:magnify,paper:"night",width:W,height:H,lines:[
    [18.5,"Das klappt mit jeder glatten Kurve. Geh nah genug heran, und sie wird praktisch gerade.","f(x) = x²"],
    [27.5,"Daran liest du ab, wie steil sie genau an dieser Stelle ist. Hier: 0,8."]]},
  {paint:build,paper:"night",width:W,height:H,lines:[
    [37,"Geht das immer? Bau einen Berg: ein Zacken. Darauf zwei, halb so groß. Darauf vier, wieder halb so groß."],
    [49.5,"Und das hört nie auf. Trotzdem wächst er nicht in den Himmel: Er wird nur zwei Drittel so hoch wie breit."]]},
  {paint:deep,paper:"night",width:W,height:H,lines:[
    [60,"Jetzt geh mit der Lupe heran. Immer näher."],
    [69,"Kein Stück wird jemals gerade. In jedem Zacken stecken neue Zacken."],
    [78.5,"Eine Linie ohne Lücke, und doch hat sie an keiner einzigen Stelle eine Steigung."]]},
  {paint:whole,paper:"night",width:W,height:H,lines:[
    [89.5,"Nah herangehen hilft nur bei glatten Kurven. Und das muss man erst prüfen."]]}
],{cover:56});
