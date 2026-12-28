import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { ring } from "./ring.js";
import { W,H,desk,room,half,cutLines,slit,open,hoop,child,group,line,box,label,LONG,HALF } from "./card.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc";
// The camera steps back just enough to keep the whole ring in view.
function fit(u){const p=ring(u);return Math.min(3.3,404/(2*Math.max(...p.map(a=>-a[1]))+8),810/(2*Math.max(...p.map(a=>Math.abs(a[0])))+8));}
function craft({ctx,m}){
  ctx.drawImage(desk,0,0,W,H);
  const t=m.t;
  if(t<18){
    const hole=m.range(9,11.5);
    group(ctx,{x:mix(380,440,m.range(16.4,17.9)),y:226,sx:3.3,angle:-.04*(1-m.range(16.4,17.9))},()=>{box(ctx,-LONG/2+2,-HALF+3,LONG,2*HALF,"#00000059",2);half(ctx,-1);half(ctx,1);
      if(hole>0){ctx.save();ctx.beginPath();ctx.rect(-LONG/2+7,-HALF+7,(LONG-14)*hole,2*HALF-14);ctx.clip();ctx.drawImage(desk,260*1.5,60*1.5,300*1.5,230*1.5,-LONG/2,-HALF,LONG,2*HALF);ctx.restore();box(ctx,-LONG/2+7,-HALF+7,(LONG-14)*hole,2*HALF-14,null,0,"#0d2530");}});
    group(ctx,{opacity:m.range(1.5,2.4)*(1-m.range(8,9))},()=>{label(ctx,"14,8 cm",380,436,{size:38,color:cream,weight:600});label(ctx,"10,5 cm",668,226,{size:38,color:cream,weight:600,align:"left"});});
    return;
  }
  // Fold, cut, slit the fold, unfold and pull.
  const fold=m.range(18.6,20.6)*(1-m.range(41.5,43.3)),count=m.range(22.5,33)*20,opened=m.range(44.5,50.5);
  const scale=opened>0?fit(opened):mix(3.3,5.2,fold),y=mix(226,100,fold);
  group(ctx,{x:440,y,sx:scale},()=>{
    if(opened>0){open(ctx,opened);return;}
    half(ctx,1);cutLines(ctx,1,count);
    group(ctx,{sy:mix(1,-1,fold)},()=>{half(ctx,-1);if(fold>.5){ctx.fillStyle="#ffffff30";ctx.fillRect(-LONG/2,-HALF,LONG,HALF);}cutLines(ctx,-1,count);});
    line(ctx,[[-LONG/2,0],[LONG/2,0]],"#0d25304d",.6);
    if(t>=35)slit(ctx,m.range(35,39));
  });
  if(fold===1&&t<41.4){label(ctx,"Falz",440,58,{size:38,color:gold,weight:600});group(ctx,{opacity:m.range(21,21.8)},()=>label(ctx,"offener Rand",440,412,{size:38,color:gold,weight:600}));}
}
function through({ctx,m}){
  ctx.drawImage(room,0,0,W,H);
  const down=m.range(1.2,5.6),y=mix(48,404,down);
  hoop(ctx,440,y,122,24,false);child(ctx,440,412);hoop(ctx,440,y,122,24,true);
  group(ctx,{opacity:m.range(4.5,5.5)},()=>{label(ctx,"≈ 1,9 m",716,190,{face:"Fraunces",size:70,color:gold});label(ctx,"rundherum",716,248,{size:38,color:cream,weight:600});});
}
function compare({ctx,m}){
  ctx.drawImage(desk,0,0,W,H);
  group(ctx,{x:206,y:172,sx:1.75},()=>{half(ctx,-1);half(ctx,1);});
  const thin=m.range(10.5,14);
  group(ctx,{x:640,y:166,sx:.43},()=>open(ctx,1));
  group(ctx,{opacity:m.range(.8,1.8)},()=>{for(const x of [206,640])label(ctx,"155 cm² Papier",x,346,{size:38,color:sea,weight:600});});
  group(ctx,{opacity:thin},()=>{label(ctx,"51 cm herum",206,404,{size:38,color:gold,weight:600});label(ctx,"≈ 190 cm herum",640,404,{size:38,color:gold,weight:600});});
}

sequence([
  {paint:craft,paper:"night",width:W,height:H,lines:[
    [0,"Eine gewöhnliche Postkarte. Kannst du ein Loch hineinschneiden, durch das du ganz hindurchpasst?"],
    [9,"Ein Rechteck ausschneiden? Da passt gerade mal dein Arm durch."],
    [18,"Falte die Karte. Schneide abwechselnd vom Falz und vom offenen Rand, nie ganz durch."],
    [34.5,"Nun schneide den Falz auf. Nur der erste und der letzte Streifen bleiben dort heil."],
    [41,"Klapp die Karte auf und zieh ganz vorsichtig."]]},
  {paint:through,paper:"night",width:W,height:H,lines:[
    [52,"Ein Ring! Fast zwei Meter rundherum. Du passt hindurch."]]},
  {paint:compare,paper:"night",width:W,height:H,lines:[
    [61,"Ist das Papier dabei mehr geworden? Nein. Es bedeckt noch immer dieselbe Fläche."],
    [70.5,"Nur der Weg außen herum ist länger. Fläche und Umfang sind zwei verschiedene Dinge."],
    [80,"Hol dir Papier und Schere. Mit noch schmaleren Streifen wird der Ring noch größer."]]}
],{cover:55.4});
