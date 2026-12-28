import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,HALF,PIVOT,board,colors,roots,step,look,level,place,f,next,goal,group,line,dot,box,label,trace,glow } from "./map.js";

const cream="#fff3cf",ink="#0d1733";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:ink,haloWidth:7,...o});
const X=x=>440+x*205,Yv=y=>206-y*112;
function hops(ctx,x0,u,color,n=5){
  const p=[];let x=x0;for(let i=0;i<n;i++){p.push([X(x),Yv(0)],[X(x),Yv(f(x))]);x=next(x);}p.push([X(x),Yv(0)]);
  const s=u*(p.length-1),k=Math.floor(s),way=p.slice(0,k+1);if(k<p.length-1)way.push([mix(p[k][0],p[k+1][0],s-k),mix(p[k][1],p[k+1][1],s-k)]);
  line(ctx,way,color,4.5);dot(ctx,X(x0),Yv(0),9,color,ink,3);if(u>0){glow(ctx,...way.at(-1),26);dot(ctx,...way.at(-1),7,"#ffffff");}
}
const near=[[.4,2],[.46,0],[.5,1]];
function curve({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  line(ctx,[[20,Yv(0)],[860,Yv(0)]],cream,3);line(ctx,Array.from({length:121},(_,i)=>{const x=-1.62+i*.027;return [X(x),Yv(f(x))];}),"#dfe9ff",6);
  [1,-1,0].forEach((x,i)=>dot(ctx,X(x),Yv(0),12,colors[i],cream,4));
  const first=1-m.range(11,12);if(first>0)group(ctx,{opacity:first},()=>hops(ctx,-1.55,m.range(2,10,t=>t),cream,3));
  near.forEach(([x,c],i)=>{const t=12.5+i*3;if(m.t>t)group(ctx,{opacity:1-.6*(i<2?m.range(t+3,t+3.6):0)},()=>hops(ctx,x,m.range(t,t+2.6,q=>q),colors[c]));});
  const o=m.range(12,12.8);if(o>0)group(ctx,{opacity:o},()=>{const y=404;line(ctx,[[X(.4)-4,y-52],[X(.5)+4,y-52]],cream,4);line(ctx,[[X(.45),Yv(0)+20],[X(.45),y-54]],cream,2,[5,7]);text(ctx,"Start: 0,40   0,46   0,50",X(.45),y-14,{size:38});});
}
const tour=[[1.35,1.05],[-1.75,.55],[.62,-1.05]].map(p=>{const list=[p];for(let i=0;i<7;i++)list.push(step(list[i]));return list;});
function flat({ctx,m}){
  const paint=m.range(7,11.5);ctx.drawImage(board,0,0,W,H);level(0);
  if(paint>0)roots.forEach((r,i)=>{if(i)return;ctx.save();ctx.beginPath();for(const q of roots){const [x,y]=place(q);ctx.moveTo(x+paint*700,y);ctx.arc(x,y,paint*700,0,7);}ctx.clip();look(ctx,[0,0],HALF);ctx.restore();});
  const o=1-m.range(12,13.5);if(o>0)group(ctx,{opacity:o},()=>tour.forEach((p,i)=>{const u=m.range(1.5+i*1.5,4.5+i*1.5,t=>t);if(u<=0)return;const q=trace(p.map(place),u);if(q.length>1)line(ctx,q,"#ffffff",4);dot(ctx,...place(p[0]),8,"#ffffff",ink,3);dot(ctx,...q.at(-1),7,"#ffffff");}));
  roots.forEach((r,i)=>{glow(ctx,...place(r),34);dot(ctx,...place(r),12,colors[i],"#ffffff",4);});
}
const view=s=>{const h=HALF*4**-s,k=1-4**-s;return [[PIVOT[0]*k,PIVOT[1]*k],h];};
function dive({ctx,m}){
  const s=m.reduced?(m.t<10?1:m.t<19?3:5):m.range(.6,28,t=>t)*6.5;look(ctx,...view(s));
  const z=4**s;if(z>1.5)text(ctx,(z<10?z.toFixed(1).replace(".",","):Math.round(z<1000?z:Math.round(z/100)*100).toLocaleString("de-DE"))+"-fach",30,48,{align:"left",size:44});
}
function back({ctx,m}){
  look(ctx,...view(6.5*(1-m.range(0,3.5))));const o=m.range(3.5,4.5);
  if(o>0)group(ctx,{opacity:o},()=>roots.forEach((r,i)=>{glow(ctx,...place(r),34);dot(ctx,...place(r),12,colors[i],"#ffffff",4);}));
}

sequence([
  {paint:curve,paper:"night",width:W,height:H,lines:[
    [0,"Du suchst eine Nullstelle. Folge der Tangente bis zur Achse, geh zurück zur Kurve und wiederhole das. So arbeitet das Newton-Verfahren."],
    [11.5,"Diese Kurve hat drei Nullstellen. Drei Starts liegen dicht nebeneinander, und jeder endet woanders."]]},
  {paint:flat,paper:"night",width:W,height:H,lines:[
    [22.5,"Dasselbe geht auf einer ganzen Fläche. Dort warten drei Ziele im Dreieck, und jeder Punkt bekommt die Farbe seines Ziels."],
    [33,"Nah bei den Zielen ist alles klar. Aber wer wohnt dazwischen?"]]},
  {paint:dive,paper:"night",width:W,height:H,lines:[
    [40,"Geh näher heran. Wo zwei Farben aneinanderstoßen müssten, drängt sich die dritte dazwischen."],
    [50.5,"Noch näher. Sechsmal größer, und dasselbe Muster kommt wieder. Und wieder."],
    [59.5,"Nirgends grenzen nur zwei Länder aneinander. An jedem Punkt der Grenze treffen sich alle drei."]]},
  {paint:back,paper:"night",width:W,height:H,lines:[
    [69.5,"Wer rechnet, startet deshalb nah am Ziel. An der Grenze entscheidet ein Haar, wohin du springst."],
    [80.5,"Eine einzige Zeile, und darin steckt ein Bild, das niemand je zu Ende sieht.","z − (z³ − 1) / (3z²)"]]}
],{cover:47});
