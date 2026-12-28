import {rainEvidence} from "../../shared/math/models/rain-balance.js";
import {catchment} from "../../shared/math/models/catchment.js";
import {Fraction} from "../../shared/math/core/numbers.js";
import {convert} from "../../shared/math/core/units.js";

// Each card is complete on its own. "stock" is a separate trial in a
// larger tank. The other cards reconstruct a single shower per site.
const evenings=[
  {name:"Am Schuppen",area:2,depth:6,reference:.5,initial:2,capacity:10,
    test:[14,11],pail:2,last:4,
    list:[["sample","Regen im flachen Kasten"],["stock","Probe mit der großen Tonne"],
      ["full","Das erste Foto"],["pail","Unter dem Überlauf"],["later","Eine Stunde später"]]},
  {name:"An der Mühle",area:1.5,depth:5,reference:.4,initial:1.5,capacity:6,
    test:[9,7.5],pail:0,last:1.5,
    intent:"Eine volle Tonne und ein leerer Eimer. Hat jemand vergessen zu messen? Auch die Null ist eine Beobachtung. Was verrät sie über den Weg des Wassers?",
    list:[["stock","Die Stellprobe"],["full","Voll bis oben"],["sample","Über dem Mühlgraben"],
      ["pail","Kein einziger Tropfen"],["later","Der nasse Holzrand"]]},
  {name:"In der Gärtnerei",area:2.5,depth:4,reference:.75,initial:3.5,capacity:10,
    test:[16,11],pail:1.5,last:4,
    intent:"Im Regenbuch der Gärtnerei steht ein Wert, der zu gut klingt. Prüfe jede Spur. Passen die Messungen noch zu unserer Annahme, dass nur Regenwasser von einer einzigen Fläche zufließt?",
    list:[["full","Das Foto im Regenbuch"],["sample","Die rechteckige Wanne"],["stock","Vorrat bei den Setzlingen"],
      ["later","Der letzte Eintrag"],["pail","Das Foto von vorhin"]]}
];
const q=Fraction.decimal;
export function stations(){
  return evenings.map(({list,name,intent,area,depth,reference,initial,capacity,test,pail,last})=>{
    const standard=rainEvidence({area,depth,initial,capacity,end:capacity});
    const sample=catchment({area:reference,depth});
    return {name,intent,steps:list.map(([idea,title])=>{
      const data={area,depth,initial,capacity,end:capacity};
      if(idea==="stock")[data.capacity,data.end]=test;
      if(idea==="pail")data.spill=pail;
      if(idea==="later")data.spill=last;
      return {idea,title,record:idea==="full"?standard:rainEvidence(data),
        reference:q(reference),ml:convert(sample.gross,"l","ml"),earlier:q(pail)};
    })};
  });
}
