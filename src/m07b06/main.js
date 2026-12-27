import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { portion } from "../../shared/math/tasks/portion.js";
import { strip } from "../../shared/math/view/amount.js";
import { box,label,line } from "../../shared/math/view/draw.js";

const pieces=portion({paper:"tide",start:2,limit:8,unit:"ausgewählt",
  alt:"Obere Strecke ein Liter, gefüllt zu zwei Dritteln. Die untere Strecke hat genau die Länge des gefüllten Anteils.",
  paint({ctx,p,model}){
    const {count,selected}=model, w=432/count;
    label(ctx,"1 Liter",380,46,{size:31,face:"Fraunces",color:p.ink});
    strip(ctx,p,{x:56,y:85,unit:648,amount:2/3,parts:3,height:62});
    for(const x of [56,488])line(ctx,[[x,147],[x,229]],p.ink,2,[7,6]);
    label(ctx,"⅔ l",272,188,{size:32,color:p.ink});
    for(let i=0;i<count;i++){
      const yes=selected.has(i);
      box(ctx,56+i*w,230,w-2,66,yes?p.mark:p.soft,5,p.ink);
      label(ctx,i+1,56+(i+.5)*w,263,{color:yes?p.paper:p.ink,size:30});
    }
    if(model.done){
      label(ctx,"zusammen",619,241,{color:p.ink,size:25});
      strip(ctx,p,{x:56,y:348,unit:648,amount:.5,parts:2,fine:count*3/2,reveal:1,height:25,paint:p.mark});
      label(ctx,"½ l",621,287,{size:41,color:p.mark,face:"Fraunces"});
    }
  }});

shortTest({lead:"Stelle deine Lösung als Bild her. Die Strecke oben bleibt ein ganzer Liter.",
 steps:[{title:"Ein Anteil vom Vorrat",question:"Du hast 2/3 l Saft. Wie viel sind 3/4 davon? Teile den unteren Streifen mit − oder +. Wähle die passenden Stücke über ihre Nummern aus.",
   widget:pieces,
   validate:({parts=2,selected=[]})=>{
     if(parts%4!==0)return "Die vier gleich großen Gruppen müssen sich aus ganzen Stücken bilden lassen. Teile den Vorrat feiner.";
     if(4*selected.length!==3*parts)return "Die Einteilung passt. Markiere drei von vier gleich großen Gruppen.";
   },
   fields:[number("litres","Menge der gewählten Stücke","1/2",{unit:"l",wrong:"Deine Anteile beziehen sich auf den Vorrat von 2/3 l. Ein Viertel dieses Vorrats ist ein Sechstelliter."})],
   hint:"Was gehört hier zum Ganzen? Teile nur den gefüllten Teil in vier. Lege drei dieser Stücke nebeneinander und vergleiche mit einem Liter.",
   solution:"Vier gleiche Stücke aus 2/3 l sind je 1/6 l groß. Drei davon ergeben 3/6 l = 1/2 l. Auch sechs von acht Stücken ergeben dieselbe Menge."}],
 ending:"Ein Viertel des Vorrats bleibt übrig. Dieses Viertel entspricht einem Sechstel des ganzen Liters."}, {title:"Zwei von drei Schalen",
  question:"Verteile 3/5 l Saft gleichmäßig auf drei Schalen. Zwei davon werden für ein Sorbet verwendet. Wie viel Saft ist in einer Schale und wie viel kommt insgesamt ins Sorbet?",
  fields:[number("one","Eine Schale","1/5",{unit:"l",wrong:"Denke an drei gleich große Fünftelliter. Jede Schale erhält eines davon."}),
    number("both","Zwei Schalen","2/5",{unit:"l",wrong:"Du brauchst zweimal den Inhalt einer Schale. Das Ergebnis muss kleiner als der gesamte Vorrat sein."})],
  hint:"Der Vorrat umfasst drei Fünftel eines Liters. Markiere je ein Fünftel für jede der drei Schalen.",
  solution:"Die drei Fünftel verteilen sich als 1/5 l pro Schale. Zwei Schalen enthalten 2/5 l, also 0,4 l. Das sind zwei Drittel des Vorrats."});
