import { observe } from "../../shared/math/stage/observe.js";
import { instrument } from "../../shared/math/tasks/instrument.js";
import { orbitGrip } from "../../shared/math/tasks/orbit-grip.js";
import { diameter } from "../../shared/math/models/thales.js";
import { rad } from "../../shared/math/models/geometry.js";
import { distance } from "../../shared/math/models/plane.js";
import { lilyPond } from "../../shared/math/material/jetty.js";
import { skiff } from "../../shared/math/material/skiff.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { rightMark } from "../../shared/math/view/angles.js";

const pond=lilyPond(927),route=diameter([218,200],[542,200]);
const gold="#ffd47a",reed="#ceff9b";
function note({position=57,measure=0}){
  const {endpoint,sight,A,B,C}=route.at(position);
  if(endpoint)return "Anleger "+endpoint+". Ein Licht ist direkt beim Boot. Ohne zwei Blickrichtungen gibt es hier keinen Winkel.";
  const near=distance(C,A)<distance(C,B)?"A":"B";
  const relation=position%180===90?"Beide Lichter sind gleich weit weg.":"Das Boot ist näher an "+near+".";
  return relation+(measure?" Blickwinkel am Boot zwischen A und B genau "+Math.round(sight)+"°.":
    " Welche Form hat die Ecke, an der sich die beiden Fäden treffen?");
}
function draw({ctx,p,m,model}){
  const {position,fan,measure}=model.positions,time=m.reduced?0:m.t;
  const {A,B,C,O,r,endpoint}=route.at(position);
  pond(ctx,time);
  box(ctx,0,0,760,400,"#03192966");
  dot(ctx,...O,r,"#063c4490","#fdf4d69e",2.4);
  line(ctx,[A,B],"#f7f5d166",1.9,[6,9]);
  group(ctx,{opacity:fan},()=>{
    for(let i=12;i<360;i+=12){
      const f=route.at(i);
      if(f.endpoint)continue;
      line(ctx,[A,f.C],gold+"69",1.9);
      line(ctx,[B,f.C],reed+"61",1.9);
    }
  });
  for(const [i,t] of [A,B].entries()){
    const color=i?reed:gold;
    line(ctx,[t,C],color+"37",12);
    line(ctx,[t,C],color,3.8);
    glow(ctx,...t,44+2*Math.cos(time*2+i),color);
    label(ctx,i?"B":"A",t[0]+(i?47:-47),t[1],{color,size:30,weight:600,halo:"#102f35"});
  }
  skiff(ctx,C,{angle:-rad(position)-Math.PI/2,t:time,scale:.94});
  group(ctx,{opacity:measure},()=>{
    if(!endpoint){
      const size=Math.min(41,distance(A,C)*.64,distance(B,C)*.64);
      if(size>4)rightMark(ctx,p,A,C,B,{ink:"#fffceb",weight:3.3,size});
    }
    box(ctx,299,174,162,52,"#08282cee",15);
    label(ctx,endpoint?"Anleger":"90°",380,201,{color:"#fff9df",size:30});
  });
}
const lake=instrument({paper:"night",describe:note,paint:draw,ambient:true,controls:[
  {key:"position",label:"Kreisposition",min:0,max:360,start:57,duration:0,format:n=>n+"°"},
  {key:"fan",start:1,toggle:on=>on?"Fächer ausblenden":"Fächer zeigen"},
  {key:"measure",start:0,toggle:on=>on?"Winkel verbergen":"Winkel messen"}
]});
observe({lead:"Ziehe das Boot auf der Kreisbahn zwischen den Lichtern A und B. Die Gradzahl am Regler beschreibt deine Position auf dem Kreis. Beobachte den Blickwinkel vom Boot aus.",
  widget:orbitGrip(lake,{center:route.O}),comment:note});
