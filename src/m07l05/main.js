import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { budget } from "../../shared/math/view/budget.js";
import { reference,frame } from "../../shared/math/view/reference.js";
import { label,box,line } from "../../shared/math/view/draw.js";
import { catchment } from "../../shared/math/models/catchment.js";

const rain=catchment({area:3,depth:8,loss:25});
const other=catchment({area:5,depth:6,loss:20});
const roof=reveal({paper:"night",duration:3.7,alt:"Fünf gleich große Quadratmeter, auf jedem eine Wasserschicht von 6 mm. Daneben steht: 24 l im Tank.",
  explain:({done})=>done?"Von 30 l Regen erreichen 24 l den Tank. Sechs Liter fehlen, das ist ein Fünftel.":"Der ganze Regen liegt als Balken oben. Darunter steht, wie viel davon im Tank ankommt.",
  paint({ctx,p,m,model}){
    if(model.show)return budget(ctx,p,other,{separate:m.range(.25,1.9),add:m.range(2,3.55),show:Boolean(model.done)});
    for(let i=0;i<5;i++){
      const x=70+126*i;
      box(ctx,x,76,116,150,p.soft,3,p.ink);
      for(let j=1;j<=6;j++)line(ctx,[[x+14,78+j*14],[x+102,78+j*14]],p.other,4);
      label(ctx,"1 m²",x+58,199,{size:26,color:p.ink});
    }
    label(ctx,"6 mm auf jedem Quadratmeter",380,278,{size:30,color:p.ink,face:"Fraunces"});
    label(ctx,"24 l im Tank",380,332,{size:30,color:p.mark,face:"Fraunces"});
  }});
shortTest({decoration:false,lead:"Über einer waagerechten Fläche von 3 m² fallen gleichmäßig 8 mm Regen. Am Ende der Rinne messen wir 18 Liter.",
 steps:[
  {tag:"Wasserbilanz",title:"Wie viel fehlt auf dem Weg?",
   question:"Rechne erst in Litern und dann in Prozent der gesamten Regenmenge. Wir nehmen genaue Messungen an.",
   widget:reveal({paper:"tide",duration:3.7,alt:"Eine Fläche aus drei gleich großen Quadratmetern. Auf jedem liegt eine Wasserschicht von 8 mm.",
    explain:"Vom Regen mit 24 l gelangen 18 l ins Fass. Sechs Liter bilden den fehlenden Teil.",
    paint({ctx,p,m,model}){
      if(!model.show){
        for(let i=0;i<3;i++){
          const x=98+188*i;
          box(ctx,x,93,188,188,p.soft,1,p.ink);
          for(let j=1;j<=8;j++)line(ctx,[[x+22,92+j*15],[x+166,92+j*15]],p.other,4);
          label(ctx,"1 m²",x+94,248,{size:31,color:p.ink});
        }
        label(ctx,"8 mm auf jedem Quadratmeter",380,338,{size:32,color:p.ink,face:"Fraunces"});
      }else budget(ctx,p,rain,{separate:m.range(.25,1.9),add:m.range(2,3.55)});
    }}),
   fields:[number("all","Regen insgesamt",24,{unit:"l",wrong:"Lege erst eine Schicht von 1 mm auf 1 m². Das ergibt 0,001 m³ oder einen Liter."}),
    number("lost","Fehlende Menge",6,{unit:"l",wrong:"Ziehe den gemessenen Zulauf von der ursprünglichen Menge ab."}),
    number("rate","Fehlender Anteil",25,{unit:"%",wrong:"Der ganze Regen bildet hier die 100 %. Teile den fehlenden Teil durch dieses Ganze und multipliziere mit 100."})],
   hint:"Fasse je 1 l pro Quadratmeter und Millimeter zusammen. In wie viele gleich große fehlende Portionen lässt sich der ganze Regen aufteilen?",
   solution:"3 · 8 l = 24 l. Zwischen Regen und Messbecher fehlen 24 l − 18 l = 6 l. Der Verlustanteil ist 6/24 = 1/4 = 25 %."},
  {tag:"Bezugswechsel",title:"Stimmt auch ein Drittel?",
   question:"Um welchen Bruchteil des gemessenen Zulaufs müsste dieser steigen, um die vollen 24 l zu erreichen? Was lässt sich über den Weg des Wassers sagen?",
   widget:reveal({paper:"linen",duration:3.5,alt:"Eine Skala zeigt die angekommenen 18 l und die fehlenden 6 l als zusammengehörige Strecken.",
    explain:"Der Rahmen wechselt von vier auf drei Sechsergruppen. Die fehlenden sechs Liter sind ein Drittel von 18 Litern.",
    paint({ctx,p,m,model}){
      const t=m.range(.6,2.6);
      reference(ctx,p,{share:.75,parts:4,whole:false,tip:false,fill:p.mark});
      label(ctx,"18 l",302,283,{size:32,color:p.other});
      label(ctx,"6 l",614,283,{size:32,color:p.mark});
      if(model.show){
        frame(ctx,p,{x:68,y:158,w:624-156*t,h:72,edge:p.ink,opacity:m.range(0,.5),
          title:t===0?"24 l Regen":t===1?"18 l Zulauf":""});
        if(t===1)label(ctx,"6 / 18 = 1 / 3",302,340,{size:34,color:p.ink,face:"Fraunces"});
      }
    }}),
   fields:[number("relative","Zuwachs als Bruchteil des Zulaufs","1/3",{wrong:"Die 6 l bleiben gleich. Jetzt bilden die 18 l am Auslauf das Ganze."}),
     choice("cause","Was belegen die Messwerte allein?",{
       evaporation:"Genau 6 l sind verdunstet.",pipe:"Die Rinne ist undicht.",
       uncertain:"6 l kamen bis zur Messung nicht an. Der Grund bleibt offen."},"uncertain",
       {wrong:"Kannst du mit nur zwei Mengen entscheiden, ob Wasser in der Rinne blieb oder an ihr vorbeifloss?"})],
   hint:"Vergleiche, wie oft 6 l in 24 l und in 18 l passen. Suche zwei mögliche Wege für das fehlende Wasser.",
   solution:"6/18 = 1/3. Der Zulauf müsste um ein Drittel zunehmen. Ob etwa Wasser an der Fläche haftet oder seitlich abläuft, kann erst eine weitere Beobachtung klären."}],
 ending:"Ein Viertel von 24 und ein Drittel von 18 bezeichnen dieselben sechs Liter. Die Bezugsgröße gehört zur Aussage."}, {title:"Eine andere Regenrinne",widget:roof,
  question:"Auf eine waagerechte Fläche von 5 m² fallen gleichmäßig 6 mm Regen. Ein leerer Tank fängt davon 24 l auf. Wie viel fällt insgesamt auf die Fläche und welcher Anteil davon erreicht den Tank nicht?",
  fields:[number("total","Gesamtmenge",30,{unit:"l",wrong:"Ein Millimeter auf jedem Quadratmeter entspricht einem Liter."}),
    number("loss","Fehlender Anteil in Prozent",20,{unit:"%",wrong:"Was fehlt bis zur Gesamtmenge? Beziehe den Verlust auf die gesamte Regenmenge."})],
  hint:"Berechne zuerst das Produkt aus Regenhöhe in Millimetern und Fläche in Quadratmetern. Welcher Wert entspricht hier 100 %?",
  solution:"6 · 5 = 30 l fallen auf die Fläche. Es fehlen 6 l. Bezogen auf 30 l sind das 6/30 = 1/5 = 20 %. Die Zahlen allein zeigen nicht, wo das Wasser geblieben ist."});
