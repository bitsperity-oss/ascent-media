import { seedbed,paperGrid } from "./art.js";
import { packBoard,stones } from "./figures.js";
import { page,lead,fig,aside,question,lines,answer,table,p } from "./layout.js";

export function firstRound(){
  const sheets=[
    page("tisch","6A · Am Bohnentisch · Heute","Aus vielen wird eine Zahl",
      lead("Behalte die helle Bohne mit den Tupfen im Blick.")+
      question(1,"Wie viele Bohnen schätzt du auf den ersten Blick? Schreib deinen Tipp an den Rand. Kreise dann immer fünf Bohnen zusammen ein.",fig(seedbed()))+
      question(2,"Wie viele sind es genau? Zeige, wie sich aus deinen Fünfern Zehner bilden lassen. Wo ist die helle Bohne jetzt?",lines(3))+
      question(3,"Zehn Bohnen füllen eine Tüte, zehn Tüten einen Karton. Packe 103 Bohnen. Fülle möglichst viele Kartons und Tüten. Was liegt vor dir?",fig(packBoard()))+
      question(4,"Ein Regentropfen verwischt die Null. Auf dem Zettel steht nur noch 13. Was würde bei der Lieferung fehlen?",lines(2))),
    page("steine","6A · Am Bach · An einem anderen Tag","Was steht auf dem Zettel?",
      lead("Am Bach sammeln wir Steine für ein Mosaik.")+
      aside("Heute packen wir anders","Drei Steine füllen eine Tüte. Drei volle Tüten füllen eine Schachtel. Auf dem Zettel stehen von links nach rechts die Zahl der Schachteln, der losen vollen Tüten und der einzelnen Steine.")+
      question(1,"Auf dem Zettel steht 101. Zeichne die Lieferung. Du kannst sie auch zuerst aus kleinen Steinen legen.",fig(stones()))+
      question(2,"Wie viele Steine stecken in der Lieferung? Erkläre, wofür die linke 1 steht und wofür die rechte.",lines(3))+
      question(3,"Packe nun elf Steine nach der neuen Regel. Was schreibst du auf den Zettel?",fig(paperGrid(6)))+
      question(4,"Jemand sagt, die Null in 101 könne man einfach weglassen. Wie würdest du mit Steinen zeigen, ob das stimmt?",lines(3)))
  ];
  return {title:"Erste Runde",label:"Erste Runde 6",pages:sheets};
}
export function observe(){
  const blanks=["Ohne Hilfe","Mit Hinweis","Noch offen"];
  return page("beobachten","6A · Zur ersten Runde · Begleitung","Was zeigt das Kind von selbst?",
    lead("Lass das Kind die Frage erst in eigenen Worten sagen. Beobachte, worauf es zeigt und was es vermutet. Eine Zeichnung kann mehr erzählen als die letzte Zahl.")+
    aside("Am Bohnentisch","Nimm heute nur das erste Blatt. Gib vor dem Bündeln Zeit zum Schätzen. Für den Vergleich zeigt 6A01 dieselben Bohnen. Bei 6A02 kurz vor dem Tausch zum ersten Karton anhalten. Freies Zeigen und Erzählen genügen.")+
    answer("1–2","Sieben Fünfer und zwei einzelne sind 37. Je zwei Fünfer ergeben einen Zehner. Drei volle Zehner, ein Fünfer und zwei einzelne ergeben wieder 37. Die helle Bohne gehört weiter zur selben Menge.")+
    answer("3–4","103 ergibt einen Karton, keine lose Tüte und drei einzelne Bohnen. In 13 zählt die linke Eins nur eine Tüte. In der Lieferung fehlen neun Tüten mit je zehn Bohnen, zusammen 90.")+
    aside("An einem anderen Tag","Gib das zweite Blatt ohne die alte Zeichnung. Wenn das Kind hundert Steine vermutet, lass es erst eine volle Tüte, dann eine Schachtel legen. Frag erst danach nach den Ziffern.")+
    answer("1–4","Die linke Eins zählt eine Schachtel mit 3 · 3 = 9 Steinen, die rechte einen Stein. Zusammen sind es zehn. Elf werden zu 102. Ohne die mittlere Null würde aus 101 die Zahl 11 im Dreiersystem. Das wären eine Tüte und ein einzelner Stein, zusammen vier.")+
    table("Nur für dich. Lass Namen und Aufnahmen weg.",["Beobachtung",...blanks],
      ["Erklärt die Frage","Findet die Bohne wieder","Erklärt die Null","Wechselt die Packregel"].map(s=>[s,"","",""]),true)+
    p("Wo stockte es zuerst? Frage nach dem Wort oder der Bewegung. Ein Bedienproblem sagt wenig über das Rechnen aus."));
}
