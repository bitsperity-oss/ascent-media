import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,sky,board,brain,salmon,scannerBack,scannerFront,photo,cup,group,line,dot,box,label,glow,layer,random } from "./fish.js";

const cream="#fff3cf",ink="#0a1522",hot="#ff7a45";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:40,color:cream,weight:600,halo:ink,haloWidth:7,...o});
function lab({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);box(ctx,0,372,W,91,"#0c1727");
  const x=mix(640,436,m.range(.5,5)),kind=Math.floor(Math.max(0,m.t-5)/3)%2;
  group(ctx,{x:235,y:222},()=>scannerBack(ctx));
  box(ctx,x-250,286,520,16,"#c5d2dc",8);box(ctx,520,302,34,72,"#7d91a3",4);
  group(ctx,{x,y:216},()=>salmon(ctx));
  group(ctx,{x:235,y:222},()=>scannerFront(ctx));
  const o=m.range(4.6,5.6);group(ctx,{x:726,y:92,angle:.04,opacity:o},()=>photo(ctx,kind));
}
const cells=[[0,0],[1,0],[0,1]],spine=[[7,1],[8,1]];
function lights(ctx,on){group(ctx,{opacity:on},()=>{for(const [i,j] of [...cells,...spine]){const s=17,x=brain[0]-12+i*s,y=brain[1]-14+j*s;glow(ctx,x+s/2,y+s/2,30,.8,"255,120,60");box(ctx,x,y,s-1,s-1,hot,2,"#ffe0a8");}});}
function scan(ctx,{opacity=1,on=0,shut=0}={}){group(ctx,{x:452,y:236,sx:1.28,opacity},()=>{
  salmon(ctx,1);
  ctx.globalAlpha*=.24;for(let x=-323;x<330;x+=17)line(ctx,[[x,-126],[x,110]],"#d8ecff",.8);for(let y=-121;y<112;y+=17)line(ctx,[[-323,y],[323,y]],"#d8ecff",.8);
  ctx.globalAlpha/=.24;lights(ctx,on*(1-shut));
});}
function picture({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const beat=m.reduced?1:.5+.5*Math.tanh(4*Math.sin((m.t-1.4)*1.55)),on=m.range(1,1.8)*beat;
  scan(ctx,{on});group(ctx,{x:112,y:80,sx:.82,opacity:.25+.75*on},()=>photo(ctx,0));
}
const COLS=112,ROWS=72,pitch=5.6;
const field=layer(COLS*pitch,ROWS*pitch,g=>{const r=random(64);for(let j=0;j<ROWS;j++)for(let i=0;i<COLS;i++){const v=.16+.42*r();box(g,i*pitch+.6,j*pitch+.6,pitch-1.2,pitch-1.2,`rgba(150,190,220,${v.toFixed(2)})`,1);}},1.6);
// Eight rounds of pure noise: every cell errs with chance 1/1000.
const rounds=Array.from({length:8},(_,k)=>{const r=random(700+k),hits=[];for(let i=0;i<COLS*ROWS;i++)if(r()<.001)hits.push([i%COLS,Math.floor(i/COLS)]);return hits;});
const cluster=[[24,29],[25,29],[24,30],[25,30],[26,30],[25,31],[61,35],[62,35],[63,35],[62,36],[88,14],[89,14],[88,15],[40,58],[41,58],[41,59]];
function noise({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);const X=24,Y=30,o=m.range(0,1);
  group(ctx,{opacity:o},()=>ctx.drawImage(field,X,Y,COLS*pitch,ROWS*pitch));
  const real=m.range(17.6,18.4),show=m.range(10.8,11.6)*(1-real),k=m.reduced?0:Math.floor(Math.max(0,m.t-11)/1.1)%rounds.length;
  const mark=(list,a)=>{if(a)group(ctx,{opacity:a},()=>list.forEach(([i,j])=>{const x=X+(i+.5)*pitch,y=Y+(j+.5)*pitch;glow(ctx,x,y,20,.8,"255,120,60");box(ctx,x-4.5,y-4.5,9,9,hot,1.5,"#ffe0a8");}));};
  mark(rounds[k],show);mark(cluster,real);
  const side=768;text(ctx,"8064",side,110,{size:58});text(ctx,"Fragen",side,158);
  if(m.t>10.8){text(ctx,real>.5?"16":"rund 8",side,284,{size:58,color:"#ffb185"});text(ctx,real>.5?"im Lachs":"Irrtümer",side,332,{color:"#ffb185"});}
}
const tints=["#8fb08a","#c99a5b","#b8695b","#9a83b5","#7fa9b0","#c7b35a"],picked=13;
const runs=(()=>{const r=random(12),a=Array.from({length:100},(_,i)=>i<64);for(let i=99;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;})();
function tea({ctx,m}){
  ctx.drawImage(board,0,0,W,H);const slide=m.range(9,10.5),strict=m.range(19.5,21),end=m.range(9.2,10.4);
  for(let i=0;i<20;i++){const a=m.stagger(i,.09,.3,.5);if(!a)continue;const x=mix(132+(i%5)*154,66+(i%5)*88,slide),y=mix(72+Math.floor(i/5)*106,88+Math.floor(i/5)*96,slide);
    group(ctx,{x,y,sx:mix(1.15,.92,slide),opacity:a},()=>cup(ctx,i===picked?m.range(5.8,6.8)*(1-strict):0,tints[i%6]));}
  if(end)group(ctx,{opacity:end*(1-strict)},()=>{runs.forEach((g,i)=>{const a=m.stagger(i,.035,10,.3);if(a)dot(ctx,520+(i%10)*33,62+Math.floor(i/10)*33,12*a,g?"#ffcf5c":"#7f9c9a55");});text(ctx,"64 von 100",668,420,{size:44,color:"#ffdf8f"});});
  if(strict)group(ctx,{opacity:strict},()=>{text(ctx,"5 von 100",676,130,{size:46});line(ctx,[[676,166],[676,232]],"#ffdf8f",4);line(ctx,[[660,214],[676,234],[692,214]],"#ffdf8f",4);text(ctx,"1 von 400",676,280,{size:52,color:"#ffdf8f"});text(ctx,"je Tee",676,332);});
}
function quiet({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);scan(ctx,{on:1,shut:m.range(1.2,3.4),opacity:1-.3*m.range(8.6,9.6)});
  const o=m.range(3.4,4.4);if(o)group(ctx,{opacity:o},()=>text(ctx,"0 von 8064",440,424,{size:52,color:"#ffdf8f"}));
}
sequence([
  {paint:lab,paper:"night",width:W,height:H,lines:[
    [0,"Ein Lachs liegt im Hirnscanner. Forschende zeigen ihm Fotos und fragen, was die Menschen darauf wohl fühlen."],
    [10.5,"Der Lachs antwortet nicht. Er ist tot. Diesen Versuch gab es wirklich."]]},
  {paint:picture,paper:"night",width:W,height:H,lines:[
    [17.5,"Trotzdem leuchten im Bild Stellen in seinem Gehirn auf, passend zu den Fotos. Denkt ein toter Fisch?"]]},
  {paint:noise,paper:"night",width:W,height:H,lines:[
    [28,"Der Computer prüft 8064 kleine Würfel, jeden für sich. Bei jedem darf er sich in einem von tausend Fällen irren."],
    [39,"Einmal ist das selten. Bei so vielen Fragen sind rund acht Fehlalarme zu erwarten.","8064 · 0,001 ≈ 8"],
    [45.5,"Im Lachs waren es 16. Nachbarn rauschen ähnlich, darum treten Fehlalarme gern in Gruppen auf."]]},
  {paint:tea,paper:"night",width:W,height:H,lines:[
    [52,"Das geht auch mit Tee. Zwanzig Sorten, alle wirkungslos, jede auf dem 5-Prozent-Niveau geprüft."],
    [61,"In rund 64 von 100 solchen Versuchsreihen sieht mindestens eine Sorte wie ein Treffer aus.","1 − 0,95²⁰ ≈ 0,64"],
    [71,"Wer oft fragt, muss strenger urteilen. Ein Weg: Teile das erlaubte Risiko durch die Zahl der Fragen.","0,05 / 20 = 0,0025"]]},
  {paint:quiet,paper:"night",width:W,height:H,lines:[
    [81,"Als die Forschenden die vielen Prüfungen berücksichtigten, blieb im Lachs kein einziger Punkt übrig."],
    [89,"Frag bei jedem erstaunlichen Fund, wie oft vorher gesucht wurde."]]}
],{cover:24});
