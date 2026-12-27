import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { signed } from "../../shared/math/view/walk.js";
import { line,box,label,arrow } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { landscape } from "../../shared/math/material/valley.js";

const far=landscape(),y=value=>100-80*value;
const level=pointer({min:-6,max:1,start:-5,vertical:true,pick:(x,v)=>(100-v)/40,
  label:"Neuer Pegel",describe:n=>"Heute "+signed(n/2)+" cm",paper:"tide",
  alt:"Pegel mit positiven Werten nach oben und Halbzentimeterschritten. Gestern minus zweieinhalb Zentimeter.",
  paint({ctx,p,model}){
    far(ctx,760,400,"lake",29);
    const pos=model.pos/2,current=y(pos),first=y(-2.5);
    box(ctx,0,current,760,401-current,gradient(ctx.createLinearGradient(0,current,0,412),"#3e999d","#165367"));
    for(let i=0;i<45;i++){
      const x=(i*41)%753,v=current+4+((i*73)%(395-current));
      line(ctx,[[x,v],[x+23,v]],"#ffffff4e",2);
    }
    box(ctx,68,22,157,349,"#fffae7",17,p.ink);
    for(let i=-6;i<=1;i++){
      const a=i/2;
      label(ctx,signed(a),148,y(a),{size:25,color:p.ink,align:"right"});
      line(ctx,[[165,y(a)],[224,y(a)]],p.ink,a===0?5:2);
    }
    line(ctx,[[225,first],[728,first]],"#ffe193",4,[8,7]);
    line(ctx,[[225,current],[728,current]],"#fff",3);
    arrow(ctx,[314,first],[314,current],"#ffe288",6,17);
    box(ctx,480,first+12,240,49,"#123c48",21);
    label(ctx,"Gestern −2,5 cm",600,first+37,{size:25,color:"#ffe29e"});
    if(model.done){
      box(ctx,392,198,252,59,p.paper,20);
      label(ctx,"Änderung +2 cm",518,228,{size:29,color:p.ink});
    }
  }});
shortTest({decoration:false,lead:"Eine feste Marke am Steg bestimmt die Null. Die Skala zählt nach oben positiv.",
  steps:[{title:"Zwei Tage am Steg",question:"Gestern stand der Pegel bei −2,5 cm. Heute zeigt er −0,5 cm. Stelle den heutigen Stand ein und gib die Änderung mit der richtigen Richtung an.",
    widget:level,validate:v=>v.position===-1?null:"Stelle zuerst den Endstand ein. Ein kleiner Schritt nach unten von der Null entspricht −0,5 cm.",
    fields:[number("difference","Änderung",2,{unit:"cm",wrong:"Wandere auf der Skala vom gestrigen Stand zum heutigen. Gehst du aufwärts oder abwärts?"})],
    hint:"Ziehe den Anfangsstand vom Endstand ab. Vier kleine Schritte entsprechen hier zwei Zentimetern.",
    solution:"−0,5 cm − (−2,5 cm) = +2 cm. Der Pfeil zeigt nach oben. Der Pegel ist gestiegen, beide Messwerte liegen unter null."}],
  ending:"Das Plus der Änderung sagt etwas über die Richtung. Der neue Stand kann trotzdem negativ sein."}, {title:"Eine Nacht mit Frost",
  question:"Am Abend zeigt das Thermometer 1,5 °C. Am Morgen steht es bei −2 °C. Berechne die Änderung mit Vorzeichen. Wie groß müsste danach der Anstieg sein, um genau 0 °C zu erreichen?",
  fields:[number("change","Änderung über Nacht","−3,5",{unit:"°C",wrong:"Berechne Endstand minus Anfangsstand. Du überquerst die Null in Richtung kleinerer Zahlen."}),
    number("up","Anschließender Anstieg",2,{unit:"°C",wrong:"Starte bei minus zwei. Du willst jetzt nur bis null zurück."})],
  hint:"Die Temperatur fällt erst um 1,5 Grad bis null und dann noch um zwei Grad.",
  solution:"Über Nacht ist die Änderung −2 − 1,5 = −3,5 °C. Von −2 °C zurück bis 0 °C steigt die Temperatur um 2 °C."});
