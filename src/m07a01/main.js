import { lab } from "../../shared/math/stage/lab.js";
import { brook } from "../../shared/math/scenes/wheels.js";
import { hits } from "../../shared/math/models/groups.js";

function report({a,b},t) {
  const {left,right,last}=hits(a,b,t);
  if(!t)return "Beide starten bei 0. Die Punkte und Quadrate zeigen jeden Schlag.";
  const now=left&&right?"Beide schlagen an.":left?"A schlägt an.":right?"B schlägt an.":"Kein Schlag.";
  return t+" s · "+now+(last?" Zuletzt gemeinsam bei "+last+" s.":" Noch kein neuer gemeinsamer Schlag.");
}
function wheel(id,value){
  return {id,label:"Rad "+id.toUpperCase(),min:2,max:6,value,format:n=>n+" s"};
}
lab({lead:"Ein Schlag pro Umdrehung. Ändere die Umlaufzeiten und lass das Wasser laufen.",
  paint:brook(),controls:[wheel("a",3),wheel("b",4)],duration:36,start:"Wasser an",
  describe:(v,t)=>"Rad A braucht "+v.a+" Sekunden, Rad B "+v.b+" Sekunden. "+report(v,t),
  observe:report,hit:(audio,v,t)=>{
    if(t%v.a===0)audio.tap(1.7);
    if(t%v.b===0)audio.tap(.68);
  }});
