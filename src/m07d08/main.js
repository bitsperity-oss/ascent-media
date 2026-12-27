import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { tank } from "../../shared/math/view/tank.js";
import { label } from "../../shared/math/view/draw.js";
import { dial } from "../../shared/math/view/dial.js";
import { linear } from "../../shared/math/core/motion.js";

function sources({ctx,p,model}){
  for(const [i,x] of [218,555].entries()){
    tank(ctx,p,{x,w:261,count:i+1,rate:3,capacity:30,cap:5,markers:[],time:1,t:.5,y:331,h:156,show:false});
    label(ctx,i?"beide zusammen":"einer allein",x,50,{color:p.ink,size:30});
    label(ctx,i?"5 l/min":"3 l/min",x,370,{color:i?p.mark:p.other,size:31});
  }
}
const check=reveal({duration:5,paper:"tide",
  alt:"Ein leeres 30-Liter-Becken mit zwei Hähnen. Ein Vorschlag lautet fünf Minuten.",
  explain:"Nach fünf Minuten reicht der Wasserstand bis 25 Liter. Die obersten fünf Liter fehlen.",
  paint({ctx,p,m,model}){
    const t=5*m.range(0,4,linear);
    tank(ctx,p,{x:316,w:350,count:2,rate:3,cap:5,time:t,t:m.t,capacity:30,h:185,y:347,
      open:t>0&&t<5,markers:[0,10,20,25,30],show:false});
    dial(ctx,p,619,196,68,t/5,{ticks:5,readout:model.show?t===5?"5 min":"…":"5 min?"});
    if(t===5)label(ctx,"25 l",316,274,{size:35,color:p.ink});
  }});
exercise({decoration:false,lead:"Im Schulgarten brauchen wir 30 Liter. Das Becken ist leer. Ein Hahn liefert 3 l/min. Beide zusammen liefern konstant 5 l/min.",
  steps:[{tag:"Modell",title:"Welche Messung zählt?",question:"Berechne die Zeit zunächst mit einem Hahn, dann mit beiden. Welchen Durchfluss verwendest du für den zweiten Versuch?",
    paper:"meadow",paint:sources,alt:"Nach einer Minute sind links drei Liter, rechts mit beiden Hähnen zusammen fünf Liter im Becken.",
    fields:[
      choice("q","Rate für beide",{double:"6 l/min, zweimal der Einzelwert",together:"5 l/min, der gemessene Gesamtwert",sum:"8 l/min, beide Messungen addiert"},"together",
        {wrong:"Der erste Hahn gehört im zweiten Versuch schon zur Messung dazu. Welche Zahl gilt für den gemeinsamen Betrieb?"}),
      number("one","Ein Hahn",10,{unit:"min",wrong:"Teile 30 l durch die gemessenen 3 l/min."}),
      number("both","Beide Hähne",6,{unit:"min",wrong:"Die 5 l/min beziehen sich auf das ganze System. Wie oft brauchen wir diese Menge?"})],
    hint:"Volumen geteilt durch gemeinsame Rate ergibt die Zeit.",
    solution:"Einzeln braucht der Hahn 30 : 3 = 10 min. Zusammen brauchen die beiden 30 : 5 = 6 min. Beide Male ergibt Rate mal Zeit genau 30 l."},
   {tag:"Probe",title:"„Fünf Minuten reichen.“",question:"Mira halbiert die zehn Minuten des ersten Versuchs. Prüfe ihren Vorschlag. Wie viel Wasser ist nach fünf Minuten im Becken? Wie viel fehlt?",
    widget:check,fields:[
      number("water","Wasser nach 5 min",25,{unit:"l",wrong:"Nimm für jede der fünf Minuten den gemeinsam gemessenen Wert."}),
      number("gap","Fehlende Menge",5,{unit:"l",wrong:"Berechne den Unterschied zum gewünschten Inhalt."})],
    solution:"5 min · 5 l/min = 25 l. Zum Ziel fehlen 5 l, also genau eine weitere Minute."},
   {tag:"Urteil",title:"Deine Nachricht an den Garten",question:"Erkläre Mira, wann die Halbierung funktionieren würde und zu welcher Zeit ihr hier schließen solltet. Kannst du den Durchfluss für drei Hähne schon sicher vorhersagen?",
    fields:[writing("why","Deine Begründung",{placeholder:"Die halbe Zeit würde reichen, wenn …"})],
    solution:"Zum Halbieren müsste sich der Gesamtzufluss auf 6 l/min verdoppeln. Gemessen sind nur 5 l/min. Also nach sechs Minuten schließen. Über drei Hähne wissen wir zu wenig. Dafür brauchen wir eine weitere Messung oder ein begründetes Modell der Leitung.",
    criteria:["Ich leite die für fünf Minuten nötige Rate aus 30 l und 5 min ab.","Ich nenne den gemessenen Wert und die daraus folgende Schließzeit.","Ich erkläre, warum die dritte Rate offenbleibt."]}],
  ending:"Das Produkt aus Rate und Zeit bleibt hier 30 l. Aus der Anzahl der Hähne allein lässt sich die Rate nicht ableiten."});
