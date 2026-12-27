import { observe } from "../../shared/math/stage/observe.js";
import { harvestBoard } from "../../shared/math/tasks/harvest.js";
import { balanceValue } from "../../shared/math/view/harvest.js";
import { decimal } from "../../shared/math/view/plot.js";

const initial=[2,2,4];
observe({
  lead:"Alle Holzfrüchte wiegen gleich. Balken und Schalen zählen im Modell nicht mit. Tippe auf die Schalen oder ziehe eine Frucht zur nächsten Schale. Findest du zwei Anordnungen mit derselben Mitte?",
  widget:harvestBoard({initial,variants:true,show:()=>true}),
  comment({loads=initial}){
    const [a,b,c]=loads,n=a+b+c;
    if(!n)return "Jetzt fehlt das Gewicht. Mit einer einzigen Frucht kannst du jede der drei Schalen ins Gleichgewicht bringen.";
    const x=balanceValue(loads);
    if(a===c)return a?b?"Die beiden äußeren Schalen gleichen sich aus. Was geschieht, wenn du die mittlere leerst?":"Die Mitte liegt bei 1. Genau dort liegt keine einzige Frucht.":"Alle liegen auf der 1. Verlege je eine nach links und rechts. Was ändert sich dabei?";
    if(!a&&!b||!b&&!c)return "Die Auflage steht genau unter der einzigen gefüllten Schale. Nimm eine Frucht mit zur anderen Seite.";
    return "Die Mitte liegt "+(c>a?"rechts":"links")+" von 1. Die Summe aller Schalenzahlen ist "+(b+2*c)+". Teile sie durch "+n+" und vergleiche mit der Anzeige bei "+decimal(x,3)+".";
  }
});
