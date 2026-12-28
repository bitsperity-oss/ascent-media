import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,board,mug,light,hit,back,touch,angles,group,line,dot,label,glow } from "./cup.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc",rose="#ff9a7d";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
function morning({ctx,m}){mug(ctx,440,235,150,{shine:m.range(1,4)});}
const A=[230,424],S=386,at=(x,y)=>[A[0]+x*S*1.08,A[1]-y*S];
function strings({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const n=24,shown=m.range(.8,8.5,t=>t)*(n+1),calm=m.range(10,11.5);
  line(ctx,[at(0,1.03),at(0,0),at(1.03,0)],cream,4);
  for(let i=0;i<=n;i++){const u=Math.min(1,Math.max(0,shown-i));if(u<=0)continue;const t=i/n,a=at(0,1-t),b=at(t,0);group(ctx,{opacity:1-.45*calm},()=>line(ctx,[a,[mix(a[0],b[0],u),mix(a[1],b[1],u)]],i%2?sea:gold,2));dot(ctx,...a,4,cream);dot(ctx,...b,4,cream);}
  if(calm>0)group(ctx,{opacity:calm},()=>{
    line(ctx,Array.from({length:61},(_,i)=>at((i/60)**2,(1-i/60)**2)),gold,7);
    const t=mix(.18,.82,.5-.5*Math.cos(Math.PI*m.range(11.5,21,q=>q)*2-.0)),p=at(t*t,(1-t)**2);line(ctx,[at(0,1-t),at(t,0)],"#ffffff",5);glow(ctx,...p,40);dot(ctx,...p,10,"#ffffff",rose,4);
    text(ctx,"Tangente",...at(.62,.72),{size:46});
  });
}
const C=[440,231],R=205,world=([x,y])=>[C[0]+x*R,C[1]+y*R];
function ray(ctx,a,u,color,width,opacity=1){
  const p=world(hit(a)),far=[C[0]-R*1.02-190,p[1]],L=Math.cos(a)*2,[x,y]=hit(a),[k,l]=back(a),end=world([x+k*L,y+l*L]);
  group(ctx,{opacity},()=>{const v=Math.min(1,u*2),w=Math.max(0,u*2-1);line(ctx,[far,[mix(far[0],p[0],v),p[1]]],color,width);if(w>0)line(ctx,[p,[mix(p[0],end[0],w),mix(p[1],end[1],w)]],color,width);});
}
function rays({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  dot(ctx,...C,R,"#7a4c2a55");ctx.beginPath();ctx.arc(...C,R,0,7);ctx.lineWidth=9;ctx.strokeStyle="#eef3f4";ctx.stroke();
  const a0=.62,one=1-m.range(10,11),many=m.range(10.5,18.5,t=>t),curve=m.range(20.5,22.5);
  if(one>0){
    ray(ctx,a0,m.range(1,4.5),gold,5,one);const n=m.range(5,6)*one,p=world(hit(a0));
    if(n>0)group(ctx,{opacity:n},()=>{line(ctx,[C,p],cream,3,[9,8]);dot(ctx,...C,6,cream);
      ctx.lineWidth=5;ctx.strokeStyle=sea;ctx.beginPath();ctx.arc(...p,74,Math.PI,Math.PI+a0);ctx.stroke();ctx.strokeStyle=rose;ctx.beginPath();ctx.arc(...p,74,Math.PI+a0,Math.PI+2*a0);ctx.stroke();
      text(ctx,"Lot",C[0]-12,C[1]-32,{size:38});});
  }
  if(many>0){const all=angles(73);all.forEach((a,i)=>{const u=Math.min(1,Math.max(0,many*96-i)/22);if(u>0)ray(ctx,a,u,i%2?"#ffd36b":"#ffe9b0",1.5,.62-.22*curve);});}
  if(curve>0)group(ctx,{opacity:curve},()=>{
    const line2=Array.from({length:121},(_,i)=>world(touch(-1.55+3.1*i/120)));group(ctx,{opacity:.35},()=>line(ctx,line2,gold,17));line(ctx,line2,"#fff6d8",6);
    const a=1.15*Math.sin((m.t-22)*.62),p=world(touch(a));if(m.t>22){ray(ctx,a,1,"#ffffff",4.5);glow(ctx,...p,40);dot(ctx,...p,10,"#ffffff",rose,4);}
  });
}
function found({ctx,m}){
  mug(ctx,440,235,150,{shine:1});const o=m.range(1.5,2.8)*(1-m.range(8.5,9.5));
  if(o>0)group(ctx,{opacity:o},()=>{const x=440,y=235;line(ctx,[[x,y],[x+150,y]],"#ffffff",4);for(const q of [0,75,150])dot(ctx,x+q,y,q===75?10:7,"#ffffff",q===75?rose:"#5a3418",4);text(ctx,"1/2",x+30,y+36,{size:36,halo:"#4a2b16"});text(ctx,"1/2",x+124,y+36,{size:36,halo:"#4a2b16"});});
}

sequence([
  {paint:morning,paper:"night",width:W,height:H,lines:[
    [0,"Die Sonne scheint schräg in eine Tasse, und auf einmal leuchtet dort eine Kurve mit einer Spitze. Wer hat sie gezeichnet?"]]},
  {paint:strings,paper:"night",width:W,height:H,lines:[
    [11.5,"Spann lauter gerade Fäden: links jedes Mal einen Schritt tiefer, unten einen Schritt weiter."],
    [21.5,"Kein Faden ist krumm, und trotzdem siehst du eine Kurve. Jeder berührt sie an genau einer Stelle. Er ist ihre Tangente."]]},
  {paint:rays,paper:"night",width:W,height:H,lines:[
    [34,"Zurück zur Tasse. Ein Sonnenstrahl trifft den Rand und prallt ab, im gleichen Winkel zum Lot, in dem er kam."],
    [44.5,"Dann der nächste, und noch einer. Alle bleiben gerade."],
    [54,"Wo sie sich drängen, wird es hell. Auch hier ist jeder Strahl eine Tangente."]]},
  {paint:found,paper:"night",width:W,height:H,lines:[
    [66,"Da ist sie wieder. Ihre Spitze liegt genau auf halbem Weg zwischen Mitte und Rand."],
    [75.5,"Niemand hat sie gezeichnet. Sie entsteht aus lauter geraden Linien."],
    [84,"Schau an einem sonnigen Morgen in deine Tasse. Jetzt weißt du, was da leuchtet."]]}
],{cover:62});
