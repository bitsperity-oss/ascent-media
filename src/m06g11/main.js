import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { pairTable } from "../../shared/math/scenes/pair-table.js";

function sowing(rows,grams,goal,stock){
  const per=grams/rows,need=goal*per,full=Math.floor(stock/per),rest=stock-full*per;
  const enough=stock>=need;
  const diagram=pairTable([["Reihen",rows,1,goal],["Saat in g",grams,per,need]],{
    hidden:[[1,1],[1,2]],start:"Vorrat    "+stock+" g",
    finish:stock+" g = "+full+" · "+per+" g"+(rest?" + "+rest+" g":""),
    from:0,to:1,arrows:[": "+rows,": "+rows],
    alt:rows+" Reihen benötigen "+grams+" Gramm. Gesucht sind die Mengen für eine Reihe und für "+goal+" Reihen.",
    explain:"Je Reihe sind es "+per+" Gramm. Für "+goal+" Reihen brauchst du "+need+" Gramm. Der Vorrat reicht für "+full+" ganze Reihen."});
  return {widget:reveal({...diagram,requireAnswer:true}),fields:[
    number("per","Saat für eine Reihe",per,{unit:"g",wrong:"Verteile die bekannte Menge gleichmäßig auf die dazugehörigen Reihen."}),
    number("required","Saat für "+goal+" Reihen",need,{unit:"g",wrong:"Multipliziere die gewünschte Reihenzahl mit der Saatmenge für eine einzelne Reihe."}),
    choice("fits","Reicht der Vorrat für den Plan?",{yes:"Ja",no:"Nein"},enough?"yes":"no",
      {wrong:"Vergleiche den Vorrat mit dem Bedarf für alle geplanten Reihen."}),
    number("full","Höchstens so viele ganze Reihen",full,{wrong:"Teile den Vorrat durch die Menge für eine Reihe. Prüfe, ob noch eine weitere ganze Reihe hineinpasst."}),
    number("gap","Wie viel fehlt oder bleibt für den Plan? Nur den Betrag eintragen.",Math.abs(stock-need),
      {unit:"g",wrong:"Ziehe die kleinere Masse von der größeren ab. Vergleiche den Vorrat mit dem ganzen Plan."})
  ]};
}
shortTest({decoration:false,steps:[
  {title:"Zwölf gleich lange Reihen",
    question:"Für acht Reihen brauchst du 120 g Saat. Du hast 165 g. Reicht das für zwölf Reihen? Wie viele ganze Reihen schaffst du? Alle Reihen sind gleich lang und sollen gleich dicht bepflanzt sein.",
    ...sowing(8,120,12,165),
    hint:"Bestimme zuerst die Menge für eine Reihe.",
    solution:"120 g : 8 = 15 g pro Reihe. Für zwölf Reihen brauchst du 180 g. Es fehlen 15 g. Die 165 g reichen genau für elf ganze Reihen."}
]},{
  title:"Die zweite Sorte",
  question:"Für neun gleich lange Reihen einer anderen Sorte brauchst du 108 g Saat. Es sind 158 g da. Du planst 13 Reihen derselben Länge und Dichte. Reicht der Vorrat und wie viele ganze Reihen sind möglich?",
  ...sowing(9,108,13,158),
  hint:"Was verbrauchst du für die letzte vollständige Reihe? Prüfe, ob der Rest noch einmal dafür reicht.",
  solution:"108 g : 9 = 12 g pro Reihe. Für 13 Reihen brauchst du 156 g. Die Saat reicht. 2 g bleiben übrig. Für eine vierzehnte Reihe bräuchtest du insgesamt 168 g."
});
