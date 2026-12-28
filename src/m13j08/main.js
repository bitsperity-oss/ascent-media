import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,SHRINK,TILT,HOME,DROP,board,land,onMap,fixed,sheet,pin,group,line,dot,box,label,glow } from "./valley.js";

const cream="#fff3cf",ink="#17352b",red="#e2453c",blue="#2f6fd0",gold="#ffcf5c";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:ink,haloWidth:7,...o});
const hub=(ctx,o,r=1)=>{if(o){glow(ctx,...fixed,46*r,o,"255,120,80");dot(ctx,...fixed,9*o*r,red,"#ffffff",3*r);}};
function wind({ctx,m}){
  ctx.drawImage(land,0,0,W,H);const u=m.range(1.8,7.2),f=Math.sin(Math.PI*u),still=m.reduced?0:1;
  const at={x:mix(250,DROP[0],u)+70*Math.sin(u*7)*(1-u)*still,y:mix(290,DROP[1],u)-110*f*still,angle:mix(.1,TILT-TAU,u)+.25*Math.sin(m.t*4)*f*still,s:mix(.46,SHRINK,u)+.1*f*still};
  if(u>=1)at.angle=TILT;
  sheet(ctx,at,0,1-u*u);
  hub(ctx,m.range(12,13));
  const ring=m.range(13,15.5);if(ring&&ring<1)group(ctx,{opacity:1-ring},()=>dot(ctx,...fixed,12+80*ring,null,"#ffffff",4));
  const o=m.range(13.4,14.4)*(1-m.range(18.6,19.4));if(o)group(ctx,{opacity:o},()=>{text(ctx,"genau hier",fixed[0]-8,392,{size:42});line(ctx,[[fixed[0],366],[fixed[0],fixed[1]+22]],"#ffffff",3.5);});
}
const TAU=2*Math.PI;
function nested({ctx,m}){
  const depth=m.reduced?5:Math.min(7,Math.floor(Math.max(0,m.t-1.6)/.9)+(m.t>1.6?1:0)),u=m.reduced?0:m.range(8,18.5)*3;
  const k=SHRINK**-u;
  // The picture repeats after every step of the zoom, turned by the angle of the map.
  ctx.save();ctx.translate(...fixed);ctx.rotate(-TILT*u);ctx.scale(k,k);ctx.translate(-fixed[0],-fixed[1]);
  if(u<.98)ctx.drawImage(land,0,0,W,H);
  let q={...HOME};sheet(ctx,HOME,depth);
  ctx.restore();
  hub(ctx,1);
}
const starts=[[[96,366],blue],[[800,400],"#8a3fc0"]].map(([p,c])=>{const l=[p];for(let i=0;i<6;i++)l.push(onMap(l[i]));return [l,c];});
function walk({ctx,m}){
  ctx.drawImage(land,0,0,W,H);sheet(ctx,HOME);
  const time=[2,5.2,8.2,10.4,12,13.2];
  starts.forEach(([l,c],i)=>{
    let at=l[0],n=0;time.forEach((t,k)=>{const u=m.range(t+i*.35,t+i*.35+1.5);if(u>0){at=[mix(l[k][0],l[k+1][0],u),mix(l[k][1],l[k+1][1],u)];n=k+u;}});
    const way=l.slice(0,Math.floor(n)+1).concat([at]);if(way.length>1){line(ctx,way,"#ffffffcc",7);line(ctx,way,c,4);}
    if(m.t>.9&&n<.02){const o=m.range(.9,1.8),q=onMap(l[0]);group(ctx,{opacity:o},()=>{line(ctx,[l[0],q],"#ffffff",3.5,[3,9]);dot(ctx,...q,7,c,"#ffffff",2.5);});}
    pin(ctx,at,c,n>2.5?.85:1.1);
  });
  hub(ctx,m.range(14.4,15.4));
}
function rival({ctx,m}){
  ctx.drawImage(land,0,0,W,H);sheet(ctx,HOME);
  const Q=[190,330],q=onMap(Q),a=m.range(.6,2),b=m.range(4.6,6);
  if(a){const e=[mix(fixed[0],Q[0],a),mix(fixed[1],Q[1],a)];line(ctx,[fixed,e],"#ffffff",10);line(ctx,[fixed,e],blue,6);pin(ctx,e,blue,1.1);text(ctx,"im Tal",(fixed[0]+Q[0])/2-30,(fixed[1]+Q[1])/2+52,{size:40});}
  if(b){const e=[mix(fixed[0],q[0],b),mix(fixed[1],q[1],b)];line(ctx,[fixed,e],"#ffffff",11);line(ctx,[fixed,e],red,7);dot(ctx,...e,8,red,"#ffffff",2.5);group(ctx,{opacity:b},()=>{line(ctx,[[(fixed[0]+q[0])/2,(fixed[1]+q[1])/2-8],[500,74]],"#ffffff",3);text(ctx,"auf der Karte",500,48,{size:40});});}
  hub(ctx,1);
}
const values=(()=>{const l=[1];for(let i=0;i<40;i++)l.push(Math.cos(l[i]));return l;})(),other=(()=>{const l=[.1];for(let i=0;i<40;i++)l.push(Math.cos(l[i]));return l;})();
const press=t=>t<4.5?Math.max(0,Math.floor((t-1.6)/.8)+1):4+Math.floor((t-4.5)/.28);
function keys({ctx,m}){
  ctx.drawImage(board,0,0,W,H);const n=m.reduced?30:Math.min(30,press(m.t)),since=m.reduced?1:m.t<4.5?((m.t-1.6)%.8):((m.t-4.5)%.28),down=n>0&&n<30&&since<.13?1:0;
  group(ctx,{x:196,y:232},()=>{
    box(ctx,-150,-206,300,412,"#0b1a1c88",30);box(ctx,-156,-214,300,412,"#e8e2d2",28);box(ctx,-134,-190,256,92,"#bcd3bd",10);
    label(ctx,values[n].toFixed(4).replace(".",","),108,-142,{size:60,weight:600,align:"right",color:"#1c3a30"});
    for(let j=0;j<3;j++)for(let i=0;i<4;i++){if(j===0&&i<2)continue;box(ctx,-134+i*66,j*66-6,56,52,"#cfc6b0",10);}
    box(ctx,-134,-74+3*down,256,50,"#8f3f1c",12);box(ctx,-134,-80+4*down,256,50,down?"#ffb25c":"#f08a3c",12);label(ctx,"cos",-6,-54+4*down,{size:38,weight:700,color:"#ffffff"});
    box(ctx,-134,-6,122,52,"#cfc6b0",10);
  });
  const Y=v=>412-v*350,x=k=>420+k*33;line(ctx,[[400,Y(values[40])],[850,Y(values[40])]],"#ffcf5caa",3,[4,9]);
  for(const [l,c,skip] of [[other,"#7fd0e6",0],[values,"#ffb25c",0]]){const p=l.slice(0,Math.min(n,12)+1).map((v,k)=>[x(k),Y(v)]);line(ctx,p,c+"99",3);for(const q of p)dot(ctx,...q,7,c,"#0a1719",2);}
  if(n>8)group(ctx,{opacity:m.range(6.6,7.4)},()=>text(ctx,"0,7391",790,Y(values[40])-34,{size:44,color:gold}));
}
function whole({ctx,m}){
  const u=m.reduced?0:2*(1-m.range(.2,7)),k=SHRINK**-u;ctx.save();ctx.translate(...fixed);ctx.rotate(-TILT*u);ctx.scale(k,k);ctx.translate(-fixed[0],-fixed[1]);
  if(u<.98)ctx.drawImage(land,0,0,W,H);sheet(ctx,HOME,6);ctx.restore();hub(ctx,1);
}
sequence([
  {paint:wind,paper:"meadow",width:W,height:H,lines:[
    [0,"Du stehst in einem Tal und hältst seine Karte in der Hand. Ein Windstoß, und sie landet irgendwo im Gras."],
    [10.5,"Ein Punkt der Karte liegt jetzt genau über dem Ort, den er zeigt. Das ist immer so, und es gibt nur einen."]]},
  {paint:nested,paper:"meadow",width:W,height:H,lines:[
    [20,"Wie findest du ihn? Stell dir die Karte so genau vor, dass sie auch sich selbst zeigt."],
    [27.5,"Auf der Karte liegt die Karte, darauf wieder eine. Alle ziehen sich um denselben Punkt zusammen."]]},
  {paint:walk,paper:"meadow",width:W,height:H,lines:[
    [39,"Es geht auch zu Fuß. Such deinen Standort auf der Karte und stell dich genau dorthin. Such wieder, geh wieder."],
    [49.5,"Jeder Schritt verkürzt den Abstand auf drei Zehntel. Zehn Schritte machen aus einem Kilometer weniger als einen Zentimeter.","0,3¹⁰ · 1 km ≈ 6 mm"]]},
  {paint:rival,paper:"meadow",width:W,height:H,lines:[
    [60.5,"Zwei solche Punkte? Dann wäre ihr Abstand auf der Karte so groß wie im Tal. Die Karte verkleinert aber jeden Abstand."]]},
  {paint:keys,paper:"night",width:W,height:H,lines:[
    [72,"Der Taschenrechner kann das auch. Tippe im Bogenmaß immer wieder auf Kosinus. Jede Startzahl landet bei derselben Zahl.","cos(0,7391) ≈ 0,7391"]]},
  {paint:whole,paper:"meadow",width:W,height:H,lines:[
    [84.5,"Wo jeder Schritt alles näher zusammenrückt, gibt es genau ein Ziel. Darum gelingen so viele Näherungen."]]}
],{cover:29});
