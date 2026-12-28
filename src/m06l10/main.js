import { sequence } from "../../shared/math/stage/sequence.js";
import { roofSurvey } from "../../shared/math/scenes/roof-survey.js";
import { mapWindow } from "../../shared/math/models/map-window.js";
import { mapLayers } from "../../shared/math/view/map-layers.js";
import { group,dot,box,label,line,trace } from "../../shared/math/view/draw.js";
import { greenhouse,rainfallOverRoof,cask } from "../../shared/math/material/greenhouse.js";
import { rainGable } from "../../shared/math/scenes/rain-gable.js";
import { linear } from "../../shared/math/core/motion.js";
import { catchment } from "../../shared/math/models/catchment.js";

const garden=greenhouse(),side=rainGable();
const windowAt=mapWindow([2.25,2.25*400/760]);
const chart=mapLayers(windowAt,roofSurvey(),{last:1,resolution:1558});
const cream="#fff7d4",gold="#ffcb64",mint="#aaf3e4",ink="#103835";
const received=catchment({area:3,depth:8,loss:25});
function word(ctx,s,x,y,color=cream,size=35,max=674){
  label(ctx,s,x,y,{size,color,max,halo:ink,haloWidth:8});
}
function mapAt(ctx,u){
  chart.draw(ctx,760,400,u);
  box(ctx,0,0,760,400,"#092a2853");
  const unit=760/windowAt(u).width;
  return ([x,y])=>[380+x*unit,200+y*unit];
}
const boundary=[[-1,-.75],[1,-.75],[1,.75],[-1,.75],[-1,-.75]];
function rim(ctx,point,t){
  const edge=trace(boundary.map(point),t);
  line(ctx,edge,ink,9.3);line(ctx,edge,gold,5.1);
}
function depart({ctx,m,index}){
  const u=m.range(4.85,13.55);
  const at=mapAt(ctx,u);
  const [x,y]=at([-.45,-.45]);
  dot(ctx,x,y,4.7,"#754222",cream,1.6);
  if(!index){
    group(ctx,{opacity:1-m.range(5.1,7.92)},()=>{
      word(ctx,"1 m²",104,174,gold,48,144);
      word(ctx,"1 mm",104,237,cream,38,148);
      word(ctx,"1 Liter",650,204,cream,42,174);
    });
  }else{
    rim(ctx,at,m.range(10.43,14.6));
    word(ctx,"Von oben",380,34);
    word(ctx,"Was fängt den Regen auf?",380,364,gold,34);
  }
}
function section({ctx,m,index}){
  side(ctx,m);
  const t=m.range(2.29,4.53);
  if(t)group(ctx,{opacity:t},()=>word(ctx,index?"Die Breite bleibt 1,5 m":"1,5 m",380,354,gold,38));
}
const paths=[
  [[-1,-.75],[1.51,-.75],[1.51,.09],[1.73,.09],[1.73,.26]],
  [[-1,.75],[1.15,.75],[1.15,.57],[1.39,.57]]
];
function measure({ctx,m,index}){
  const at=mapAt(ctx,1);
  if(index<2){
    rim(ctx,at,1);
    word(ctx,"2 m",380,34,gold,40);
    word(ctx,"1,5 m",131,200,gold,38);
    if(index)word(ctx,"3 m²",380,198,cream,53);
    word(ctx,index?"8 mm Regen   ·   24 Liter":"2 m · 1,5 m = 3 m²",380,366,mint,38);
  }else{
    for(const [i,path] of paths.entries()){
      const f=m.range(16.05+i*.61,22.69+i*.41,linear);
      const points=trace(path.map(at),f);
      if(!points.length)continue;
      line(ctx,points,ink,9.4);line(ctx,points,mint,4.6);
      dot(ctx,...points.at(-1),8.2,gold,ink,2.4);
    }
    word(ctx,"Zwei Rinnen",380,34,gold);
    word(ctx,"Wie viel kommt an?",380,366);
  }
}
function arrive({ctx,m,index}){
  const wet=1-m.range(7.46,12.74);
  const flow=m.range(1.7,4.7)-m.range(11.62,14.59);
  const t=m.reduced?.5:m.t;
  const scale=1+.22*m.range(5.2,15.46)-.22*m.range(16.1,23.91);
  const volume=received.inlet.number()*m.range(2.09,14.06);
  group(ctx,{x:420*(1-scale),y:232*(1-scale),sx:scale},()=>{
    garden(ctx);
    box(ctx,0,0,760,400,"#11394449");
    rainfallOverRoof(ctx,t,wet);
    cask(ctx,{t,stream:flow,fill:volume/24});
    if(index>0){
      const level=341-101*received.inlet.number()/24;
      const points=[[478,level],[577,level]];
      group(ctx,{opacity:m.range(13.71,14.4)},()=>{
        line(ctx,points,ink,6.8);line(ctx,points,mint,3.8);
        word(ctx,"18 l",625,level,gold,36,95);
      });
    }
  });
  if(!index){
    word(ctx,"8 mm auf 3 m²",570,51,cream,33,322);
    word(ctx,"Erwartet   24 l",570,103,gold,36,322);
  }
  if(index===2){
    word(ctx,"Erwartet   24 l",555,50,cream,34,344);
    word(ctx,"Wie viel fehlt?",555,103,mint,34,344);
    word(ctx,"Ein Teil wovon?",240,357,gold,42,397);
  }
}
sequence([
  {paint:depart,paper:"night",lines:[
    [0,"Weißt du noch, wo das goldene Stück lag? Es war eins von hundert. Über dem ganzen Quadrat lag ein Liter Wasser."],
    [8,"Jetzt gehen wir einen Schritt zurück. Das Quadrat liegt wie ein Messnetz über dem Gewächshaus. Wie viel fängt das ganze Dach auf?"]
  ]},
  {paint:section,paper:"night",lines:[
    [16,"Schau vom Giebel aus. Der Regen fällt senkrecht. Entscheidend ist, wie breit das Dach von oben erscheint."],
    [24,"Heben wir den First an, werden die schrägen Scheiben länger. Doch dieselben Tropfen treffen das Dach. Die Breite bleibt gleich."]
  ]},
  {paint:measure,paper:"night",lines:[
    [32,"Zurück von oben. Das Dach deckt ein waagerechtes Rechteck von zwei Metern Länge und anderthalb Metern Breite ab."],
    [40,"Das sind drei Quadratmeter. Diesmal regnet es acht Millimeter. Acht Liter auf jedem Quadratmeter ergeben zusammen vierundzwanzig Liter."],
    [48,"Auf jeder Seite führt eine Rinne zu einem Fass. Lass uns für einen Versuch beide Leitungen in dieselbe leere Tonne führen."]
  ]},
  {paint:arrive,paper:"night",lines:[
    [56,"Die Tonne ist groß genug. Wir warten, bis auch das letzte Wasser aus der Leitung getropft ist."],
    [64,"Am Fenster lesen wir den neuen Vorrat ab. Von den erwarteten vierundzwanzig Litern kommen nur achtzehn an."],
    [72,"Wo sind die sechs Liter geblieben? Und wenn du sagen willst, welcher Teil fehlt, welche Menge ist dann das Ganze?"]
  ]}
],{cover:52.4});
