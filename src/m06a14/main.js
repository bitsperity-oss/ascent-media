import { shortTest } from "../../shared/math/tasks/short-test.js";
import { multi } from "../../shared/math/tasks/answer.js";
import { numeral } from "../../shared/math/tasks/numeral.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { packingTest } from "../../shared/math/scenes/packing-test.js";
import { digitGroups } from "../../shared/math/models/digit-groups.js";

function order(n,d){
  const tally=digitGroups(n);
  const sizes={five:5,six:6,nine:9};
  const correct=Object.keys(sizes).filter(key=>tally.fits[sizes[key]]);
  return {widget:reveal(packingTest(n)),fields:[
    multi("sizes","Alle passenden Größen",{five:"Je 5",six:"Je 6",nine:"Je 9"},correct,
      {wrong:keys=>{
        if(keys.includes("five")!==tally.fits[5])return "Welche beiden Endziffern können Vielfache von fünf haben?";
        if(keys.includes("six")!==tally.fits[6])return "Prüfe für sechs beide Bedingungen. Gehen Zweier und Dreier auf?";
        return "Für neun muss die Quersumme selbst ein Vielfaches von neun sein.";
      }}),
    numeral("packs","Volle Tüten zu je "+d,n/d,{wrong:"Multipliziere deine Tütenzahl mit "+d+". Ergibt das alle "+n+" Bohnen?"})
  ]};
}
shortTest({decoration:false,steps:[
  {title:"Eine Lieferung mit 126 Bohnen",
    question:"Wähle jede Größe, mit der sich alle 126 Bohnen restlos verpacken lassen. Verwende pro Versuch nur eine Größe. Wie viele Tüten brauchst du bei sechs Bohnen pro Tüte?",
    ...order(126,6),
    hint:"Welche Tüten kannst du schon an der letzten Ziffer ausschließen? Bilde dann die Summe der drei Ziffern.",
    solution:"6 und 9 passen. 126 ist gerade und 1 + 2 + 6 = 9 ist durch drei und neun teilbar. Die Endziffer 6 schließt Fünfertüten aus. Für Sechsertüten gilt 21 · 6 = 126."}
]},{
  title:"Ein anderer Vorrat",question:"Jetzt sind es 150 Bohnen. Wähle wieder alle passenden Tütengrößen. Wie viele Fünfertüten würden diesmal gebraucht?",
  ...order(150,5),
  hint:"Die letzte Ziffer ist null. Was sagt sie über Fünfer und Zweier? Für Dreier und Neuner hilft die Quersumme.",
  solution:"Die Null am Ende passt zu Fünfern und macht die Zahl gerade. 1 + 5 + 0 = 6. Das reicht für Dreier und damit zusammen mit den Zweiern auch für Sechser. Neuner gehen nicht auf. 30 · 5 = 150."
});
