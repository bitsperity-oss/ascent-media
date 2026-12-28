import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,board,sand,nest,ant,where,spot,trail,east,north,RUN,NEST,group,line,polygon,dot,box,label,glow,oval } from "./desert.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc",rose="#ff9a7d",ink="#4a2413";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
const plain=(ctx,s,x,y,o={})=>text(ctx,s,x,y,{color:ink,halo:"#f6dcaa",...o});
const FOOD=spot(where(RUN)),HOME=Math.atan2(NEST[1]-FOOD[1],NEST[0]-FOOD[0]);
function crumb(ctx,x,y){oval(ctx,x+2,y+3,11,7,"#8a5a3055");oval(ctx,x,y,10,7,"#fff0b8");}
function walk({ctx,m}){
  ctx.drawImage(sand,0,0,W,H);nest(ctx);const t=Math.min(RUN,m.range(0,11,q=>q)*RUN),back=m.range(13.5,19,q=>q),p=spot(where(t)),q=spot(where(Math.min(RUN,t+.05))),r=spot(where(Math.max(0,t-.05)));
  if(back<=0)crumb(ctx,...FOOD);
  group(ctx,{opacity:1-.45*m.range(12.5,14)},()=>line(ctx,trail(t),"#9a5f30",4,[3,9]));
  if(back>0){const x=mix(FOOD[0],NEST[0],back),y=mix(FOOD[1],NEST[1],back);line(ctx,[FOOD,[x,y]],"#c9442f",6);crumb(ctx,x+30*Math.cos(HOME),y+30*Math.sin(HOME));ant(ctx,x,y,HOME,m.t*18,1.25);}
  else ant(ctx,...p,t<RUN?Math.atan2(q[1]-r[1],q[0]-r[0]):mix(Math.atan2(q[1]-r[1],q[0]-r[0]),HOME,m.range(12,13)),t<RUN?m.t*18:0,1.25);
}
const GX=64,GW=520,GY=236,TX=t=>GX+t/RUN*GW,VY=v=>GY-v*1.72;
function strips(ctx,f,n,upto,one=0){
  const w=RUN/n;
  for(let i=0;i<n;i++){const a=i*w,b=Math.min(upto,(i+1)*w);if(b<=a)break;const v=f((i+.5)*w);box(ctx,TX(a),Math.min(GY,VY(v)),Math.max(.8,TX(b)-TX(a)-(n<60?1.5:-.3)),Math.abs(VY(v)-GY),v>0?"#9fe0dcb8":"#ff9a7db8",0,n<60?(v>0?sea:rose):undefined);}
}
const total=(n,upto)=>{let s=0;const w=RUN/n;for(let i=0;i*w<upto;i++)s+=east((i+.5)*w)*(Math.min(upto,(i+1)*w)-i*w);return s;};
function count({ctx,m}){
  ctx.drawImage(board,0,0,W,H);const first=m.range(1.5,3),run=m.range(8.5,18,q=>q)*RUN,fine=m.range(19.5,23),n=fine<=0?16:Math.round(16*Math.pow(18,fine)),w=RUN/16,upto=Math.max(first*w,run);
  if(upto>0)strips(ctx,east,n,upto);
  const curve=Array.from({length:241},(_,i)=>[TX(i*RUN/240),VY(east(i*RUN/240))]);group(ctx,{opacity:.95},()=>line(ctx,curve.slice(0,Math.max(2,Math.round(241*m.range(.2,1.8)))),cream,4));
  line(ctx,[[GX-14,GY],[GX+GW+14,GY]],cream,3);
  text(ctx,"Tempo",GX+2,38,{align:"left",size:36});
  const hint=m.range(3,4)*(1-m.range(7.6,8.4));if(hint>0)group(ctx,{opacity:hint},()=>{const x=TX(w);text(ctx,"Tempo · Zeit",x+36,GY+150,{align:"left",size:44,color:sea});line(ctx,[[TX(w/2),GY-40],[TX(w/2),GY+150],[x+26,GY+150]],sea,3);});
  if(run>.2)group(ctx,{opacity:m.range(8.5,9.5)},()=>{const x=total(n,run),bx=740,by=430,h=v=>v*.6;line(ctx,[[bx-60,by],[bx+60,by]],cream,3);box(ctx,bx-34,by-h(x),68,h(x),gold,4);text(ctx,"nach Osten",bx,38,{size:36,color:gold});text(ctx,String(Math.round(x)),bx,by-h(x)-30,{size:44,color:gold});});
  if(run>4.2)group(ctx,{opacity:m.range(12,13)},()=>text(ctx,"zurück",TX(5.25),GY-34,{color:rose,size:36}));
}
function sums({ctx,m}){
  ctx.drawImage(sand,0,0,W,H);nest(ctx);group(ctx,{opacity:.5},()=>line(ctx,trail(RUN),"#9a5f30",4,[3,9]));
  const a=m.range(1,2.8),b=m.range(3,4.8),c=m.range(5.5,7),corner=[FOOD[0],NEST[1]];
  line(ctx,[NEST,[mix(NEST[0],corner[0],a),NEST[1]]],"#1f7d78",7);if(b>0)line(ctx,[corner,[corner[0],mix(corner[1],FOOD[1],b)]],"#8a5a10",7);
  if(a>.5)group(ctx,{opacity:m.range(2,3)},()=>plain(ctx,Math.round(where(RUN)[0])+" nach Osten",(NEST[0]+corner[0])/2+20,NEST[1]+42,{color:"#17625e"}));
  if(b>.5)group(ctx,{opacity:m.range(4,5)},()=>["nach Norden",String(Math.round(where(RUN)[1]))].forEach((s,i)=>plain(ctx,s,corner[0]+20,(corner[1]+FOOD[1])/2+20-i*42,{color:"#744a08",align:"left",size:35})));
  if(c>0)line(ctx,[FOOD,[mix(FOOD[0],NEST[0],c),mix(FOOD[1],NEST[1],c)]],"#c9442f",8);
  ant(ctx,...FOOD,HOME,0,1.25);
}
function test({ctx,m}){
  ctx.drawImage(sand,0,0,W,H);const y=236,nx=360,fx=770,go=m.range(9.5,15,q=>q),stilt=m.range(3.5,5),x=mix(fx,112,go);
  nest(ctx,nx,y,1.15);plain(ctx,"Nest",nx,y+96);plain(ctx,"Futter",fx-6,y+96);line(ctx,[[fx,y],[x,y]],"#c9442f",5,[4,10]);
  ant(ctx,x,y,Math.PI,go>0&&go<1?m.t*16:0,2.1,stilt);
  if(go>=1)group(ctx,{opacity:m.range(15,16)},()=>plain(ctx,"zu weit",142,y-86,{color:"#a5301f",size:46}));
}
function drive({ctx,m}){
  const t=m.reduced?3:m.t;ctx.fillStyle="#0c1424";ctx.fillRect(0,0,W,H);const c=[440,214];
  for(let k=26;k>=0;k--){const z=k+1-(t*2.2)%1,s=1/z;if(z<.35)continue;const r=520*s;polygon(ctx,Array.from({length:33},(_,i)=>{const a=Math.PI+i/32*Math.PI;return [c[0]+Math.cos(a)*r*1.05,c[1]+Math.sin(a)*r*.86+90*s];}),undefined,k%2?"#33456a":"#24324f",Math.max(1,34*s));for(const q of [-1,1])glow(ctx,c[0]+q*r*.62,c[1]-r*.42,Math.min(90,60*s+3),.9);}
  polygon(ctx,[[c[0]-6,c[1]+4],[c[0]+6,c[1]+4],[W+130,H],[-130,H]],"#1a2438");
  for(let k=0;k<9;k++){const z=k+1-(t*2.2)%1,z2=z+.45;if(z>.55)polygon(ctx,[[c[0]-9/z,c[1]+250/z],[c[0]+9/z,c[1]+250/z],[c[0]+9/z2,c[1]+250/z2],[c[0]-9/z2,c[1]+250/z2]],"#e8eef5");}
  const o=m.range(1.5,2.5);group(ctx,{opacity:o},()=>{box(ctx,560,232,286,204,"#0a0f1a",18,"#5d6f94");box(ctx,574,246,258,176,"#17324a",10);const s=(t*.05)%1,road=[[600,410],[660,372],[700,322],[752,300],[806,262]];line(ctx,road,"#4f7391",17);const n=Math.min(3.999,(.12+s*.8)*4),i=Math.floor(n),u=n-i,p=[0,1].map(q=>mix(road[i][q],road[i+1][q],u));line(ctx,[...road.slice(0,i+1),p],gold,7);glow(ctx,...p,30);dot(ctx,...p,10,"#ffffff","#2f7fd0",5);});
}

sequence([
  {paint:walk,paper:"night",width:W,height:H,lines:[
    [0,"Eine Ameise sucht in der Wüste nach Futter. Kreuz und quer, ohne Weg und ohne Schild."],
    [11.5,"Dann findet sie etwas. Und läuft schnurgerade nach Hause. Woher kennt sie die Richtung?"]]},
  {paint:count,paper:"night",width:W,height:H,lines:[
    [21.5,"Stell dir vor, sie zählt mit. In jedem kurzen Moment: Tempo mal Zeit. Das ist ein schmaler Streifen."],
    [30,"Läuft sie nach Osten, kommt der Streifen dazu. Läuft sie nach Westen, geht er wieder ab."],
    [40.5,"Je schmaler die Streifen, desto genauer wird die Summe. Am Ende ist sie die Fläche unter der Kurve.","x = ∫ v(t) dt"]]},
  {paint:sums,paper:"night",width:W,height:H,lines:[
    [50.5,"Einmal für Osten, einmal für Norden, und sie weiß, wo sie steht. Der Rückweg ist genau der umgekehrte Pfeil."]]},
  {paint:test,paper:"night",width:W,height:H,lines:[
    [60,"Stimmt das? Forscher setzten Ameisen am Futterplatz auf winzige Stelzen."],
    [69.5,"Ihre Schritte wurden länger. Und sie liefen am Nest vorbei. Offenbar zählen sie wirklich mit."]]},
  {paint:drive,paper:"night",width:W,height:H,lines:[
    [79.5,"Auch ein Auto kann im Tunnel, wo kein Satellit hinsieht, so weiterrechnen: Tempo mal Zeit, Streifen für Streifen."],
    [89,"Aus lauter kleinen Schritten wird ein Ort."]]}
],{cover:42});
