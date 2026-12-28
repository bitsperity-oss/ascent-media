import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,sky,meadow,spot,tree,walker,hand,hound,cube,p,on,roots,turns,hundred,group,line,dot,label,glow } from "./park.js";

const cream="#fff3cf",ink="#0a1128",gold="#ffcf5c",orange="#ff9d5c",TAU=2*Math.PI;
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:ink,haloWidth:7,...o});
const me=a=>[Math.cos(a),Math.sin(a)],pet=a=>[Math.cos(a)+.27*Math.cos(4.3*a+1),Math.sin(a)+.3*Math.sin(5.1*a+.4)];
function park({ctx,m}){
  ctx.drawImage(meadow,0,0,W,H);
  const a0=.35,a=a0+(m.reduced?4.1:m.t*.42),path=f=>Array.from({length:Math.max(2,Math.ceil((a-a0)*24))},(_,i,l)=>spot(f(a0+(a-a0)*i/(Math.max(2,Math.ceil((a-a0)*24))-1))));
  line(ctx,path(me),"#fff8dfcc",4.5,[2,10]);line(ctx,path(pet),"#c4551fcc",4.5);
  const A=spot(me(a)),B=spot(pet(a)),da=-Math.sin(a),db=spot(pet(a+.03))[0]-B[0],t=m.reduced?.3:m.t;
  const things=[[250,()=>tree(ctx,t)],[A[1],()=>walker(ctx,A,da,t)],[B[1],()=>hound(ctx,B,db,t)]].sort((x,y)=>x[0]-y[0]);
  for(const [,draw] of things)draw();
  const h=hand(A,da),n=[B[0]+(db<0?-20:20),B[1]-31],sag=[(h[0]+n[0])/2,Math.max(h[1],n[1])+9];
  ctx.beginPath();ctx.moveTo(...h);ctx.quadraticCurveTo(...sag,...n);ctx.strokeStyle="#c8364a";ctx.lineWidth=3;ctx.stroke();
}
const L=[196,232],Q=[620,232],unit=70,scale=R=>152/(R**3+1.2*R+1.42);
const left=([x,y])=>[L[0]+x*unit,L[1]-y*unit],right=(R,[x,y])=>{const k=scale(R);return [Q[0]+x*k,Q[1]-y*k];};
const loop=(f,R,a,n=Math.max(3,Math.ceil(a*34)))=>Array.from({length:n+1},(_,i)=>right(R,f(on(R,a*i/n))));
function planes(ctx,{zero=1}={}){
  ctx.drawImage(sky,0,0,W,H);
  for(const [c,r] of [[L,182],[Q,214]]){line(ctx,[[c[0]-r,c[1]],[c[0]+r,c[1]]],"#dfe8ff44",2);line(ctx,[[c[0],c[1]-r*.98],[c[0],c[1]+r*.98]],"#dfe8ff44",2);}
  if(zero){glow(ctx,...Q,30,.8);dot(ctx,...Q,8,gold,"#ffffff",2.5);text(ctx,"0",Q[0]+24,Q[1]+24,{size:34,color:gold});}
}
const rounds=(ctx,n,color=orange)=>text(ctx,n+(n===1?" Runde":" Runden"),858,40,{align:"right",size:40,color});
function lead({ctx,m}){
  planes(ctx);const R=2.4,second=m.t>=11,a=m.reduced?TAU:second?TAU*m.range(11.5,22.5,t=>t):TAU*m.range(.8,9.6,t=>t),z=on(R,a);
  line(ctx,Array.from({length:97},(_,i)=>left(on(R,i*TAU/96))),"#dfe8ff55",3);
  if(a>0)line(ctx,Array.from({length:49},(_,i)=>left(on(R,a*i/48))),cream,5);
  line(ctx,[L,left(z)],"#dfe8ff88",2.5);dot(ctx,...left(z),11,"#ffffff",ink,3);text(ctx,"z",left(on(R*.72,a+.22))[0],left(on(R*.72,a+.22))[1],{face:"Fraunces",size:42});
  line(ctx,loop(cube,R,second?TAU:a),second?"#fff3cf66":cream,4);
  const w=right(R,cube(z));
  if(second){line(ctx,loop(p,R,a),orange,5);const d=right(R,p(z));line(ctx,[w,d],"#ff5f6d",4);dot(ctx,...w,10,cream,ink,3);glow(ctx,...d,28,.8,"255,157,92");dot(ctx,...d,10,orange,"#ffffff",2.5);}
  else dot(ctx,...w,10,cream,ink,3);
  rounds(ctx,Math.floor(3*a/TAU+1e-6),second?orange:cream);
}
const hits=roots.map(z=>Math.hypot(...z));
function shrink({ctx,m}){
  // Down to a single point first, then back out, resting whenever the loop meets zero.
  const back=[[19,20.5,.02,hits[0]],[22,23.5,hits[0],hits[1]],[25,26.5,hits[1],hits[2]],[28,29.5,hits[2],1.75]];
  let R=mix(2.4,.02,m.range(.8,8.8));if(m.t>=19)for(const [s,e,a,b] of back)if(m.t>=s)R=mix(a,b,m.range(s,e));
  planes(ctx);
  line(ctx,Array.from({length:97},(_,i)=>left(on(R,i*TAU/96))),cream,5);if(R<.1)dot(ctx,...L,9,cream,ink,3);
  line(ctx,loop(p,R,TAU,240),"rgba(255,157,92,.28)",13);line(ctx,loop(p,R,TAU,240),orange,4.5);
  if(R<.1){const c=right(R,p([0,0]));glow(ctx,...c,30,.8,"255,157,92");dot(ctx,...c,9,orange,"#ffffff",2.5);}
  roots.forEach((z,i)=>{const t=[20.5,23.5,26.5][i],o=m.range(t-.15,t+.15);if(!o)return;const flash=1-m.range(t+.3,t+1.6);glow(ctx,...left(z),26+26*flash,o);dot(ctx,...left(z),11*o,gold,"#ffffff",3);if(flash>0)glow(ctx,...Q,30+50*flash,o*flash);});
  rounds(ctx,m.t>=19?[20.5,23.5,26.5].filter(t=>m.t>=t+.2).length:turns(R));
}
const C=[440,232];
function all({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);const o=1-m.range(9.4,10.6);
  if(o>0)group(ctx,{opacity:o},()=>{
    hundred.forEach(([x,y],i)=>{const a=m.stagger(i,.055,.4,.5);if(a){const q=[C[0]+x*158,C[1]-y*158];glow(ctx,...q,19,a*.75);dot(ctx,...q,5*a,"#fff1c0");}});
    const a=m.range(5.6,6.8);if(a)group(ctx,{opacity:a},()=>{text(ctx,"100",...[C[0],C[1]-16],{size:62,color:gold});text(ctx,"Lösungen",C[0],C[1]+38,{size:36});});
  });
  const n=m.range(10,11.2);if(n)group(ctx,{opacity:n},()=>{
    line(ctx,[[60,C[1]],[820,C[1]]],"#dfe8ffaa",3.5);for(let k=-3;k<=3;k++){const x=C[0]+k*112;line(ctx,[[x,C[1]-8],[x,C[1]+8]],cream,3);if(k)text(ctx,String(k).replace("-","−"),x,C[1]+38,{size:36});}
    const u=m.range(12,14);for(const s of [1,-1]){const y=C[1]-s*112*u;if(u>0){line(ctx,[[C[0],C[1]],[C[0],y]],"#ffcf5c99",3,[4,8]);glow(ctx,C[0],y,40,u);dot(ctx,C[0],y,11,gold,"#ffffff",3);if(u>.6)text(ctx,s>0?"i":"−i",C[0]+40,y-2,{face:"Fraunces",size:48,color:gold});}}
  });
}
sequence([
  {paint:park,paper:"meadow",width:W,height:H,lines:[
    [0,"Du gehst um einen Baum, dein Hund läuft an der Leine mit. Er macht Schlenker, wie er will."],
    [9.5,"Solange die Leine kürzer ist als dein Abstand zum Baum, umrundet er ihn genauso oft wie du. Auslassen kann er ihn nicht."]]},
  {paint:lead,paper:"night",width:W,height:H,lines:[
    [20.5,"Jetzt läuft links eine Zahl z einmal im Kreis. Rechts läuft z³ mit, gleich dreimal um die Null.","z³"],
    [31.5,"Und z³ hat einen Hund. Die Leine ist der Rest der Gleichung, auf einem großen Kreis viel zu kurz. Also dreht auch er drei Runden.","p(z) = z³ − 1,2z + 1,1 + 0,9i"]]},
  {paint:shrink,paper:"night",width:W,height:H,lines:[
    [45,"Zieh den linken Kreis zusammen. Rechts schrumpft die Schlinge bis auf einen einzigen Punkt, und der umrundet nichts mehr."],
    [55,"Aus drei Runden wurden null. Verloren geht eine Runde nur, wenn die Schlinge über die Null rutscht."],
    [63.5,"Und genau dann liegt links auf dem Kreis eine Lösung. Drei Runden, drei Lösungen.","p(z) = 0"]]},
  {paint:all,paper:"night",width:W,height:H,lines:[
    [76,"Das klappt mit jeder Gleichung dieser Art. Beginnt sie mit z¹⁰⁰, sind es hundert Lösungen, mehrfache mitgezählt."],
    [86,"Für x² = −1 fehlten auf der Geraden noch Zahlen. In der Ebene geht keine solche Gleichung mehr leer aus."]]}
],{cover:72.5});
