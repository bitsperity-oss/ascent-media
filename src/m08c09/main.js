import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,label,polygon } from "../../shared/math/view/draw.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,yOf,xOf,tide,harbour,gauge,paper,curve,ZERO,PX } from "./harbour.js";

const blue="#1f7f92",red="#b8432e",gold="#e0962c",ink="#163e35";
function morning({ctx,m}){
  harbour(ctx,{hour:3.2+.05*m.t,level:.62,time:m.t,calm:m.reduced});gauge(ctx);
}
const scan=track([0,0],[21,24],[24,16],[27.5,8],[80,8]);
function day({ctx,m}){
  const run=m.reduced?(m.t<4?0:24):Math.min(24,Math.max(0,(m.t-4)*24/15.5)),ready=m.t>20.5;
  const back=m.t>=38;
  // The pen first records the day. Afterwards the same hours can be visited again.
  const at=!ready?run:back?mix(8,5,m.range(48,49.5)):m.at(t=>scan(t-20.5+21-0));
  const hour=m.t<20.5?run:m.t<21.5?24:at;
  harbour(ctx,{hour:Math.min(24,hour),time:m.t,calm:m.reduced});gauge(ctx);
  paper(ctx,{marks:m.t>=46.5&&m.t<66?[5,11,17,23]:[0,6,12,18,24]});
  const fill=m.range(56,58.5);
  if(fill>0&&m.t<66)for(const a of [5,17]){
    const u=a+6*fill;
    polygon(ctx,[[xOf(a),yOf(2)],...curve(a,u),[xOf(u),yOf(2)]],"#ffc04a8c");
    line(ctx,[[xOf(a),ZERO],[xOf(u),ZERO]],gold,8);
  }
  const loop=m.t>=66;
  if(run>0)group(ctx,{opacity:loop?.22:1},()=>line(ctx,curve(0,run),blue,5));
  if(!back){
    const x=xOf(hour),y=yOf(tide(hour));
    line(ctx,[[318,y],[x,y]],"#b8432e8c",2.2,[7,6]);
    if(ready)line(ctx,[[x,y],[x,ZERO]],"#b8432e8c",2.2,[7,6]);
    dot(ctx,x,y,9,red,"#fffaf0",2.5);
    if(!ready)pencil(ctx,x,y);
    group(ctx,{opacity:m.range(31.2,32)},()=>label(ctx,"3,5 m",xOf(12.6),yOf(3.72),{size:36,color:red,weight:700}));
  }else if(!loop){
    const u=m.range(39.5,42);
    line(ctx,[[318,yOf(2)],[mix(PX,xOf(24),u),yOf(2)]],red,3.4);
    for(const [i,t] of [5,11,17,23].entries()){
      const o=m.range(46.5+i*.9,47.1+i*.9);
      if(o>0)group(ctx,{opacity:o},()=>{line(ctx,[[xOf(t),yOf(2)],[xOf(t),ZERO]],red,2.6,[7,6]);dot(ctx,xOf(t),yOf(2),9,red,"#fffaf0",2.5);});
    }
  }else{
    // A drawn line that turns back. One hour then carries three heights.
    const n=Math.round(90*m.range(67,71)),p=Array.from({length:n},(_,i)=>{const u=i/89;return [xOf(4+16*u+7.4*Math.sin(2*Math.PI*u)),yOf(.7+2.9*u)];});
    line(ctx,p,red,5);
    const o=m.range(73,74);
    if(o>0)group(ctx,{opacity:o},()=>{
      line(ctx,[[xOf(12),yOf(4.2)],[xOf(12),ZERO]],ink,2.6,[7,6]);
      for(const u of hits)dot(ctx,xOf(12),yOf(.7+2.9*u),10,gold,"#fffaf0",2.5);
    });
  }
}
// Where the loop crosses twelve o'clock.
const hits=(()=>{const f=u=>4+16*u+7.4*Math.sin(2*Math.PI*u)-12,out=[];for(let i=0;i<400;i++){let a=i/400,b=(i+1)/400;if(f(a)===0||f(a)*f(b)<0){for(let k=0;k<40;k++){const c=(a+b)/2;if(f(a)*f(c)<=0)b=c;else a=c;}out.push(a);}}return out;})();
function pencil(ctx,x,y){
  group(ctx,{x,y,angle:.62},()=>{
    polygon(ctx,[[0,0],[-7,-20],[7,-20]],"#f0cf9a");polygon(ctx,[[0,0],[-2.4,-7],[2.4,-7]],"#22313a");
    polygon(ctx,[[-7,-20],[7,-20],[7,-92],[-7,-92]],"#e0962c");line(ctx,[[-2,-22],[-2,-90]],"#ffd27d",3);
    polygon(ctx,[[-7,-92],[7,-92],[7,-104],[-7,-104]],"#b8432e");
  });
}
function leave({ctx,m}){
  const hour=mix(4.55,6.6,m.range(0,14,linear)),go=m.range(5,15);
  harbour(ctx,{hour,x:mix(148,640,go),sail:m.range(3.5,5.5),time:m.t,calm:m.reduced});
  if(m.t<40)gauge(ctx);
}

sequence([
  {paint:morning,paper:"night",width:W,height:H,lines:[
    [0,"Ebbe. Das Boot liegt im Schlick und kommt nicht vom Fleck."],
    [7,"Erst wenn das Wasser am Pfahl zwei Meter hoch steht, schwimmt es. Wann ist das?"]]},
  {paint:day,paper:"night",width:W,height:H,lines:[
    [14,"Ebbe und Flut lassen sich vorausberechnen. Wir lassen den Tag von morgen durchlaufen."],
    [24,"Links steigt und fällt das Wasser. Rechts hält ein Stift jede Höhe fest."],
    [35,"Zu jeder Uhrzeit gehört genau eine Wasserhöhe. So eine Zuordnung heißt Funktion."],
    [44,"Um acht Uhr zum Beispiel sind es dreieinhalb Meter.","h(8) = 3,5"],
    [52,"Jetzt andersherum gefragt: Wann steht das Wasser bei zwei Metern?"],
    [60,"Um 5, um 11, um 17 und um 23 Uhr. Eine Höhe, vier Uhrzeiten."],
    [69,"Dazwischen liegt die Linie darüber. Von 5 bis 11 und von 17 bis 23 Uhr kann das Boot hinaus."],
    [80,"Könnte so eine Linie auch einmal zurücklaufen?"],
    [86.5,"Dann stünde das Wasser um zwölf Uhr in drei Höhen zugleich. Das gibt es nicht."]]},
  {paint:leave,paper:"night",width:W,height:H,lines:[
    [96,"Fünf Uhr früh. Das Boot hebt sich vom Schlick."],
    [103,"Und du wusstest es schon gestern, weil du eine Linie lesen kannst."]]}
],{cover:64});
