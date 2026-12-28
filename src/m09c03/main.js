import { exercise } from "../../shared/math/tasks/exercise.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { scientific } from "../../shared/math/tasks/scientific.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { places,normalizedText } from "../../shared/math/view/places.js";
import { normalized,decadeSteps,superscript } from "../../shared/math/models/decades.js";
import { label,arrow,box,group } from "../../shared/math/view/draw.js";

function change(data,small){
  const q=normalized(data),name=small?"0,000042":"84 000 000";
  const walk=decadeSteps(q);
  return {tag:small?"Klein":"Groß",title:name+" m",question:"Schreibe dieselbe Länge zweimal in Normdarstellung. Gib jeweils den Vorfaktor und die Zehnerpotenz zusammen ein, etwa 6,1*10^4 oder 6,1E4.",
    widget:reveal({paper:small?"meadow":"tide",duration:walk.end+2.25,
      alt:"Stellenwerttafel für "+name+" Meter. Die beiden Ziffern ungleich null sind farbig hervorgehoben.",
      explain:"Die erste Ziffer ungleich null wandert um "+Math.abs(q.exponent)+" Stellen nach "+(small?"links.":"rechts.")+" Die zweite Ziffer folgt ihr.",
      paint({ctx,p,m,model}){
        const {shift,place,readAt,arrived}=walk.at(m);
        const first=small?0:7,last=small?-6:-1,w=small?96:77;
        const x=places(ctx,p,q,shift,{first,last,w,y:155,hot:arrived?0:null});
        arrow(ctx,[x(q.exponent),246],[x(place),246],p.mark,3,14);
        if(!model.show)label(ctx,"1 m = 1 000 mm",380,323,{size:35,color:p.ink,face:"Fraunces"});
        else{
          const text=arrived&&model.done?normalizedText(q)+" m = "+normalizedText(q,3)+" mm":
            readAt===null?(small?"Eine Stelle nach links · mal 10":"Eine Stelle nach rechts · geteilt durch 10"):
            readAt===0?name+" m":!model.done?q.plain(readAt)+" mal welche Zehnerpotenz?":
            q.plain(readAt)+" · 10"+superscript(-readAt)+" m";
          box(ctx,46,290,668,74,p.soft,12);
          label(ctx,text,380,326,{size:33,max:628,color:p.ink,face:"Fraunces",read:true});
        }
        group(ctx,{opacity:m.range(0,.45)},()=>label(ctx,"Einer",x(0),31,{size:22,color:p.mark}));
      }}),
    fields:[scientific("m","In Metern",data,{unit:"m"}),scientific("mm","In Millimetern",data,{unit:"mm",shift:3,
      wrong:"Ein Meter enthält tausend Millimeter. Wie viele zusätzliche Zehnerschritte sind das?"}),
      ...small?[]:[choice("reason","Was bleibt bei beiden Umrechnungen gleich?",{n:"Nur der Exponent bleibt gleich.",a:"Der normierte Vorfaktor bleibt gleich, zum Exponenten kommt 3 hinzu.",d:"Beide Male ziehe ich 3 vom Exponenten ab."},"a",{wrong:"Prüfe am Beispiel 1 m = 1 000 mm. Die kleinere Einheit führt zu einer größeren Maßzahl."})]],
    hint:small?"Wo steht die Vier? Um sie zur Einerstelle zu bringen, multiplizierst du mit einer Zehnerpotenz. Gleiche die Vergrößerung wieder aus.":"Wo steht die Acht? Zähle die Stellen bis zum Komma am Ende der ganzen Zahl.",
    solution:normalizedText(q)+" m = "+normalizedText(q,3)+" mm. Die Maßzahl wächst beim Umrechnen um den Faktor 10³. Zur Kontrolle in Millimetern ausgeschrieben ergibt sich "+q.plain(3)+"."};
}
exercise({decoration:false,lead:"Der Vorfaktor soll mindestens 1 und kleiner als 10 sein. Welche Stelle bestimmt den Exponenten?",
  steps:[change("0.000042",true),change("84000000",false)],
  ending:"Das Vorzeichen des Exponenten hängt davon ab, wo die erste Ziffer ungleich null steht. Die Änderung des Exponenten hängt vom Verhältnis der Einheiten ab."});
