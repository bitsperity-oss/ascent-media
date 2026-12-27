import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { catchment } from "../../shared/math/models/catchment.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { Fraction } from "../../shared/math/core/numbers.js";
import { decimal } from "../../shared/math/view/plot.js";
import { beaker } from "../../shared/math/view/amount.js";
import { budget } from "../../shared/math/view/budget.js";
import { label,box,line } from "../../shared/math/view/draw.js";
import { greenhouse,cask } from "../../shared/math/material/greenhouse.js";
const garden=greenhouse();
const flow=n=>catchment({area:4,depth:new Fraction(n,10),initial:3,loss:25,capacity:30});
const unit=n=>decimal(n/10,1)+" mm";
exercise({decoration:false,lead:"Das Beet braucht morgen 20 l. Im 30-l-Fass sind noch 3 l. Von jedem Regen auf 4 m² waagerechter Fläche gehen 25 % verloren. Bis morgen wird nichts entnommen.",
 steps:[
  {tag:"Entscheidung",title:"Der Regenmesser zeigt 6 mm",
   question:"Verwende zunächst genau diesen Wert. Wie viel kommt neu ins Fass? Entscheide dann für das Beet.",
   widget:reveal({paper:"meadow",duration:4,
    alt:"Ein Gewächshaus leitet Regen in ein Fass mit drei Litern Anfangsvorrat.",
    explain:"24 l fallen aufs Dach. 18 l erreichen das Fass. Mit dem Vorrat sind es 21 l.",
    paint({ctx,p,m,model}){
      if(!model.show){garden(ctx);cask(ctx,{t:0,stream:0,fill:3/30});}
      else budget(ctx,p,flow(60),{separate:m.range(.25,2.1),add:m.range(2.2,3.8)});
    }}),
   fields:[number("inlet","Neuer Zulauf",18,{unit:"l",wrong:"Berechne die Regenmenge auf der ganzen Fläche. Welcher Anteil erreicht die Rinne am Ende?"}),
    number("stock","Danach im Fass",21,{unit:"l",wrong:"Der Vorrat war schon vor dem Regen im Fass. Er fließt nicht über das Dach."}),
    choice("yes","Reicht das Wasser?",{yes:"Ja, mit einem Rest.",just:"Es reicht auf den Liter genau.",no:"Nein, es fehlt Wasser."},"yes")],
   hint:"1 mm Regen auf 1 m² liefert 1 l. Vergleiche die Summe aus Zulauf und Vorrat mit dem Bedarf.",
   solution:"6 · 4 l = 24 l. Ein Viertel, also 6 l, geht verloren. Die übrigen 18 l kommen zu den 3 l im Fass. Mit 21 l bleibt nach dem Gießen 1 l übrig."},
  {tag:"Messfehler",title:"Könnte das Wasser doch fehlen?",
   question:"Beim Ablesen sind bis zu 0,5 mm Fehler möglich. Stelle eine mögliche wahre Regenhöhe ein, bei der es zu wenig wäre. Berechne den Bestand für genau deine Einstellung. Die übrigen Angaben gelten als exakt.",
   widget:adjust({paper:"tide",controls:[{key:"h",label:"Wahre Regenhöhe",min:55,max:65,start:60,format:unit}],
     alt:"Regenmesser mit vergrößertem Ausschnitt um die abgelesene 6-mm-Marke.",
     describe:({h})=>"Wahre Höhe "+unit(h)+".",
     paint({ctx,p,model}){
       const h=model.positions.h;
       beaker(ctx,p,{x:190,y:355,w:145,capacity:7,volume:h/10,unit:44,parts:2,markers:[0,2,4,6],unitText:"mm"});
       const pos=v=>200-(v-60)*30;
       box(ctx,415,32,144,335,p.soft,5);
       box(ctx,415,pos(h),144,367-pos(h),p.other);
       for(const v of [55,65])line(ctx,[[263,355-v*4.4],[415,pos(v)]],p.ink,1.7,[5,6]);
       for(let v=55;v<=65;v++){
         line(ctx,[[559,pos(v)],[v%5?572:589,pos(v)]],p.ink,2.5);
         if(!(v%5))label(ctx,unit(v),609,pos(v),{color:p.ink,size:25,align:"left"});
       }
       line(ctx,[[415,pos(60)],[559,pos(60)]],p.mark,4,[8,5]);
       line(ctx,[[415,pos(h)],[559,pos(h)]],p.ink,3.4);
     }}),
   fields:[choice("direction","Wie kam die Anzeige von 6 mm zustande?",{
     high:"Die Höhe wurde zu hoch abgelesen.",low:"Die Höhe wurde zu niedrig abgelesen."},"high",
     {wrong:"Vergleiche deine wahre Höhe mit der Ablesung von 6 mm."}),
    number("less","Wasser im Fass",null,{unit:"l",check:(text,v)=>polynomial(text)[0].equals(flow(v.h??60).available),
      wrong:"Multipliziere deine Höhe mit 4, behalte drei Viertel davon und addiere erst dann 3 l."})],
   validate:({h=60})=>flow(h).available.sub(20).n>=0n?"Bei dieser Einstellung sind es immer noch mindestens 20 l. Suche eine Höhe, bei der die 1-l-Reserve ganz aufgebraucht wäre.":null,
   hint:"Pro Millimeter kommen 4 · 0,75 l = 3 l an. Welcher Ablesefehler kostet mehr als einen Liter?",
   solution:"Zum Beispiel sind bei 5,5 mm nur 4 · 5,5 · 0,75 + 3 = 19,5 l verfügbar. Auch bei 5,6 mm fehlen noch 0,2 l. Die Grenze liegt bei 17/3 mm. Darunter reicht der Vorrat nicht."}],
 ending:"Mit der ersten Ablesung planen wir 21 l. Für eine sichere Zusage müssten wir genauer messen oder mindestens einen halben Liter zusätzlich bereithalten."});
