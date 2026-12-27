import { observe } from "../../shared/math/stage/observe.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { trailLens,pathX,place } from "../../shared/math/scenes/trail-lens.js";
import { decimal } from "../../shared/math/view/plot.js";

const height=x=>.2*(x-50)+11*Math.sin(x/9)+4*Math.cos(x/4);
const glass=trailLens(height);
const position=({x=80})=>x/2;
function direction(v){
  const u=position(v),delta=height(u+.25)-height(u-.25);
  return Math.abs(delta)<.085?"fast waagerecht":delta>0?"bergauf":"bergab";
}
observe({lead:"Ziehe den Punkt links über den goldenen Weg oder wähle seine waagerechte Position am Regler. Vergrößere die Umgebung in der Lupe. Wo wird der Pfad fast gerade? Wo verläuft er fast waagerecht?",
  widget:handles({paper:"night",axes:"x",alt:"Links ein gewundenes Höhenprofil, rechts die runde Lupe mit dem gewählten Punkt im Fadenkreuz.",
    controls:[{key:"x",label:"Position",min:0,max:200,start:80,format:n=>decimal(n/2)+" m"},
      {key:"zoom",label:"Lupe",min:1,max:64,start:3,format:n=>n+"×"}],
    describe:v=>"Bei "+decimal(position(v))+" Metern verläuft der Weg lokal "+direction(v)+". Beide Achsen sind "+v.zoom+"-fach vergrößert.",
    points:v=>[{at:place(height,position(v)),pick:x=>({x:2*pathX(x)})}],
    paint({ctx,model}){glass(ctx,position(model.positions),model.positions.zoom);}
  }),
  comment(v){
    const z=v.zoom??3;
    return "Hier geht es "+direction(v)+". "+(z<7?"Die Linie beschreibt die Höhe des Wegs. Ein Meter nach oben ist im Bild genauso lang wie ein Meter nach rechts.":
      z<33?"Beobachte einen Kiesel am Rand der Linie. Wie verändert sich der Maßstabsbalken bei stärkerer Vergrößerung?":
      "Im kleinen Ausschnitt lässt sich der Weg fast mit einem Lineal nachzeichnen. Bleibt die Richtung gleich, wenn du den Messpunkt versetzt?");
  }
});
