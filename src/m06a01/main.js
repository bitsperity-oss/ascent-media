import { comparison } from "../../shared/math/stage/comparison.js";
import { seedBundles } from "../../shared/math/models/seed-bundles.js";
import { packingTable } from "../../shared/math/scenes/packing-table.js";

const supplies=[37,24,30,19,40,26];
comparison({
  aria:"Bohnen ordnen",states:["Einzeln","Fünfer","Zehner"],
  change:"Neue Ernte",variants:supplies.length,
  make:i=>seedBundles(supplies[i]),paint:packingTable(),
  hit(sound,from,to,seconds){
    const sign=to>from?1:-1;
    sound.cue("scatter",{level:.77,pan:-.36*sign,to:.29*sign,speed:to===0?.85:1.04});
    if(seconds>.34)sound.cue("paper",{level:.43,delay:seconds-.24,pan:.22*sign});
    if(to)sound.tap(1.13,seconds,.24);
  },
  read({count,reading},mode,ever){
    const description=count+" Bohnen auf einem Tuch. Eine helle Bohne hat braune Tupfen.";
    if(!mode)return {
      title:ever?"Noch immer "+count:"Wie viele siehst du?",
      text:ever?"Keine Bohne ist dazugekommen. Wie viele volle Zehner erwartest du?":"Behalte die helle Bohne im Blick. Tippe auf „Fünfer“ oder wische auf dem Tuch nach rechts.",
      description
    };
    const unit=mode*5,{full,rest}=reading(unit);
    const packs=full===1?"Ein voller Rahmen":full+" volle Rahmen";
    const note=rest?rest===1?"Eine Bohne bleibt übrig.":rest+" Bohnen bleiben übrig.":"Alle Rahmen sind voll.";
    const value=full+" · "+unit+(rest?" + "+rest:"")+" = "+count;
    const tip=mode===1?"Welche Fünfer kannst du zu Zehnern zusammenlegen?":
      rest>5?"Ein Fünfer und "+(rest-5)+" einzelne Bohnen reichen zusammen noch für keinen Zehner.":
      "In jedem vollen Rahmen stecken zwei Fünfer. Erkennst du beide?";
    return {title:packs,value,description:packs+" mit je "+unit+" Bohnen. "+note+" "+description,
      text:note+" "+tip};
  }
});
