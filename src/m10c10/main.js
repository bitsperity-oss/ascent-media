import { sequence } from "../../shared/math/stage/sequence.js";
import { W,H,board,sky,bird,circles,group,line,dot,label,glow } from "./wheels.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc",rose="#f7a98f",blue="#a9c4ff";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
const C=[176,231],R=96,X=370,tones=[gold,sea,rose,blue];
function waves({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const size=n=>n===1?1:n===3?m.range(10,12):n===5?m.range(19.5,21):n===7?m.range(22.5,24):m.range(29.5+n*.1,31+n*.1);
  const odd=[1,3,5,7,...Array.from({length:14},(_,i)=>9+2*i)],phase=(m.reduced?0:m.t)*1.25+.4;
  const sum=a=>odd.reduce((y,n)=>y+size(n)*Math.sin(n*a)/n,0);
  line(ctx,[[X,C[1]],[W-20,C[1]]],"#fff3cf66",2);
  let x=C[0],y=C[1];
  for(const [i,n] of odd.entries()){
    const r=R*size(n)/n;if(r<.6)continue;
    ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.lineWidth=i<4?3:1.3;ctx.strokeStyle=(tones[i]??cream)+"b0";ctx.stroke();
    const a=x+r*Math.cos(n*phase),b=y-r*Math.sin(n*phase);line(ctx,[[x,y],[a,b]],tones[i]??cream,i<4?4:1.6);x=a;y=b;
  }
  const p=Array.from({length:501},(_,i)=>[X+i,C[1]-R*sum(phase-i*.0245)]);
  line(ctx,[[x,y],[X,y]],"#fff3cf80",2,[7,7]);line(ctx,p,gold,6);glow(ctx,x,y,34);dot(ctx,x,y,8,"#ffffff");dot(ctx,X,y,7,"#ffffff");
}
const B=[452,250],S=1.92;
function draw({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const count=1+99*m.range(1,8,t=>t*t),turn=m.range(9.5,22.5,t=>t),done=m.range(22.5,24);
  if(turn>0)bird(ctx,...B,S,100,{upTo:turn,fill:.9*done});
  if(done<1)circles(ctx,...B,S,turn,count,1-done);
}
function compare({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  for(const [i,n] of [3,12,100].entries()){const o=m.range(.4+i*1.6,1.6+i*1.6);if(o>0)group(ctx,{opacity:o},()=>{bird(ctx,154+i*286,206,1.12,n,{fill:.85*(i===2),width:4.5,color:i===2?gold:sea});text(ctx,n+" Kreise",150+i*286,390,{halo:"#0b1530"});});}
}
const flock=[[.0,.62,150,.5],[.16,.42,250,.8],[.3,.8,120,1.9],[.46,.5,330,2.7],[.62,.34,210,3.6]];
function sound({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const wave=m.range(9.5,11);
  if(wave<1)group(ctx,{opacity:1-wave},()=>{for(const [d,s,y,p] of flock){const u=m.range(-1+d*6,9+d*6,t=>t);bird(ctx,-120+1120*u,y-60*u+(m.reduced?0:9*Math.sin(m.t*1.4+p)),s,100,{fill:.9,width:2.5,angle:-.08});}});
  if(wave>0)group(ctx,{opacity:wave},()=>{
    const parts=[[2.1,40,sea],[4.7,24,rose],[9.2,13,blue]],shift=m.reduced?0:m.t*1.3;
    parts.forEach(([f,a,c],i)=>line(ctx,Array.from({length:161},(_,k)=>[40+k*5,70+i*78+a*.75*Math.sin(k*.05*f*.5+shift+i)]),c,4));
    line(ctx,[[40,284],[840,284]],"#fff3cf55",2);
    line(ctx,Array.from({length:401},(_,k)=>[40+k*2,376+parts.reduce((y,[f,a],i)=>y+a*.95*Math.sin(k*.02*f*.5+shift+i),0)]),gold,6);
  });
}

sequence([
  {paint:waves,paper:"night",width:W,height:H,lines:[
    [0,"Ein Punkt läuft im Kreis. Seine Höhe zeichnet eine Welle, den Sinus.","y = sin t"],
    [9,"Setz einen zweiten Kreis darauf, ein Drittel so groß und dreimal so schnell.","y = sin t + 1/3 · sin 3t"],
    [18.5,"Dann einen mit einem Fünftel, fünfmal so schnell. Dann ein Siebtel, siebenmal so schnell."],
    [29,"Und immer so weiter. Aus runden Bewegungen wird beinahe eine eckige. Was können Kreise noch zeichnen?"]]},
  {paint:draw,paper:"night",width:W,height:H,lines:[
    [38,"Nimm hundert Kreise. Jeder sitzt auf dem Rand des vorigen und hat seine eigene Größe und sein eigenes Tempo."],
    [47.5,"Jetzt drehen sich alle zugleich. Achte nur auf den letzten Punkt."],
    [60.5,"Ein Vogel. Gezeichnet in einem Zug, nur aus Kreisen."]]},
  {paint:compare,paper:"night",width:W,height:H,lines:[
    [69,"Mit drei Kreisen ahnst du noch nichts, mit zwölf schon viel. Jeder weitere macht das Bild genauer."]]},
  {paint:sound,paper:"night",width:W,height:H,lines:[
    [79,"So lässt sich jede Linie nachzeichnen, die du in einem Zug malst und die zum Anfang zurückkehrt."],
    [88.5,"Auch Musik speichert dein Handy oft so: als Summe vieler einfacher Wellen."]]}
],{cover:62});
