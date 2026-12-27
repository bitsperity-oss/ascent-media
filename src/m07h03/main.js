import { exercise } from "../../shared/math/tasks/exercise.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { crossings } from "../../shared/math/view/crossing.js";
import { label,box } from "../../shared/math/view/draw.js";

function build({a,light,start,paper,part,tag}){
  const goal=light-a;
  const widget=adjust({paper,controls:[{key:"beta",label:"Steg B",start,min:-18,max:18,format:n=>n+"°"}],
    alt:"Der Strahl steigt um "+light+" Grad an. Der obere Steg liegt bei "+a+" Grad zur Waagerechten. Der Wechselwinkel bei A ist "+goal+" Grad groß.",
    describe:({beta})=>"Unten beträgt der Winkel "+(light-beta)+" Grad.",
    paint({ctx,p,model}){
      const beta=model.positions.beta;
      const {angle}=crossings(ctx,p,{alpha:a,beta,light,marks:model.done,spacing:201});
      angle("A",2,{text:true,ink:p.mark,r:57});
      angle("B",0,{text:true,ink:p.other,r:54});
      box(ctx,23,17,172,46,p.paper,21,p.ink);
      label(ctx,"A   "+a+"°",109,40,{color:p.ink,size:28});
    }});
  return {tag,title:part?"Drehe die Zeichnung weiter":"Was beweist dein Winkelpaar?",
    question:"Stelle Steg B so ein, dass die beiden inneren Wechselwinkel gleich groß sind. Wie groß ist dann der Nebenwinkel des markierten Winkels bei B?",
    widget,validate:({beta=start})=>beta!==a?
      "Bei A misst der Winkel "+goal+"°, bei B "+(light-beta)+"°. Verändere den unteren Steg. Es geht um die beiden inneren Winkel auf verschiedenen Seiten des Strahls.":null,
    fields:[number("other","Nebenwinkel",180-goal,{unit:"°",wrong:"Der gesuchte Winkel ergänzt den markierten Winkel bei B auf 180°."}),
      choice("why","Was begründet die Parallelität?",part?
        {seen:"Die Stege schneiden sich im Bildausschnitt nicht.",back:"Die Umkehrung des Wechselwinkelsatzes gilt auch in dieser gedrehten Lage."}:
        {forward:"Bei parallelen Geraden sind die Wechselwinkel gleich.",back:"Sind diese Wechselwinkel gleich, sind die Geraden parallel.",adjacent:"Die Nebenwinkel ergänzen sich zu 180°."},"back",
        {wrong:"Du kennst die Winkel. Die Parallelität ist erst das Ziel. Welche Aussage startet bei den Winkelgrößen?"})],
    hint:"Wenn B steiler ansteigt, wird der markierte Winkel unten kleiner. Verwende am Ende die Umkehrung des Wechselwinkelsatzes.",
    solution:"Der untere Steg liegt bei "+a+"° zur Waagerechten. Beide Wechselwinkel messen "+goal+"°. Der Nebenwinkel misst "+(180-goal)+"°. Nach der Umkehrung des Wechselwinkelsatzes sind die beiden Geraden parallel."};
}
exercise({decoration:false,lead:"Die Winkel an den Stegen sind farbig markiert. Positive Neigung bedeutet nach rechts bergauf, negative nach rechts bergab.",
 steps:[build({a:8,light:66,start:-8,paper:"tide",part:0,tag:"Erster Steg"}),
        build({a:-6,light:53,start:12,paper:"clay",part:1,tag:"Neue Lage"})],
 ending:"Durch B gibt es nur eine Parallele zum oberen Steg. Wenn eine Gerade dort denselben Wechselwinkel auf derselben Seite hat, fällt sie mit dieser Parallelen zusammen."});
