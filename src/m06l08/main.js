import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { convert } from "../../shared/math/core/units.js";
import { catchment } from "../../shared/math/models/catchment.js";
import { waterBench } from "../../shared/math/scenes/water-bench.js";
import { rainPlane } from "../../shared/math/scenes/rain-plane.js";
import { line,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const {stage,word,ink,gold,mint,cream}=waterBench("autumn",709);
const rain=rainPlane(512);
function pane(w,depth,d,ml){
  const area=convert(w*50,"cm²","m²");
  const {gross,inlet,lost}=catchment({area,depth,loss:100/d});
  const difference=inlet.sub(convert(ml,"ml","l").mul(2));
  const answer=difference.n>0n?"more":difference.n<0n?"little":"just";
  const size=w+" cm × 50 cm";
  const format=q=>decimal(q.number(),3);
  return {widget:reveal({duration:5.7,requireAnswer:true,
    alt:"Waagerechte Scheibe von "+size+". "+depth+" Millimeter Regen. Ein Teil von "+d+" geht verloren.",
    explain:"Die Scheibe misst "+format(area)+" Quadratmeter. Von "+format(gross)+" Litern kommen "+format(inlet)+" Liter an.",
    paint({ctx,m,model}){
      stage(ctx);
      const h=depth/10;
      const {c}=rain(ctx,{width:w,depth:50,height:4,wall:.55},{x:231,y:175,unit:4.19,yaw:.26,
        pitch:.78,time:m.t,fraction:h/4,light:1-m.range(0,2.1),density:.67});
      const t=model.show?m.range(.21,2.07):0;
      if(t){
        for(let i=10;i<w;i+=10)line(ctx,[c.project([i,0,h]),c.project([i,50*t,h])],ink,2.3);
        for(let j=10;j<50;j+=10)line(ctx,[c.project([0,j,h]),c.project([w*t,j,h])],ink,2.3);
      }
      word(ctx,t<1?size:format(area)+" m²",231,39,cream,34,394);
      word(ctx,"Regen",581,69,cream);
      word(ctx,depth+" mm",581,120,gold,39);
      word(ctx,"Verlust",581,204,cream);
      word(ctx,"1 von "+d,581,252,gold,35);
      if(m.t<2.5)word(ctx,"Zwei Kannen zu je "+ml+" ml",380,352,cream,35);
      else{
        const L=407/d;
        for(let i=0;i<d;i++)box(ctx,37+i*L,315,L,54,i===d-1?"#a34321":"#177976",0,cream);
        word(ctx,format(gross)+" l gesamt",591,342,mint,32,260);
        if(m.t>3.32){
          word(ctx,format(inlet)+" l kommen an",37+L*(d-1)/2,342,cream,31,281);
          word(ctx,format(lost)+" l",444-L/2,342,cream,30,L-7);
        }
      }
    }}),fields:[
      number("area","Fläche",area.toString(),{unit:"m²",wrong:"Wandle beide Seiten in Meter um. Die Scheibe ist kleiner als ein Quadratmeter."}),
      number("total","Vor dem Verlust",gross.toString(),{unit:"l",wrong:"Ein Millimeter auf einem Quadratmeter ergibt einen Liter. Multipliziere die Fläche in m² mit der Regenhöhe in mm."}),
      number("net","In der Tonne",inlet.toString(),{unit:"l",wrong:"Ein Anteil geht verloren. Wie viele von den "+d+" gleich großen Teilen bleiben?"}),
      choice("answer","Für zwei volle Kannen",{just:"Es reicht genau.",little:"Es fehlt Wasser.",more:"Es bleibt Wasser übrig."},answer,
        {wrong:"Vergleiche den Inhalt beider Kannen in Litern mit dem Wasser, das wirklich ankommt."})]};
}
shortTest({decoration:false,steps:[
  {title:"Zwei kleine Kannen",
    question:"Auf eine waagerechte Scheibe von 80 cm mal 50 cm fallen 5 mm Regen. Ein Viertel des Wassers geht auf dem Weg zur leeren Tonne verloren. Reicht der Rest für zwei Kannen zu je 750 ml?",
    ...pane(80,5,4,750),
    hint:"Wie viele Liter ergäbe derselbe Regen auf einem ganzen Quadratmeter? Die Scheibe misst 0,8 m mal 0,5 m.",
    solution:"0,8 m · 0,5 m = 0,4 m². Bei 5 mm Regen sind es 5 · 0,4 l = 2 l. Ein Viertel davon sind 0,5 l. 1,5 l kommen an. Das sind 1 500 ml, genau zweimal 750 ml."}
]},{
  title:"Zwei größere Kannen",
  question:"Jetzt ist die waagerechte Scheibe 60 cm lang und 50 cm breit. Es regnet 10 mm. Ein Fünftel geht unterwegs verloren. Reicht das Wasser in der zuvor leeren Tonne für zwei Kannen zu je 1 250 ml?",
  ...pane(60,10,5,1250),
  hint:"Berechne die neue Fläche in Quadratmetern. Wie viele Fünftel der Regenmenge kommen an?",
  solution:"0,6 m · 0,5 m = 0,3 m². Vor dem Verlust sind es 10 · 0,3 l = 3 l. Davon kommen vier Fünftel an, also 2,4 l. Für 2 500 ml fehlen 100 ml."
});
