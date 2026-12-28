import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { portion } from "../../shared/math/tasks/portion.js";
import { strip } from "../../shared/math/view/amount.js";
import { box,label,line,group } from "../../shared/math/view/draw.js";
import { ellipse,gradient } from "../../shared/math/view/surface.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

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

function bowl(ctx,x,y,r,fill){
  const inside=()=>{ctx.beginPath();ctx.moveTo(x-r,y);ctx.bezierCurveTo(x-r*.9,y+r*.92,x+r*.9,y+r*.92,x+r,y);ctx.closePath();};
  ellipse(ctx,x,y+r*.72,r*.62,9);ctx.fillStyle="#2f1a1026";ctx.fill();
  inside();ctx.fillStyle=gradient(ctx.createLinearGradient(x-r,0,x+r,0),"#fff8e4","#f1dcb8","#c79a68");ctx.fill();
  ctx.strokeStyle="#7a4a2a";ctx.lineWidth=2;ctx.stroke();
  if(fill>0){
    ctx.save();ctx.globalAlpha*=fill;
    ellipse(ctx,x,y+4,r*.88,13);ctx.fillStyle="#b9502c";ctx.fill();
    ellipse(ctx,x-r*.2,y+1,r*.42,4);ctx.fillStyle="#ffd9a870";ctx.fill();
    ctx.restore();
  }
  ellipse(ctx,x,y,r,17);ctx.strokeStyle="#7a4a2a";ctx.lineWidth=3;ctx.stroke();
}
const bowls=reveal({paper:"linen",alt:"Eine Strecke von einem Liter ist zu drei Fünfteln gefüllt. Darunter stehen drei leere Schalen.",
  explain:"Jedes gefüllte Fünftel fließt in eine eigene Schale.",
  paint({ctx,p,m,model}){
    label(ctx,"1 Liter",380,40,{size:29,face:"Fraunces",color:p.ink});
    strip(ctx,p,{x:80,y:66,unit:600,amount:3/5,parts:5,height:58,paint:"#b9502c"});
    for(let i=0;i<3;i++){
      const x=140+240*i,full=m.stagger(i,.7,.4,.6);
      group(ctx,{opacity:full},()=>line(ctx,[[140+120*i,131],[x,235]],p.mark,3,[4,7]));
      bowl(ctx,x,262,78,full);
      if(model.done&&i<2)group(ctx,{opacity:m.range(2.4,3)},()=>label(ctx,"1/5 l",x,358,{size:30,color:p.mark,face:"Fraunces"}));
    }
  }});
shortTest({decoration:false,lead:"Stelle deine Lösung als Bild her. Die Strecke oben bleibt ein ganzer Liter.",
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
  widget:bowls,
  fields:[number("one","Eine Schale","1/5",{unit:"l",wrong:"Denke an drei gleich große Fünftelliter. Jede Schale erhält eines davon."}),
    number("both","Zwei Schalen","2/5",{unit:"l",wrong:"Du brauchst zweimal den Inhalt einer Schale. Das Ergebnis muss kleiner als der gesamte Vorrat sein."})],
  hint:"Der Vorrat umfasst drei Fünftel eines Liters. Markiere je ein Fünftel für jede der drei Schalen.",
  solution:"Die drei Fünftel verteilen sich als 1/5 l pro Schale. Zwei Schalen enthalten 2/5 l, also 0,4 l. Das sind zwei Drittel des Vorrats."});
