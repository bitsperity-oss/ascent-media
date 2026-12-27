import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { ramp,slopeTriangle } from "../../shared/math/view/trig.js";
import { arrow,label,dot,line,group } from "../../shared/math/view/draw.js";
import { interpolate } from "../../shared/math/models/plane.js";

const triangle=ramp(77,318,4,3,84);
const {A,B,C}=triangle;
const names={base:"AC",side:"AB",height:"BC"};
const alt="A links unten, B rechts oben, der rechte Winkel C rechts unten. AC misst 4, BC misst 3, AB misst 5. Der Winkel α liegt bei A, β bei B.";
function roles(top){
  const origin=top?B:A,opposite=top?A:B;
  const angle=top?"β":"α",otherAngle=top?"α":"β",corner=top?"B":"A";
  const against=top?"base":"height",next=top?"height":"base";
  const title=top?"Jetzt von oben":"Am Fuß des Weges";
  return {tag:angle,title,question:"Du schaust von "+corner+" aus auf das Dreieck. Welche Kathete liegt dem Winkel "+angle+" gegenüber? Welche liegt an ihm an?",
    widget:reveal({paper:top?"tide":"meadow",alt,explain:alt+" Von "+corner+" führt der Pfeil zur Mitte von "+names[against]+".",
      paint({ctx,p,m,model}){
        const {opp,adj}=model.values;
        const show=model.show;
        const colors={side:p.ink,base:p.ink,height:p.ink};
        if(adj)colors[adj]=p.other;
        if(opp)colors[opp]=p.mark;
        dot(ctx,...origin,17,p.glow);
        slopeTriangle(ctx,p,triangle,{top,base:"4",height:"3",side:"5",angle,otherAngle,vertices:true,colors});
        label(ctx,"Deine Wahl",610,65,{size:34,face:"Fraunces",color:p.ink});
        for(const [i,s,v,ink] of [[0,"Gegenkathete",opp,p.mark],[1,"Ankathete",adj,p.other]]){
          const y=141+i*114;
          label(ctx,s,610,y,{size:28,color:ink});
          line(ctx,[[519,y+25],[701,y+25]],ink,2);
          label(ctx,names[v]??"?",610,y+58,{size:33,color:ink});
        }
        if(!show)return;
        const middle=interpolate(opposite,C,.5);
        arrow(ctx,interpolate(origin,middle,.41),interpolate(origin,middle,.41+.56*m.range(0,1.3)),p.ink,3.8,14,[5,6]);
        group(ctx,{opacity:m.range(1.35,1.85)},()=>{
          dot(ctx,...middle,8,p.mark,p.paper,2);
          line(ctx,[origin,interpolate(origin,C,m.range(1.4,2.8))],p.other,7);
        });
      }}),
    fields:[choice("opp","Gegenkathete zu "+angle,names,against,{wrong:"Lass den Blick durch das Innere des Dreiecks wandern. Welche Seite berührt "+corner+" gar nicht?"}),
      choice("adj","Ankathete zu "+angle,names,next,{wrong:"AB liegt dem rechten Winkel gegenüber. Suche von den beiden Katheten die mit dem Endpunkt "+corner+"."})],
    hint:"Die Hypotenuse bleibt immer AB. Die Ankathete beginnt an deinem Standort.",
    solution:corner+" ist kein Endpunkt von "+names[against]+". Diese Seite liegt "+angle+" gegenüber. "+names[next]+" ist die anliegende Kathete."};
}
exercise({decoration:false,lead:"Oben am Weg blickst du zurück. Die drei Seiten bleiben, wo sie sind. Was ändert sich mit deinem Standort?",
 steps:[roles(false),roles(true),
  {tag:"Brüche",title:"Welche Werte tauschen die Plätze?",question:"Bestimme alle vier Werte. Du kannst einen Bruch oder eine Dezimalzahl eingeben.",
   paper:"linen",alt,paint({ctx,p,model}){
     slopeTriangle(ctx,p,triangle,{vertices:true,otherAngle:"β",base:"4",side:"5",height:"3",colors:{base:p.ink,height:p.ink}});
     for(const [i,s] of ["sin α","cos α","sin β","cos β"].entries()){
       const v=model.done?["3/5","4/5","4/5","3/5"][i]:"?";
       label(ctx,s+" = "+v,605,91+72*i,{size:32,color:i<2?p.mark:p.other,face:"Fraunces"});
     }
   },
   fields:[number("sa","sin α","3/5",{wrong:"BC liegt A gegenüber. Teile ihre Länge durch die Länge von AB."}),
    number("ca","cos α","4/5",{wrong:"Zu α gehört AC als Ankathete. Der Nenner bleibt 5."}),
    number("sb","sin β","4/5",{wrong:"BC berührt B. Schau von B zur gegenüberliegenden Seite AC."}),
    number("cb","cos β","3/5",{wrong:"Am Winkel β liegt die Kathete BC an. Teile durch 5."})],
   hint:"Der Sinus verwendet die Gegenkathete, der Kosinus die Ankathete. Beide teilen durch dieselbe Hypotenuse.",
   solution:"sin α = 3/5 = cos β und cos α = 4/5 = sin β. Die Rollen der Katheten haben sich vertauscht."}],
 ending:"Im rechtwinkligen Dreieck ergänzen sich die spitzen Winkel zu 90°. Darum steckt im Sinus des einen der Kosinus des anderen."});
