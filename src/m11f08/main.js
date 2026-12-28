import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,board,dusk,flock,falcon,project,bird,FALCON,group,line,polygon,dot,label,glow } from "./flock.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc",rose="#ff9a7d",blue="#a9c4ff";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
function evening({ctx,m}){ctx.drawImage(dusk,0,0,W,H);flock(ctx,9+(m.reduced?4:m.t*.45),3);}
const me=[330,256],others=[[380,318,-.2],[232,352,-.12],[480,404,-.3],[640,372,-.22],[566,276,-.28],[668,222,-.12],[366,420,-.18]];
const near=others[0],mean=others.reduce((s,o)=>[s[0]+o[0]/7,s[1]+o[1]/7],[0,0]);
const a=[-72,-90],b=[168,-34],c=[(mean[0]-me[0])*.86,(mean[1]-me[1])*.86],sum=[a[0]+b[0]+c[0],a[1]+b[1]+c[1]];
const tip=(from,by,u=1)=>[from[0]+by[0]*u,from[1]+by[1]*u];
function shot(ctx,from,by,u,color,width=8){if(u<.04)return;const to=tip(from,by,u),q=Math.atan2(by[1],by[0]),h=width*3,end=[to[0]-h*.8*Math.cos(q),to[1]-h*.8*Math.sin(q)];line(ctx,[from,end],color,width);polygon(ctx,[to,...[-1,1].map(k=>[to[0]-h*Math.cos(q+k*.5),to[1]-h*Math.sin(q+k*.5)])],color);}
function arrows({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const flap=m.reduced?.8:.5+.5*Math.abs(Math.sin(m.t*5)),chain=m.range(26.5,30),out=m.range(31,33),one=m.range(1,2.5),two=m.range(9,10.5),three=m.range(18,19.5);
  others.forEach(([x,y,t],i)=>{bird(ctx,x,y,2.9,t,flap,i===0&&m.t<8?"#ffb79f":"#a9bfc4");if(two>0&&m.t<17)shot(ctx,[x+18,y+18*Math.tan(t)],[62*Math.cos(t),62*Math.sin(t)],two,"#9fe0dc99",4);});
  if(three>0&&chain<1)group(ctx,{opacity:three*(1-chain)},()=>{for(const [x,y] of others)line(ctx,[[x,y],mean],"#a9c4ff66",2,[6,7]);glow(ctx,...mean,30,.7,"169,196,255");dot(ctx,...mean,9,blue,"#10231f",3);});
  const p2=tip(me,a,chain),p3=tip(p2,b,chain);
  shot(ctx,me,a,one,rose);shot(ctx,p2,b,two,sea);shot(ctx,p3,c,three,blue);
  if(out>0){glow(ctx,...tip(me,sum),44);shot(ctx,me,sum,out,gold,13);}
  bird(ctx,...me,4.2,mix(-.1,Math.atan2(sum[1],sum[0]),out),flap,gold);
  const say=(s,o,color)=>{if(o>0)group(ctx,{opacity:o},()=>text(ctx,s,30,50,{align:"left",size:50,face:"Fraunces",color}));};
  say("Abstand",one*(1-m.range(8,8.8)),rose);say("Richtung",two*(1-m.range(17,17.8)),sea);say("Mitte",three*(1-m.range(26,26.8)),blue);say("Summe",out,gold);
}
function together({ctx,m}){
  ctx.drawImage(dusk,0,0,W,H);flock(ctx,m.t);
  const u=m.t-FALCON;if(u>-1&&u<8){const [x,y,s]=project(falcon(m.t)),[p,q]=project(falcon(m.t+.1));bird(ctx,x,y,s*3,Math.atan2(q-y,p-x),.8,"#7b1f2a");}
}

sequence([
  {paint:evening,paper:"night",width:W,height:H,lines:[
    [0,"Abends über den Feldern. Tausende Stare fliegen wie ein einziges Wesen. Wer gibt die Richtung vor?"],
    [10,"Niemand. Jeder achtet nur auf ungefähr sieben Nachbarn. Drei Pfeile genügen, um das nachzubauen."]]},
  {paint:arrows,paper:"night",width:W,height:H,lines:[
    [20,"Erstens: Abstand halten. Weg von dem, der zu nah ist."],
    [28,"Zweitens: mitfliegen, so schnell und dorthin, wohin die Nachbarn im Mittel fliegen."],
    [37,"Drittens: zusammenbleiben. Hin zur Mitte der Nachbarn."],
    [45.5,"Jetzt hängst du die drei Pfeile aneinander. Ihre Summe sagt, wohin der Vogel als Nächstes fliegt.","s = a + b + c"]]},
  {paint:together,paper:"night",width:W,height:H,lines:[
    [56,"Das machen nun alle zugleich. Am Anfang fliegt jeder, wohin er will."],
    [65,"Und dann wird daraus ein Schwarm. Ohne Befehl, ohne Plan."],
    [75,"Kommt ein Falke, weichen nur die Nächsten aus. Die anderen folgen ihren Nachbarn."],
    [87,"Keiner kennt das Ganze. Es entsteht, weil jeder auf die achtet, die neben ihm fliegen."]]}
],{cover:72});
