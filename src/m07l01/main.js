import { sequence } from "../../shared/math/stage/sequence.js";
import { greenhouse,rainfallOverRoof,cask } from "../../shared/math/material/greenhouse.js";
import { catcher } from "../../shared/math/material/rain.js";
import { group,box,line,label,polygon } from "../../shared/math/view/draw.js";
import { rings } from "../../shared/math/material/ripple.js";
import { catchment } from "../../shared/math/models/catchment.js";
import { track } from "../../shared/math/core/motion.js";

const garden=greenhouse();
const scale=track([0,1.02],[11,1.15],[23,1.48],[34,1.58],[45,1.17],[61,1.02],[77,1.27]);
const center=track([0,[380,200]],[11,[345,181]],[23,[345,145]],[34,[501,246]],[45,[421,221]],[61,[385,201]],[77,[452,241]]);
const rain=catchment({area:3,depth:8,loss:25});
function view({ctx,m}){
  const [u,v]=m.at(center),zoom=m.at(scale);
  const a=m.range(4,13)-m.range(46,57),flow=m.range(14,22)-m.range(51,62);
  const t=m.reduced?1:m.t;
  group(ctx,{x:380-u*zoom,y:200-v*zoom,sx:zoom},()=>{
    garden(ctx);
    box(ctx,0,0,760,400,"#173e42"+Math.round(68*a).toString(16).padStart(2,"0"));
    rainfallOverRoof(ctx,t,a);
    cask(ctx,{t,stream:flow,fill:m.range(15,61)*rain.inlet.number()/24});
    catcher(ctx,648,290,m.range(6,54)*12);
    group(ctx,{opacity:a},()=>rings(ctx,647,287,39,t%2.1,{duration:1.04}));
    const k=m.range(43,49)-m.range(56,60);
    group(ctx,{opacity:k},()=>{
      for(let i=0;i<5;i++){
        const x=35+i*86;
        line(ctx,[[x,23],[x,59]],"#fff2ac",2.5);
        polygon(ctx,[[x-5,58],[x+5,58],[x,67]],"#fff2ac");
      }
      line(ctx,[[22,26],[406,26]],"#fff2ac",3.1);
      line(ctx,[[595,268],[701,268]],"#fff2ac",3.1);
    });
    group(ctx,{opacity:m.range(62,67)},()=>{
      for(const [x,y,text] of [[463,265,"Fass"],[647,341,"Schale"]]){
        const end=x<500?435:595;
        line(ctx,[[end,y],[end+55,y]],"#fff3af",3.5);
        box(ctx,x-58,360,116,29,"#183c33f2",12);
        label(ctx,text,x,374,{color:"#fffce0",size:21});
      }
    });
  });
}
sequence([{paper:"meadow",paint:view,lines:[
 [0,"Am Morgen glänzen die Scheiben des Gewächshauses."],
 [7,"Die ersten Tropfen fallen gerade nach unten. Drüben im Beet wartet eine offene Schale."],
 [15,"Auf der Dachfläche finden die Tropfen zusammen. Die Rinne sammelt das Wasser beider Dachseiten."],
 [23,"Folge der Leitung bis zum Fass. Hinter dem schmalen Fenster steigt das Wasser."],
 [33,"Die Schale draußen steht im selben Schauer. Wie hoch wird das Wasser dort steigen?"],
 [43,"Schau auf die Fläche, die den Regen auffängt. Über der Schale ist sie klein. Das Dach sammelt weit darüber hinaus."],
 [54,"Der Regen lässt nach. Aus dem Rohr läuft noch Wasser nach."],
 [63,"Die beiden Spuren liegen verschieden hoch. Können wir daraus schon ablesen, wie viele Liter angekommen sind?"],
 [73,"Wir brauchen eine Verbindung zwischen der Regenhöhe, der Fläche und dem Volumen. Beginnen wir mit einem einzigen Millimeter."]
]}],{cover:19});
