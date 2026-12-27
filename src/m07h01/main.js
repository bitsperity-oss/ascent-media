import { observe } from "../../shared/math/stage/observe.js";
import { instrument } from "../../shared/math/tasks/instrument.js";
import { layer,gradient } from "../../shared/math/view/surface.js";
import { line,group,dot,box } from "../../shared/math/view/draw.js";
import { move,rotate,fold,rad } from "../../shared/math/models/geometry.js";
import { trail } from "../../shared/math/view/trail.js";
import { petal } from "../../shared/math/material/flower.js";
import { frond } from "../../shared/math/material/botany.js";
import { random } from "../../shared/math/core/numbers.js";
import { grain } from "../../shared/math/material/fibre.js";

const grove=layer(760,400,ctx=>{
  const r=random(71);
  box(ctx,0,0,760,400,gradient(ctx.createRadialGradient(356,123,20,353,115,389),
    "#597f63","#204841","#0e2732"));
  for(let i=0;i<42;i++){
    const x=r()*830-36,w=4+18*r();
    line(ctx,[[x+r()*80-40,-8],[x,410]],"#0f283333",w);
  }
  for(const [x,y,a,l] of [[-21,431,-.95,294],[779,-23,2.1,315],[819,387,-2.83,203],[-18,36,.25,198]]){
    frond(ctx,x,y,l,a,l);
  }
  for(let i=0;i<200;i++)dot(ctx,r()*760,r()*400,1+r()*1.7,"#ffecaf59");
  grain(ctx,13,16);
},1.6);
const tips=[[0,-129],[-113,-17],[65,83]],O=[0,0];
const tones=[["#d08927","#ffe08e","#fff1a7"],["#7b9f4b","#e1dc8b","#ffefcd"],["#369895","#98e8c1","#d7efc9"]];
const light=trail(2.1);
function tree({ctx,m,model}){
  ctx.drawImage(grove,0,0,760,400);
  const {turn,slide,flip}=model.positions;
  const center=[380+19*slide,206];
  const spin=rotate(O,rad(turn*15)),displace=move(center);
  const mirror=fold(O,[0,1],flip*Math.PI);
  const project=p=>displace(mirror(spin(p)));
  const points=tips.map(project);
  if(!m.reduced){
    light({time:m.t,points,paint:(past,s)=>{
      for(const [i,[x,y]] of past.entries()){
        group(ctx,{opacity:s*.63},()=>dot(ctx,x,y,1+s*4,tones[i][2]));
      }
    }});
  }else light({time:0,reduced:true});
  line(ctx,[[center[0],28],[center[0],377]],"#e8ffca80",2,[5,6]);
  const branch=(a,b,i)=>{
    line(ctx,[a,b],"#302920",10);
    line(ctx,[a,b],"#d0984e",6);
    line(ctx,[[a[0]-1,a[1]-1],[b[0]-1,b[1]-1]],"#fbd788",1.3);
    const [u,v]=tips[i];
    for(let j=2;j<=9;j++){
      const q=j/10;
      group(ctx,{x:a[0]+q*(b[0]-a[0]),y:a[1]+q*(b[1]-a[1]),sx:Math.cos(flip*Math.PI),sy:1},()=>{
        group(ctx,{angle:Math.atan2(v,u)+rad(turn*15)+Math.PI/2+(j%2?1:-1)*.86},()=>{
          petal(ctx,32-8*q,16-4*q,tones[i]);
          line(ctx,[[0,0],[0,-21]],"#fff2acbb",1);
        });
      });
    }
    const [x,y]=b;
    dot(ctx,x,y,29,gradient(ctx.createRadialGradient(x,y,1,x,y,29),tones[i][2]+"af",tones[i][1]+"00"));
    dot(ctx,x,y,7,tones[i][2]);
  };
  points.forEach((v,i)=>branch(center,v,i));
  dot(ctx,...center,11,"#efcf83","#785229",3);
}
const describe=({turn=2,slide=0,flip=0})=> (flip?"Gespiegelt":"Original")+" bei "+turn*15+"°. "+
  (slide===0?"In der Mitte.":Math.abs(slide)+" Schritte nach "+(slide<0?"links.":"rechts."))+" Die drei Zweige behalten ihre Länge.";
observe({lead:"Bewege die drei Zweige. Die gestrichelte Linie ist dein Spiegel.",comment:describe,
  widget:instrument({ambient:true,paper:"night",describe,paint:tree,controls:[
    {key:"turn",label:"Drehung",min:0,max:24,start:2,format:n=>n*15+"°",duration:.72},
    {key:"slide",label:"Versatz",min:-10,max:10,start:0,format:n=>n>0?"+"+n:String(n)},
    {key:"flip",start:0,toggle:x=>x?"Zurückspiegeln":"Spiegeln",duration:.88}
  ]})});
