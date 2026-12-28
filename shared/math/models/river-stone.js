import {sectionSolid} from "./submerged.js";

// Rounded illustration with an exact volume of 45 cm³. Narrower at
// the top and with an off-centre ridge, like a polished stream pebble.
export function riverStone(){
  const rings=Array.from({length:43},(_,i)=>{
    const t=i/42;
    const area=4*t*(1-t)*(1.08-.24*t+.061*Math.cos(8*t)+.028*Math.sin(19*t));
    const offset=-.25-.14*t+.54*Math.sin(Math.PI*t)+.048*Math.sin(Math.PI*4*t);
    return [t,area,offset];
  });
  return sectionSolid(4.2,45,rings,1.14);
}
