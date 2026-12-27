import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,term } from "../../shared/math/tasks/answer.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,series,riseRun } from "../../shared/math/view/chart.js";
function missing(tag,title,a,b,m,c){
  const grid=plane([0,6],[0,24],[67,51,635,276]);
  const equation=m+"t"+(c<0?"":"+")+c;
  const question="Nach "+a[0]+" min sind "+a[1]+" l im Fass, nach "+b[0]+" min sind es "+b[1]+" l. Bestimme für die Zeit vom Start bis zur zweiten Messung die lineare Funktion.";
  return {tag,title,question,paper:m>0?"tide":"clay",alt:"Zeit in Minuten, Volumen in Litern. "+question,
    paint({ctx,p,model}){
      chart(ctx,p,grid,{dx:1,dy:4,xTitle:"Zeit in min",yTitle:"Volumen in l"});
      if(model.assisted||model.done)riseRun(ctx,p,grid,a,b,{run:(b[0]-a[0])+" min",rise:(b[1]-a[1])+" l"});
      series(ctx,p,grid,model.done?[[0,c],a,b]:[a,b],{marks:model.done?[[0,c],a,b]:[a,b],active:model.done?0:-1});
    },
    fields:[number("slope","Änderungsrate",m,{unit:"l/min",wrong:"Teile die Volumenänderung durch die verstrichene Zeit zwischen den Messungen."}),
      number("start","Anfangsbestand",c,{unit:"l",wrong:"Gehe vom ersten Messpunkt aus bis Minute null zurück. Achte auf das Vorzeichen der Rate."}),
      term("rule","Gleichung mit t","t",equation,{prefix:"V(t) =",wrong:"Die Rate ist der Faktor vor t. Die Probe an beiden Messpunkten muss stimmen."})],
    hint:"Betrachte nur die Veränderung über "+(b[0]-a[0])+" Minuten. Zurück zum Start führt V(0) = V(t) − m · t.",
    solution:"("+b[1]+" − "+a[1]+") : ("+b[0]+" − "+a[0]+") = "+m+" l/min. Am Anfang sind es "+a[1]+" − ("+m+") · "+a[0]+" = "+c+" l. Also V(t) = "+equation.replace("-","−")+" für 0 ≤ t ≤ "+b[0]+". Bei "+b[0]+" min sind es "+b[1]+" l."};
}
exercise({decoration:false,lead:"Wir nehmen vom Start bis zur zweiten Messung eine konstante Rate an. Die Zeit t zählt in Minuten, das Volumen V in Litern.",
 steps:[missing("Zulauf","Der Beginn fehlt",[2,11],[5,20],3,5),
  missing("Entnahme","Rückwärts zum vollen Anfang",[1,18],[4,6],-4,22)],
 ending:"Der Anfangsbestand ist zurückgerechnet. Dass die Rate auch vor der ersten Messung gleich war, ist eine Annahme des Modells."});
