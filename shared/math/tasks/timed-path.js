import { readFamily } from "./line-family.js";
import { equal3 } from "../models/triple.js";

// Equal point sets do not make equal motions. Require the same clock
// origin and velocity, allowing any algebraically equivalent components.
export function timedPath(id,label,path,{variable="t",start,speed,...options}={}){
  return {type:"line",id,label,placeholder:"x("+variable+") | y("+variable+") | z("+variable+")",...options,
    check(text){
      const {A,u}=readFamily(text,variable);
      if(!equal3(A,path.A))return start??"Prüfe den Ort bei "+variable+" = 0. Die Zeit hat denselben Anfang wie zuvor.";
      if(!equal3(u,path.u))return speed??"Prüfe die Änderung pro Sekunde. Alle drei Koordinaten verwenden dieselbe Uhr.";
      return true;
    }};
}
