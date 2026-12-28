import { sequence } from "../../shared/math/stage/sequence.js";
import { studyWorkshop } from "../../shared/math/material/study-workshop.js";
import { bench } from "../../shared/math/material/bench.js";
import { cabinet,faceSigns } from "../../shared/math/models/study-solid.js";
import { line,group,dot,box,label,polygon } from "../../shared/math/view/draw.js";
import { arc } from "../../shared/math/view/geometry.js";
import { ellipse } from "../../shared/math/view/surface.js";

const solid=studyWorkshop(),table=bench("autumn",261,{foreground:false});
const cream="#fff9dc",gold="#ffd05b",ink="#123b36",pi=Math.PI;
function stage(ctx){
  table(ctx,()=>{
    box(ctx,0,0,760,400,"#17333656");
    box(ctx,35,18,690,300,"#ffefccde",13,ink);
  });
}
function note(ctx,s,x=380,y=358,max=624){
  box(ctx,x-max/2-9,y-27,max+18,54,ink,10,cream);
  label(ctx,s,x,y+1,{size:31,max,color:gold});
}
function pair(ctx,L,R,pitch,hide,t=1){
  const k=87;
  for(const [i,n] of [L,R].entries()){
    const x=380+(i?173:-173)*t,shape=cabinet[n],y=168+shape.h*k*Math.cos(pitch)/2;
    solid(ctx,shape,{x,y,scale:k,pitch,silhouette:hide});
    if(t===0)break;
  }
}
function light({ctx,m,index}){
  stage(ctx);
  const split=m.range(7.7,12.6);
  const pitch=.48*m.range(16.6,21.8)+(pi/2-.48)*m.range(25.15,29.3);
  pair(ctx,1,4,pitch,index<=1,split);
  if(index<2)note(ctx,index===0?"Was wirft diesen Schatten?":"Gleiche Höhe · gleiche Breite");
  else{
    note(ctx,"Quader",207,358,230);
    note(ctx,"Zylinder",553,358,232);
  }
}
function edges({ctx,index,m}){
  stage(ctx);
  const shape=cabinet[index===3?0:1];
  const yaw=-.48+.92*m.range(11.5,17.4)-.91*m.range(18.5,25);
  const pitch=.44;
  const centre=index===3?239:233,scale=91,y=168+shape.h*scale*Math.cos(pitch)/2;
  const c=solid(ctx,shape,{x:centre,y,scale,pitch,yaw,hidden:index===1||index===2});
  const signs=faceSigns(shape,c);
  if(index===0){
    const panel=shape.panels[1];
    group(ctx,{opacity:m.range(1.7,3.8)},()=>polygon(ctx,panel.vertices.map(c.project),"#17726bca",ink,3));
  }
  if(index===1||index===2){
    const near=shape.edges.filter(e=>e.sides.some(i=>signs[i]>1e-8));
    for(const e of near){
      const edge=[e.a,e.b].map(c.project);
      line(ctx,edge,ink,7);
      line(ctx,edge,index===1?gold:cream,3.7);
    }
    if(index===2)for(const vertex of shape.vertices){
      const visible=near.some(e=>e.a===vertex||e.b===vertex);
      dot(ctx,...c.project(vertex),8,visible?gold:cream,ink,3);
    }
  }
  const texts=["6 Flächen","12 Kanten","8 Ecken","12 gleiche Kanten"];
  const sub=["je zwei gegenüber","4 + 4 + 4","4 oben, 4 unten","6 Quadrate"];
  label(ctx,texts[index],583,135,{color:ink,weight:600,size:34,max:244});
  label(ctx,sub[index],583,211,{color:ink,size:30,max:235});
  note(ctx,["Quader · eine Fläche vorn","Gestrichelt · verdeckte Kanten","Drei Kanten treffen sich an einer Ecke.","Der Würfel ist ein besonderer Quader."][index]);
}
function round({ctx,m,index}){
  stage(ctx);
  const pitch=.46,k=86,y=174+2.1*k*Math.cos(pitch)/2;
  const q=cabinet[4];
  solid(ctx,q,{x:224,y,scale:k,pitch});
  const r=q.r*k;
  const bh=r*Math.sin(pitch),top=y-q.h*k*Math.cos(pitch);
  if(index===0){
    ellipse(ctx,224,top,r,bh);ctx.fillStyle="#147166b8";ctx.fill();
    arc(ctx,[224,top],3,0,2*pi,ink,3);
  }else{
    for(const y0 of [top,y]){
      ctx.beginPath();ctx.ellipse(224,y0,r,bh,0,0,pi);
      ctx.strokeStyle=ink;ctx.lineWidth=7;ctx.stroke();
      ctx.strokeStyle=gold;ctx.lineWidth=4;ctx.stroke();
      group(ctx,{},()=>{
        if(y0===y)ctx.setLineDash([6,7]);
        ctx.beginPath();ctx.ellipse(224,y0,r,bh,0,pi,2*pi);
        ctx.strokeStyle=ink;ctx.lineWidth=3.1;ctx.stroke();
      });
    }
  }
  const title=index?"Zwei Kreisränder":"Zwei Kreisflächen";
  label(ctx,title,535,123,{color:ink,size:34,max:303});
  label(ctx,index?"Keine Ecken":"Ein Mantel",535,204,{color:ink,size:34,max:290});
  note(ctx,index?"Rundherum ohne Ecke":"Der Mantel ist gebogen.");
}
function roofs({ctx,index,m}){
  stage(ctx);
  if(!index){
    for(const [i,n] of [3,5].entries())solid(ctx,cabinet[n],{
      x:380+(i?167:-167),y:261,scale:87,pitch:0,silhouette:true});
    note(ctx,"Zwei Dreiecke · was steckt dahinter?");
    return;
  }
  const angle=.36*m.range(9.4,11.8)+(pi/2-.36)*m.range(20.3,25.9);
  pair(ctx,3,5,angle,false);
  note(ctx,"Pyramide",207,358,242);
  note(ctx,"Kegel",553,358,240);
}
sequence([
  {paint:light,paper:"night",lines:[
    [0,"Wir beleuchten zwei Bauteile mit parallelen Strahlen von vorn. Ihre Schatten liegen aufeinander. Sind die Körper gleich?"],
    [8,"Wir schieben zwei Umrisse auseinander. Die Rechtecke waren genau deckungsgleich. Höhe und Breite stimmen überein."],
    [16,"Wir heben den Blick ein Stück. Links erkennen wir eine ebene Seite. Rechts sehen wir eine Rundung."],
    [25,"Direkt von oben erscheint links ein Rechteck und rechts ein Kreis. Jetzt können wir Quader und Zylinder unterscheiden."]
  ]},
  {paint:edges,paper:"night",lines:[
    [34,"Am Quader heißt jedes begrenzende Rechteck eine Fläche. Vorn und hinten, links und rechts, oben und unten sind es sechs."],
    [43,"Zwei benachbarte Flächen haben eine Kante gemeinsam. Vier oben, vier unten und vier dazwischen ergeben zwölf."],
    [52,"Wo drei Kanten zusammentreffen, liegt eine Ecke. Wir zählen auch die verdeckten mit. Oben vier und unten vier ergeben acht."],
    [61,"Beim Würfel sind alle zwölf Kanten gleich lang. Er gehört zu den Quadern. Seine sechs Flächen sind Quadrate."]
  ]},
  {paint:round,paper:"night",lines:[
    [70,"Der Zylinder hat zwei gleich große Kreisflächen. Die gebogene Fläche dazwischen heißt Mantel."],
    [79,"An den beiden Kreisrändern treffen Mantel und Kreisflächen aufeinander. Der Zylinder hat keine geraden Kanten und keine Ecken."]
  ]},
  {paint:roofs,paper:"night",lines:[
    [89,"Von vorn sehen wir an den beiden anderen Dächern je ein Dreieck. Was möchtest du sehen, um die Dachformen zu unterscheiden?"],
    [98,"Links treffen vier dreieckige Flächen aufeinander. Rechts läuft ein gebogener Mantel in eine Spitze. Beide Dächer haben eine Spitze."],
    [108,"Wir schauen senkrecht von oben. Über dem Quadrat der Pyramide laufen vier Kanten zur Spitze. Der Kegel hat eine kreisrunde Grundfläche."],
    [117,"Eine zweite Blickrichtung kann verraten, was in der ersten verborgen blieb."]
  ]}
],{cover:24});
