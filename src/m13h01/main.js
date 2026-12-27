import { observe } from "../../shared/math/stage/observe.js";
import { orbitStudio } from "../../shared/math/tasks/orbit-studio.js";
import { brook,brookFrame } from "../../shared/math/scenes/brook.js";

const paint=brook();
observe({lead:"Ziehe den Startpunkt im goldenen Ring. Jeder Schritt dreht um den Ursprung und multipliziert den Abstand mit dem Faktor. Die Linien verbinden die Bilder, der helle Punkt zeigt den Weg. Koordinaten sind gerundet.",
  widget:orbitStudio({paint,frame:brookFrame,width:820,height:536,
    alt:"Blick auf einen Bach. Im Zahlenkreuz wächst die erste Koordinate nach rechts und die zweite nach oben. Jede Linie verbindet benachbarte Schritte."}),
  comment({trail}){
    if(!trail)return "";
    const {orbit,n}=trail;
    if(!orbit.radius)return "Genau im Ursprung. Jede Drehung und Streckung lässt diesen Punkt an Ort und Stelle. Setze ihn ein Stück nach außen.";
    if(!orbit.degrees)return orbit.factor===1?"Ohne Drehung und ohne Längenänderung bleibt der Punkt stehen.":"Alle Punkte bleiben auf demselben Strahl. Gib der Drehung ein paar Grad.";
    if(orbit.period===null){
      const trend=orbit.factor>1?"wächst":"schrumpft";
      const what=Math.abs(orbit.degrees)===180?"Die Punkte wechseln die Seite.":"Die Bahn ist offen.";
      return what+" Der Abstand zum Ursprung "+trend+" bei jedem Schritt. Was passiert beim Faktor 1?";
    }
    const turn=orbit.period*Math.abs(orbit.degrees)/360;
    const time=turn===1?"eine volle Umdrehung":turn+" volle Umdrehungen";
    if(orbit.returns(n))return "Geschlossen nach "+n+" Schritten. Insgesamt sind das "+time+". Ändere nur den Faktor um ein Hundertstel. Kommt der Punkt noch zurück?";
    return "Bei diesem Winkel braucht es "+orbit.period+" Schritte für die erste Rückkehr. Die Länge bleibt gleich. Versuche auch einen negativen Winkel.";
  }});
