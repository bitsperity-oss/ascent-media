import { sequence } from "../../shared/math/stage/sequence.js";
import { W,H,sky,hill,chain,view,place,land,group,line,dot,label,glow } from "./land.js";

const cream="#fff3cf",ink="#0a1128",mint="#8ff0d4",red="#ff8a70";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:ink,haloWidth:7,...o});
const xs=Array.from({length:221},(_,i)=>-2.2+i*.02),flat=view(0);
const curve=f=>xs.map(x=>place(flat,x,0,Math.max(-6,Math.min(6,f(x)))));
const steps=[[10.5,1],[13,2],[15.5,3],[18.8,5],[21,9],[23.2,17],[25.4,41]];
function ground(ctx,v,o=1){group(ctx,{opacity:o},()=>{
  line(ctx,[place(v,-2.2),place(v,2.2)],"#dfe8ff88",2.5);
  for(const x of [-1,0,1]){const [a,b]=place(v,x);line(ctx,[[a,b-7],[a,b+7]],cream,3);text(ctx,String(x).replace("-","−"),a,b+34,{size:36});}
});}
function gentle({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const now=steps.filter(([t])=>m.t>=t),wall=m.range(29.5,31.5)*(1-.45*m.range(39.5,41));
  if(wall)for(const x of [-1,1]){const [a]=place(flat,x);line(ctx,[[a,0],[a,H]],"rgba(255,138,112,"+(.16*wall)+")",34);line(ctx,[[a,0],[a,H]],"rgba(255,170,140,"+(.8*wall)+")",3,[3,9]);}
  line(ctx,curve(hill),"rgba(255,214,122,.25)",14);line(ctx,curve(hill),"#ffd67a",6);
  ground(ctx,flat);
  now.forEach(([t,n],i)=>{const last=i===now.length-1,o=m.range(t,t+.7)*(last?1:.0+.22*(1-m.range(now[i+1][0],now[i+1][0]+1)));if(o>0)group(ctx,{opacity:o*(1-.5*m.range(39.5,41))},()=>line(ctx,curve(x=>chain(x,n)),mint,4));});
  if(now.length&&m.t<39)text(ctx,now.at(-1)[1]+(now.at(-1)[1]===1?" Summand":" Summanden"),30,46,{align:"left",size:40,color:mint});
  if(m.t>39.5){const x=1+.9*Math.sin(m.reduced?0:(m.t-40)*.9)*.35,[a,b]=place(flat,x,0,hill(x));glow(ctx,a,b-8,30,m.range(39.5,40.5));dot(ctx,a,b-9,9,"#ffffff",ink,3);}
}
const ring=Array.from({length:97},(_,i)=>[Math.cos(i*Math.PI/48),Math.sin(i*Math.PI/48)]);
function beside({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const rise=m.range(.8,6)*(1-m.range(32,36)*(1-.9*m.range(41,46))),towers=m.range(11,16.5),v=view(rise);
  land(ctx,rise,towers);
  ground(ctx,v,1-m.range(1,3)+m.range(33,35)-m.range(41,42.5));
  const pole=m.range(13,17)*rise;if(pole)group(ctx,{opacity:pole},()=>{for(const y of [1,-1]){const p=[place(v,0,y),place(v,0,y,4)];line(ctx,p,"rgba(255,138,112,.3)",16);line(ctx,p,"#ffb59f",4);}});
  const circle=m.range(21.5,26)*rise,name=m.range(5.6,7)*(1-m.range(31.5,32.5)+m.range(44,46));
  if(circle){const n=2+Math.floor(94*m.range(21.5,26));const p=ring.slice(0,n).map(([x,y])=>place(v,x,y));group(ctx,{opacity:rise},()=>{line(ctx,p,"rgba(255,150,120,.28)",13);line(ctx,p,red,4.5);});}
  if(name)group(ctx,{opacity:name},()=>{
    const o=place(v,0,0);
    for(const [z,s] of [[[0,1],"i"],[[0,-1],"−i"],[[1,0],"1"],[[-1,0],"−1"]]){const p=place(v,...z);if(m.t>21&&s==="i"||s==="i"&&m.t>8)line(ctx,[o,p],cream,3,[4,8]);dot(ctx,...p,8,s.includes("i")?red:"#ffd67a","#ffffff",2.5);text(ctx,s,p[0]+(z[0]>=0?34:-36),p[1]+(z[1]<0?22:-4),{size:44,face:"Fraunces"});}
    dot(ctx,...o,7,"#ffffff",ink,2.5);
  });
  if(m.t>33){const o=m.range(33,35)*(1-m.range(41,42.5));if(o)group(ctx,{opacity:o},()=>{for(const x of [-1,1]){const [a]=place(v,x);line(ctx,[[a,0],[a,H]],"rgba(255,170,140,.7)",3,[3,9]);}line(ctx,curve(x=>chain(x,41)),mint,4);});}
}
sequence([
  {paint:gentle,paper:"night",width:W,height:H,lines:[
    [0,"Ein sanfter Hügel. Keine Ecke, keine Lücke, keine Steilwand.","1 / (1 + x²)"],
    [8,"Du willst seine Höhe nur mit Malnehmen und Addieren ausrechnen. Dafür gibt es eine Kette aus Summanden.","1 − x² + x⁴ − x⁶ + …"],
    [18.5,"Jeder neue Summand schmiegt sich enger an den Hügel. Mit 41 passt die Kette zwischen minus eins und eins fast überall."],
    [29,"Dann ist Schluss. Einen Schritt vom Gipfel entfernt versagt die Kette, egal wie lang sie ist."],
    [39,"Dabei ist der Hügel dort völlig harmlos. Wer hält die Formel auf?"]]},
  {paint:beside,paper:"night",width:W,height:H,lines:[
    [46.5,"Schau neben den Weg. Auch dort liegen Zahlen. Eine von ihnen heißt i, und ihr Quadrat ist minus eins.","i² = −1"],
    [57,"Setz sie ein. Unter dem Bruchstrich steht null, und an zwei Stellen wächst ein Turm in den Himmel.","1 + i² = 0"],
    [67,"Beide stehen genau einen Schritt vom Start entfernt. Weiter als bis zum nächsten Turm reicht die Kette in keine Richtung."],
    [78,"Auf deinem Weg siehst du keinen Turm. Du merkst nur, dass die Formel vor ihm endet."],
    [87,"Manchmal liegt der Grund neben der Linie, auf der du suchst."]]}
],{cover:75});
