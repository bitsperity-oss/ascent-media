import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,HALF,board,sky,ring,section,annulus,glow,planet,group,line,dot,label } from "./ring.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
const R1=3.7,R2=6.2,bore=R=>Math.sqrt(R*R-HALF*HALF);
function drill({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const k=33,y=236,one=m.range(2,6),two=m.range(11.5,16.5),show=m.range(9,10.5);
  ring(ctx,190,y,R1,bore(R1)*one,k);
  if(show>0)group(ctx,{opacity:show},()=>ring(ctx,640,y,R2,bore(R2)*two,k));
  const o=m.range(6,7);
  if(o>0)group(ctx,{opacity:o},()=>{const h=HALF*k*.94,right=m.range(16.5,17.5);for(const s of [-1,1])line(ctx,[[332,y+s*h],[mix(414,418,right),y+s*h]],gold,3);line(ctx,[[373,y-h],[373,y-26]],gold,4);line(ctx,[[373,y+26],[373,y+h]],gold,4);text(ctx,"6 cm",373,y,{color:gold,size:36});});
}
const X1=170,X2=694,K=21;
function slices({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const z=m.t<20?0:m.reduced?2:2*Math.sin((m.t-20)*.62),o=m.range(.5,1.5),q=m.range(3,4.5),top=82;
  group(ctx,{opacity:o},()=>{for(const [x,R] of [[X1,R1],[X2,R2]]){section(ctx,x,top,R,K);}});
  if(q>0)group(ctx,{opacity:q},()=>{
    for(const [x,R] of [[X1,R1],[X2,R2]]){
      line(ctx,[[x-(R+.7)*K,top-z*K],[x+(R+.7)*K,top-z*K]],sea,4);
      annulus(ctx,x,308,R,z,K,"#3f9e92");
    }
    text(ctx,"y = "+(z<-.05?"−":"")+Math.abs(z).toFixed(1).replace(".",",").replace(",0",""),440,top,{color:sea,size:36});
  });
  const same=m.range(18.5,20);
  if(same>0)group(ctx,{opacity:same},()=>{text(ctx,"=",440,250,{size:64,face:"Fraunces",color:gold});text(ctx,(Math.PI*(9-z*z)).toFixed(1).replace(".",",")+" cm²",440,322,{size:42,color:gold});});
}
function shrink({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const u=m.range(4,9.5),R=mix(R2,3.0001,u),k=33,o=m.range(10,11);
  ring(ctx,440-150*o,236,R,bore(R),k);
  if(o>0)group(ctx,{opacity:o},()=>text(ctx,"113 cm³",640,236,{face:"Fraunces",size:78,color:gold}));
}
function world({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const x=mix(440,250,m.range(9.5,11.5)),y=231,r=172,u=m.range(1.5,5),o=m.range(11,12.5);
  planet(ctx,x,y,r,m.reduced?0:m.t*.05);
  if(u>0){ctx.save();ctx.beginPath();ctx.ellipse(x,y,r+3,(r+3)*.2,0,Math.PI,Math.PI-Math.PI*u,true);ctx.lineCap="round";ctx.lineWidth=11;ctx.strokeStyle="#ffd36b55";ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle="#ffe9a8";ctx.stroke();ctx.restore();}
  group(ctx,{opacity:m.range(5,6)*(1-m.range(9,9.6))},()=>text(ctx,"40 000 km",440,436,{halo:"#0b1530"}));
  if(o>0)group(ctx,{opacity:o},()=>{
    const px=x+r*.93,py=y+13;line(ctx,[[px,py-7],[560,112]],"#fff3cf70",2);line(ctx,[[px,py+7],[560,350]],"#fff3cf70",2);
    dot(ctx,660,231,154,"#0c1833",gold,5);
    ctx.save();ctx.beginPath();ctx.arc(660,231,151,0,7);ctx.clip();
    ctx.fillStyle="#ffd36b";ctx.fillRect(588,70,26,330);ctx.fillStyle="#fff0bd";ctx.fillRect(588,70,6,330);
    glow(ctx,718,231,92,1,"140,190,255");dot(ctx,718,231,28,"#8fb8ff33","#b9d2ff99",2);dot(ctx,718,231,6,"#ffffff");ctx.restore();
    text(ctx,"Ring",630,128,{size:34,color:gold,halo:"#0c1833",align:"left"});text(ctx,"Atom",718,292,{size:34,halo:"#0c1833"});
  });
}

sequence([
  {paint:drill,paper:"night",width:W,height:H,lines:[
    [0,"Bohr ein Loch mitten durch eine Holzkugel. Übrig bleibt ein Ring, genau sechs Zentimeter hoch."],
    [9,"Jetzt eine viel größere Kugel. Bohr so weit, bis auch ihr Ring sechs Zentimeter hoch ist."],
    [18.5,"In welchem Ring steckt mehr Holz?"]]},
  {paint:slices,paper:"night",width:W,height:H,lines:[
    [24,"Schneide beide Ringe in derselben Höhe y durch. Von oben siehst du jedes Mal einen Kreisring."],
    [33,"Außen begrenzt ihn die Kugel mit dem Radius R, innen das Loch. Zieh die Kreisflächen voneinander ab.","π(R² − y²) − π(R² − 3²) = π(9 − y²)"],
    [43,"Das R ist verschwunden! In jeder Höhe sind beide Schnitte gleich groß. Nach Cavalieri also auch beide Ringe."]]},
  {paint:shrink,paper:"night",width:W,height:H,lines:[
    [55,"Dann ist es egal, welche Kugel du nimmst. Nimm die kleinste, bei der das Loch ganz verschwindet."],
    [65,"Jeder solche Ring hat so viel Holz wie eine Kugel, die sechs Zentimeter dick ist.","V = 36π cm³"]]},
  {paint:world,paper:"night",width:W,height:H,lines:[
    [73,"Sogar ein Ring aus der Erdkugel. Sechs Zentimeter hoch, 40 000 Kilometer lang, und doch nur 113 Kubikzentimeter."],
    [83,"Wie passt das zusammen? Er ist unvorstellbar dünn, dünner als ein Atom."]]}
],{cover:20});
