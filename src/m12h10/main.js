import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,TURN,board,terrace,table,pose,gap,balance,group,line,polygon,dot,label,glow } from "./table.js";

const cream="#fff3cf",gold="#ffcf5c",sea="#5cc4d6",red="#ff5f4a";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
const big={x:440,y:340,s:172,rx:3.3,ry:1.7,front:2.1},cafe=terrace(big);
const small={x:226,y:318,s:134,rx:1.62,ry:1.62,n:22,m:22},plate=terrace(small,{stars:false});
const rock=t=>.5+.5*Math.sin(t*2.9)*Math.min(1,Math.abs(Math.sin(t*2.9))*3);
function wobble({ctx,m}){
  ctx.drawImage(cafe,0,0,W,H);const u=m.range(13,17.5),a=u*balance,lean=m.reduced?0:mix(rock(m.t),0,m.range(11.5,12.8));
  table(ctx,big,pose(a,lean));
}
function gaugeAxes(ctx){line(ctx,[[492,92],[492,392]],cream,3);line(ctx,[[492,G(0)],[850,G(0)]],cream,3);}
const G=v=>242-v*330,A=a=>mix(500,832,a/TURN);
function pairs({ctx,m}){
  ctx.drawImage(plate,0,0,W,H);const u=m.range(12.5,17),a=u*TURN,p=pose(a,0);table(ctx,small,p,{pairs:1,cup:false});
  const show=(o,c1,c2,n1,n2)=>{if(o>0)group(ctx,{opacity:o},()=>{dot(ctx,540,196,17,c1,cream,3);text(ctx,n1+" steht",576,196,{align:"left",size:44});dot(ctx,540,270,17,c2,red,5);text(ctx,n2+" schwebt",576,270,{align:"left",size:44});});};
  show(m.range(3,4)*(1-m.range(12,13)),sea,gold,"Blau","Gold");show(m.range(17.2,18.2),gold,sea,"Gold","Blau");
}
function graph({ctx,m}){
  ctx.drawImage(plate,0,0,W,H);const u=m.range(1.5,9,t=>t),find=m.range(14,17),a=find>0?mix(TURN,balance,find):u*TURN;table(ctx,small,pose(a,0),{pairs:1,cup:false});
  gaugeAxes(ctx);const v=u*TURN,p=Array.from({length:Math.max(2,Math.ceil(u*60)+1)},(_,i)=>v*i/Math.max(1,Math.ceil(u*60)));
  line(ctx,p.map(q=>[A(q),G(gap(q))]),"#ffffff",6);
  text(ctx,"Lücke",508,62,{align:"left",size:40});text(ctx,"0°",506,430,{size:36});text(ctx,"90°",826,430,{size:36});
  for(const [q,o,c] of [[0,m.range(.8,1.5),gold],[TURN,m.range(8.8,9.6),sea]])if(o>0)group(ctx,{opacity:o},()=>{line(ctx,[[A(q),G(0)],[A(q),G(gap(q))]],red,5);dot(ctx,A(q),G(gap(q)),11,c,"#ffffff",3);});
  const x=A(a),y=G(gap(a));glow(ctx,x,y,30);dot(ctx,x,y,9,"#ffffff");
  const n=m.range(16.8,17.8);if(n>0)group(ctx,{opacity:n},()=>{glow(ctx,A(balance),G(0),60);dot(ctx,A(balance),G(0),13,"#ffffff",red,4);text(ctx,"0",A(balance)+28,G(0)-44,{size:64,color:gold,face:"Fraunces"});});
}
function still({ctx,m}){ctx.drawImage(cafe,0,0,W,H);const o=m.range(1,2);table(ctx,big,pose(balance,0),{pairs:m.t<8});}

sequence([
  {paint:wobble,paper:"night",width:W,height:H,lines:[
    [0,"Der Tisch wackelt schon wieder. Drei Beine stehen immer, denn durch drei Punkte geht eine Ebene. Das vierte hat Pech."],
    [12,"Einen Bierdeckel brauchst du nicht. Dreh einfach den Tisch."]]},
  {paint:pairs,paper:"night",width:W,height:H,lines:[
    [21,"Warum hilft das? Färbe zwei gegenüberliegende Beine golden und die anderen blau. Hier steht Blau, und unter Gold ist eine Lücke."],
    [33,"Nach einer Vierteldrehung stehen die Füße auf denselben vier Stellen, nur die Paare haben getauscht."]]},
  {paint:graph,paper:"night",width:W,height:H,lines:[
    [44.5,"Zeichne die Lücke mit, während du drehst. Schwebt Gold, zählt sie positiv, schwebt Blau, negativ."],
    [54.5,"Der Boden hat keine Stufen, also springt auch die Lücke nicht. Auf dem Weg von plus nach minus muss sie durch null."]]},
  {paint:still,paper:"night",width:W,height:H,lines:[
    [66,"Dort stehen alle vier Füße. Der Tisch ist vielleicht schief, aber er wackelt nicht mehr."],
    [76,"Das klappt, wenn der Tisch quadratisch ist, seine Beine gleich lang sind und der Boden keine Stufen hat. Probier es aus!"]]}
],{cover:4});
