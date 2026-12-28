import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,PHI,POLE,board,sheet,spiral,group,line,dot,label } from "./leaf.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc",red="#ff9a7d";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
// One sheet loses its largest square. The rest moves next to a small copy of the whole.
function cut(ctx,m,ratio,start){
  const h=250,w=h*ratio,x=80,y=84,c=m.range(start+1,start+2),go=m.range(start+2.5,start+4),turn=m.range(start+4.5,start+6);
  group(ctx,{opacity:m.range(start,start+.7)},()=>{
    group(ctx,{opacity:1-go,x:-50*go},()=>sheet(ctx,x,y,h,h));
    const rw=w-h,cx=mix(x+h+rw/2,700,go),cy=y+h/2;
    group(ctx,{x:cx,y:cy,angle:turn*Math.PI/2},()=>sheet(ctx,-rw/2,-h/2,rw,h,"#4fa99b"));
    if(go<1&&c>0)group(ctx,{opacity:1-go},()=>line(ctx,[[x+h,y-16],[x+h,mix(y-16,y+h+16,c)]],red,5,[13,11]));
    if(go>0)group(ctx,{opacity:go},()=>{sheet(ctx,x+20,y+25,w*.8,h*.8);text(ctx,"vorher",x+20+w*.4,y+h+22);text(ctx,"Rest",700,y+h+22,{color:sea});});
  });
}
function trials({ctx,m}){ctx.drawImage(board,0,0,W,H);if(m.t<9)cut(ctx,m,1.3,.6);else cut(ctx,m,1.88,9.4);}
function shape({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const h=226,w=h*PHI,x=100,y=66,o=m.range(.5,1.5),q=m.range(4,5),copy=m.range(9.5,12);
  group(ctx,{opacity:o},()=>{
    sheet(ctx,x,y,w,h);
    if(q>0)group(ctx,{opacity:q},()=>{ctx.fillStyle="#6cc9ba66";ctx.fillRect(x+h,y,w-h,h);line(ctx,[[x+h,y],[x+h,y+h]],red,4,[12,10]);text(ctx,"x − 1",x+h+(w-h)/2,y-34,{color:sea});});
    text(ctx,"x",x+w/2,y+h+36,{size:46,face:"Fraunces"});text(ctx,"1",x-36,y+h/2,{size:46,face:"Fraunces"});
  });
  if(copy>0){
    const rw=w-h,s=mix(1,PHI*.62,copy);
    group(ctx,{x:mix(x+h+rw/2,640,copy),y:y+h/2,angle:-copy*Math.PI/2,sx:s,opacity:Math.min(1,copy*3)},()=>sheet(ctx,-rw/2,-h/2,rw,h,"#4fa99b"));
    group(ctx,{opacity:m.range(12,13)},()=>{text(ctx,"1",640,y+h/2+96,{size:46,face:"Fraunces",color:sea});text(ctx,"x − 1",640+h*s/2+66,y+h/2,{color:sea});});
  }
}
const px=x=>330+150*x,py=y=>250-88*y;
function roots({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  line(ctx,[[60,250],[820,250]],cream,2.6);line(ctx,[[330,450],[330,14]],cream,2.6);
  const u=m.range(.8,3.5),p=Array.from({length:90},(_,i)=>{const x=-1.35+i*.0415;return [px(x),py(x*x-x-1)];});
  line(ctx,p.slice(0,Math.max(2,Math.round(90*u))),sea,6);
  const a=m.range(3.5,4.5),bad=m.range(7,8.5);
  if(a>0)group(ctx,{opacity:a},()=>{
    group(ctx,{opacity:1-.6*bad},()=>{dot(ctx,px(1-PHI),250,12,red,"#10231f",3);text(ctx,"−0,618…",px(1-PHI)-78,300,{color:red});});
    dot(ctx,px(PHI),250,mix(12,17,m.range(11,12)),gold,"#10231f",3);text(ctx,"1,618…",px(PHI)+112,304,{color:gold,size:mix(38,54,m.range(11,12))});
  });
}
const UNIT=330;
function endless({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const go=m.range(20,38,t=>t*t*(1.5-.5*t)),start=[W/2+(POLE[0]-PHI/2)*UNIT,H/2+(POLE[1]-.5)*UNIT],ease=m.range(19,25);
  const turn=go*9;
  spiral(ctx,{at:[mix(start[0],W/2,ease),mix(start[1],H/2,ease)],unit:UNIT,turn,squares:mix(0,16,m.range(.5,9.5,t=>t*(.45+.55*t)))+(m.t>10?14:0),arcs:m.range(10,17.5,t=>t)*9+(m.t>=17.5?22:0),from:Math.floor(turn)-6<0?0:Math.floor(turn)-6,count:26});
}

sequence([
  {paint:trials,paper:"night",width:W,height:H,lines:[
    [0,"Schneide von einem Rechteck das größte Quadrat ab. Übrig bleibt hier nur ein schmaler Streifen."],
    [9,"Ein anderes Blatt, ein anderer Rest. Gibt es eine Form, bei der er aussieht wie das Blatt vorher?"]]},
  {paint:shape,paper:"night",width:W,height:H,lines:[
    [19,"Die kurze Seite nennen wir 1, die lange x. Dann ist der Rest 1 lang und x − 1 breit."],
    [28,"Gleiche Form heißt: Lang zu breit ist beim Rest dasselbe wie beim ganzen Blatt.","x : 1 = 1 : (x − 1)"]]},
  {paint:roots,paper:"night",width:W,height:H,lines:[
    [36.5,"Das ist eine quadratische Gleichung. Die Lösungsformel findet zwei Zahlen.","x² − x − 1 = 0"],
    [44,"Eine ist negativ, und so lang kann kein Blatt sein. Es gibt also genau eine solche Form: den Goldenen Schnitt.","x = (1 + √5) : 2"]]},
  {paint:endless,paper:"night",width:W,height:H,lines:[
    [54,"Jetzt schneide weiter. Ein Quadrat weg, und wieder bleibt dieselbe Form. Und wieder. Und wieder."],
    [64,"In jedes Quadrat passt ein Viertelkreis. Zusammen winden sie sich nach innen."],
    [73,"Geh hinein, so tief du willst. Nach jeder Vierteldrehung sieht alles aus wie vorher."],
    [82,"Ein Ende gibt es nicht. Und alles steckt in einer kleinen Gleichung."]]}
],{cover:80});
