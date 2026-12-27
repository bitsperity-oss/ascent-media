import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { chord } from "../../shared/math/models/chord.js";
import { polar,rad } from "../../shared/math/models/geometry.js";
import { skiff } from "../../shared/math/material/skiff.js";
import { lilyPond } from "../../shared/math/material/jetty.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { line,box,dot,group,label } from "../../shared/math/view/draw.js";
import { wedge } from "../../shared/math/view/angles.js";
import { arc } from "../../shared/math/view/geometry.js";
import { decimal } from "../../shared/math/view/plot.js";

const pond=lilyPond(927),gold="#ffd47a",reed="#ceff9b";
const separation=track([0,180],[5,180],[11,100]);
const travel=track([0,30],[11,-28],[18,-88],[25,37],[31,93],[35,130],[39,130],[43,158],[49,205],[54,185]);
function lake({ctx,p,m}){
  const n=m.reduced?0:m.t,angle=m.at(separation);
  const position=180+angle/2+m.at(travel);
  const {A,B,C,O,r,start,sight,short,endpoint,nearest}=chord([380,200],151,angle).at(position);
  pond(ctx,n);
  box(ctx,0,0,760,400,"#03192966");
  dot(ctx,...O,r,"#063c4490","#fdf4d69e",2.4);
  line(ctx,[A,B],"#f7f5d1a3",2.2,[7,7]);
  dot(ctx,...O,4,"#fff8dc");
  if(angle===100&&!endpoint)arc(ctx,O,r,short?-rad(start+angle):-rad(start),short?-rad(start+360):-rad(start+angle),"#ffe399b0",5);
  for(const [i,t] of [A,B].entries()){
    const color=i?reed:gold;
    if(!endpoint||endpoint!==(i?"B":"A")){
      line(ctx,[t,C],color+"37",12);line(ctx,[t,C],color,3.8);
    }
    glow(ctx,...t,44+2*Math.cos(n*2+i),color);
    label(ctx,i?"B":"A",...polar(O,r+34,-rad(start+i*angle)),{color,size:30,weight:600});
  }
  skiff(ctx,C,{angle:-rad(start+position)-Math.PI/2,t:n,scale:.82});
  if(!endpoint&&nearest>24)wedge(ctx,p,A,C,B,{ink:"#fffceb",weight:3.2,r:Math.min(49,nearest*.65),fill:.24});
  group(ctx,{opacity:m.range(1,2.4)},()=>{
    box(ctx,570,146,173,110,"#08282cee",15);
    label(ctx,"Blickwinkel",657,173,{color:"#fff9df",size:23});
    label(ctx,endpoint?"fehlt":decimal(sight,1)+"°",657,222,{color:gold,size:39,face:"Fraunces"});
  });
}
sequence([{paint:lake,paper:"night",lines:[
  [0,"Wieder liegen zwei Lichter einander genau gegenüber. Zwischen den Sichtlinien vom Boot bleibt der rechte Winkel."],
  [5,"Die Lichter rücken zusammen. Die Sehne zwischen ihnen rückt vom Mittelpunkt weg."],
  [12,"Die Lichter stehen still. Das Boot gleitet weiter, die Sichtlinien werden länger und kürzer."],
  [19,"Fünfzig Grad. Die goldene Spur am Ufer zeigt den Bogen zwischen den Lichtern, auf dem das Boot gerade nicht liegt."],
  [27,"Auch nah am ersten Licht bleiben es fünfzig Grad. Was geschieht direkt am Anleger?"],
  [35,"Jetzt fallen Boot und Licht A zusammen. Die Richtung zu A fehlt. An dieser Stelle gibt es keinen Blickwinkel."],
  [39,"Gleich dahinter öffnet sich der Blick. Jetzt liegt der große Bogen dem Boot gegenüber."],
  [46,"Hundertdreißig Grad. Dieselben Lichter, dieselbe Sehne. Auf der anderen Seite bleibt ein anderer Winkel fest."]]}],{cover:20});
