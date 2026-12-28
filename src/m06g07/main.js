import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { forestRoute } from "../../shared/math/scenes/forest-route.js";
import { drawingScale } from "../../shared/math/models/drawing-scale.js";
import { decimal } from "../../shared/math/view/plot.js";
import { unfold } from "../../shared/math/scenes/unfold.js";
import { label,box,line,dot } from "../../shared/math/view/draw.js";

const {scale,left,right,map}=forestRoute();
const cm=(id,title,answer,wrong)=>number(id,title,answer,{unit:"cm",wrong});
function instrument(target,start){
  const n=2*scale.onPaper(target).number();
  return {widget:afterAnswer(pointer,{label:"Planlineal",min:0,max:14,start,left,right,duration:2.55,
    describe:t=>"Auf dem Papier · "+decimal(t/2)+" cm",
    alt:"Gerader Weg vom Hof bei null über den Steg bei drei zum Waldtor bei fünfeinhalb Zentimetern. Das Lineal hat halbe Zentimeter als kleinste Schritte.",
    paint({ctx,m,model}){map(ctx,model.pos,{target,progress:m.range(.1,2.2)});}}),
    validate:v=>(v.position??start)===n?null:target===110?
      "Bringe die rote Spitze genau unter den Punkt am Waldtor. Ein kleiner Schritt misst einen halben Zentimeter.":
      "Suche auf dem Papier die Strecke für 60 Meter, vom Hof aus gemessen. 20 Meter entsprechen einem Zentimeter."};
}
const choices=[1000,2000,5000].map(d=>drawingScale(d));
const formats=unfold({alt:"Ein gerader Weg von 140 Metern soll in acht Zentimeter Zeichenbreite passen.",
  explain:"Von oben nach unten sind es 14, 7 und 2,8 Zentimeter. Die senkrechte Marke steht bei acht.",body:272,
  start:"140 m    →    höchstens 8 cm",finish:"14 000 cm : 2 000 = 7 cm",
  draw({ctx,p,progress,done}){
    const x=175,unit=35;
    line(ctx,[[x+8*unit,33],[x+8*unit,259]],p.mark,3,[6,6]);
    label(ctx,"8 cm",x+8*unit,21,{color:p.mark,size:29});
    for(const [i,d] of choices.entries()){
      const y=77+72*i,w=d.onPaper(140).number();
      label(ctx,"1 : "+d.denominator,89,y,{size:31,color:p.ink});
      if(progress>0)box(ctx,x,y-13,w*unit*progress,26,i===1?p.mark:p.ink,6);
      if(done)label(ctx,decimal(w),x+w*unit+14,y,{align:"left",size:30,color:p.ink});
    }
  }});
const copy=unfold({body:242,alt:"Eine Maßstabsleiste für zwanzig Meter wird in der Kopie doppelt so lang.",
  explain:"Oben ein Zentimeter, unten zwei. Beide Leisten stellen denselben Weg von zwanzig Metern dar.",
  start:"1 : 2 000   →   1 : ?",finish:"2 : 2 000 = 1 : 1 000",
  draw({ctx,p,progress}){
    for(const [i,name] of ["Original","Kopie"].entries()){
      const y=60+124*i,x=173,w=180*(1+i*progress);
      label(ctx,name,88,y,{size:30,color:p.ink});
      line(ctx,[[x,y],[x+w,y]],p.ink,7);
      for(const u of [x,x+w])dot(ctx,u,y,9,p.paper,p.ink,3.8);
      label(ctx,"20 m",x+w+75,y,{size:32,color:p.ink});
      label(ctx,i===0?"1 cm":progress===1?"2 cm":"?",x+w/2,y+39,{size:30,color:p.mark});
    }
  }});
exercise({decoration:false,steps:[
  {title:"Das Waldtor",tag:"Messen",
    question:"Auf dem Papier steht 1 : 2 000. Das bedeutet, 1 cm auf dem Plan steht für 2 000 cm draußen. Der Hof liegt an der Null. Ziehe die rote Spitze auf dem Plan zum Waldtor. Rechne den geraden Weg in Meter um.",
    ...instrument(110,2),
    fields:[number("unit","Ein Plan-Zentimeter steht für",20,{unit:"m",wrong:"100 cm sind ein Meter. Teile die 2 000 cm durch 100."}),
      number("distance","Vom Hof bis zum Waldtor",110,{unit:"m",wrong:"Lies am eingebauten Lineal auch den halben Zentimeter ab und rechne mit 20 m pro Zentimeter."})],
    hint:"Auf dem Bildschirm kann der Plan vergrößert sein. Lies die Zentimeter am gezeichneten Lineal. Zwischen zwei großen Strichen liegt ein kleiner.",
    solution:"Der Weg misst 5,5 cm auf dem Plan. 2 000 cm sind 20 m. Fünf ganze Zentimeter ergeben 100 m, der halbe weitere 10 m. Zusammen sind es 110 m."},
  {title:"Zurück auf den Plan",tag:"Umkehren",
    question:"Vom Hof bis zur Mitte des Stegs sind es im Gelände 60 m. Stelle die passende Länge im Maßstab 1 : 2 000 ein. Wie viele Meter bleiben vom Steg bis zum Waldtor, das 110 m vom Hof entfernt ist?",
    ...instrument(60,12),
    fields:[cm("paper","Vom Hof bis zum Steg auf Papier",3,"Wie oft passen 20 Meter in 60 Meter?"),
      number("rest","Vom Steg bis zum Waldtor",50,{unit:"m",wrong:"Der Steg liegt auf demselben geraden Weg. Ziehe die erste Strecke von der ganzen ab."})],
    hint:"Auf dem Hinweg hast du mit 20 multipliziert. Wie machst du das für eine bekannte Strecke in Metern rückgängig?",
    solution:"60 m : 20 m pro Zentimeter ergeben 3 cm auf dem Papier. Es bleiben 110 m − 60 m = 50 m. Auf dem Plan sind das 5,5 cm − 3 cm = 2,5 cm."},
  {title:"Auf acht Zentimetern Platz",tag:"Auswählen",
    question:"Ein zweiter Weg ist 140 m lang. Du hast für eine gerade Linie 8 cm Platz. Welcher der drei Maßstäbe zeichnet sie so groß wie möglich, ohne über den Rand zu gehen?",
    widget:reveal({...formats,requireAnswer:true}),fields:[cm("real","140 m in Zentimetern",14000,"Beim Wechsel von Metern zu Zentimetern wird die Zahl hundertmal so groß."),
      choice("format","Passender Maßstab",{a:"1 : 1 000",b:"1 : 2 000",c:"1 : 5 000"},"b",
        {wrong:"Teile 14 000 cm durch jede der drei Maßstabszahlen. Vergleiche die Längen mit 8 cm."}),
      cm("length","Länge auf dem gewählten Plan",7,"Wähle die längste der drei Strecken, die noch auf das Papier passt.")],
    hint:"Eine kleinere Zahl hinter dem Doppelpunkt macht das Bild einer festen Strecke größer.",
    solution:"140 m sind 14 000 cm. Bei 1 : 1 000 würde die Linie 14 cm lang, bei 1 : 2 000 genau 7 cm, bei 1 : 5 000 nur 2,8 cm. Von den passenden Plänen nutzt der mittlere den Platz besser."},
  {title:"Die vergrößerte Kopie",tag:"Kopieren",
    question:"Beim Kopieren wird jede Länge des Papierplans 1 : 2 000 verdoppelt, auch die Maßstabsleiste für 20 m. Welche Zahl muss jetzt hinter 1 : stehen? Was ist mit der mitkopierten Leiste?",
    widget:reveal({...copy,requireAnswer:true}),fields:[
      number("factor","Neue Maßstabszahl",scale.enlarge(2).denominator.toString(),{wrong:"Jetzt stehen zwei Papierzentimeter für dieselben 2 000 echten Zentimeter. Teile beide Zahlen durch zwei."}),
      choice("bar","Gilt die Leiste „20 m“ noch?",{yes:"Ja, Weg und Leiste wurden im selben Verhältnis vergrößert.",
        no:"Nein, der Weg im Gelände ist jetzt 40 m lang."},"yes",
        {wrong:"Die Kopie verändert kein Stück des echten Weges."})],
    hint:"Wenn die Leiste zwei Zentimeter lang wird, wie viel entspricht einem einzigen Zentimeter?",
    solution:"2 cm auf dem Papier stehen jetzt für 2 000 cm draußen. 1 cm steht also für 1 000 cm. Der Maßstab lautet 1 : 1 000. Die mitkopierte Leiste für 20 m passt weiterhin genau."}
],ending:"Maßstabszahlen vergleichen gleiche Einheiten. Eine mitvergrößerte Leiste behält ihre Bedeutung. Die aufgedruckte Maßstabszahl gilt nur für die vorgesehene Papiergröße."});
