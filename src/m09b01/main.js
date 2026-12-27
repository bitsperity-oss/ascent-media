import { observe } from "../../shared/math/stage/observe.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { incline } from "../../shared/math/models/trig.js";
import { lens } from "../../shared/math/view/lens.js";
import { group,dot,box,line,label,polygon } from "../../shared/math/view/draw.js";
import { rightMark,wedge } from "../../shared/math/view/angles.js";
import { landscape } from "../../shared/math/material/valley.js";
import { layer,gradient } from "../../shared/math/view/surface.js";
import { spruce } from "../../shared/math/material/spruce.js";
import { decimal } from "../../shared/math/view/plot.js";
import { random } from "../../shared/math/core/numbers.js";

const sky=landscape(),fir=spruce(663);
const ground=layer(760,400,g=>{
  const r=random(173);
  g.fillStyle=gradient(g.createLinearGradient(0,49,60,394),"#515b32","#314c35","#1b3934","#112829");
  g.fillRect(0,0,760,400);
  for(let i=0;i<2400;i++){
    const x=r()*760,y=r()*400,k=1+r()**3*19;
    line(g,[[x,y],[x+k,y-k*.44]],i%2?"#bfc89928":"#041c2436",1+r()*2);
  }
},1.6);
const camera=({zoom=10})=>lens([380,200],zoom/10);
const path=({left=2,right=6})=>[0,left,right,8].map((n,i)=>[65+210*i,320-n*30]);
function study(v){
  const pts=path(v);
  return pts.slice(1).map((b,i)=>incline(7,(pts[i][1]-b[1])/30));
}
function note(v){
  const mid=study(v)[1],sign=mid.rise===0?"ist eben":mid.rise>0?"steigt":"fällt";
  return "Der mittlere Weg "+sign+". Auf 7 m waagerechter Strecke ändert sich die Höhe um "+decimal(Math.abs(mid.rise))+
    " m. Neigung zur Waagerechten rund "+decimal(Math.abs(mid.angle),1)+"°. "+(mid.rise===0?"Hier fällt das Dreieck zu einer Strecke zusammen.":
      "Vergleiche beim Zoomen den Winkel in der Mitte.");
}
function draw({ctx,p,model}){
  const v=model.positions,c=camera(v),pts=path(v),angles=study(v);
  sky(ctx,760,400,"dawn",341);
  c.draw(ctx,()=>{
    const terrain=[[0,345],...pts,[760,52],[760,400],[0,400]];
    for(let i=0;i<3;i++){
      const [x,y]=pts[i],[u,b]=pts[i+1];
      for(const q of [.14,.27,.39,.86]){
        const h=32+29*Math.sin(i+q*9)**2;
        fir(ctx,x+(u-x)*q,y+(b-y)*q+8,h);
      }
    }
    group(ctx,{},()=>{
      polygon(ctx,terrain);ctx.clip();ctx.drawImage(ground,0,0,760,400);
    });
    line(ctx,terrain.slice(0,6),"#a8a664",7);
    fir(ctx,27,343,127);
  });
  const scene=pts.map(c.project);
  for(let i=0;i<3;i++){
    const a=scene[i],b=scene[i+1],u=[b[0],a[1]];
    const color=i===1?"#ffce70":"#e7f6d5";
    if(angles[i].rise!==0){
      polygon(ctx,[a,b,u],i===1?"#e9ad4055":"#53a69848");
      line(ctx,[a,u,b],"#21453dbb",4.8);
      line(ctx,[a,u,b],color,2.4,[8,5]);
      rightMark(ctx,p,a,u,b,{size:13,ink:color});
      wedge(ctx,p,u,a,b,{r:48,ink:color,weight:3.3});
    }
    line(ctx,[a,b],"#502e1f",8);
    line(ctx,[a,b],color,4);
  }
  for(const [i,q] of scene.entries()){
    if(i===1||i===2){
      dot(ctx,...q,17,"#bf4f28","#fff7ca",3);dot(ctx,...q,5,"#ffdf87");
    }else dot(ctx,...q,6,"#fff9ce","#68411a",2);
  }
  box(ctx,18,7,422,46,"#0f302deb",18);
  for(const [i,s] of angles.entries()){
    const txt=(s.rise<0?"↘ ":s.rise>0?"↗ ":"→ ")+decimal(Math.abs(s.angle),1)+"°";
    label(ctx,txt,90+136*i,30,{size:25,color:i===1?"#ffce70":"#fff7dd"});
  }
}
const widget=handles({paper:"dusk",paint:draw,alt:"Drei Wegstücke von links nach rechts, jedes mit 7 m waagerechter Länge. Start bei 0 m, Ziel bei 8 m.",axes:"y",
  describe:v=>note(v)+" Linker und rechter Winkel "+[0,2].map(i=>decimal(study(v)[i].angle,1)+"°").join(" und ")+".",
  controls:[{key:"left",label:"Erste Marke",start:2,min:1,max:5,format:n=>n+" m"},
    {key:"right",label:"Zweite Marke",start:6,min:4,max:7,format:n=>n+" m"},
    {key:"zoom",label:"Ausschnitt",start:10,min:10,max:16,format:n=>decimal(n/10,1)+"×"}],
  points:v=>["left","right"].map((key,i)=>({at:camera(v).project(path(v)[i+1]),
    pick:(x,y)=>({[key]:(320-camera(v).invert([x,y])[1])/30})}))});
observe({widget,lead:"Zieh die beiden roten Wegmarken nach oben oder unten. Die Anzeigen gehören von links nach rechts zu den drei Abschnitten. Versuche auch, die Mitte waagerecht zu legen.",comment:note});
