// Keep the journey short. Each scene is already an independent Ascent work.
// The table experiment or prediction belongs before opening the work.
export const walks={
  "6A":{
    name:"Am Bohnentisch",field:"natural",
    kit:"Ein Stift und ein paar Bohnen oder kleine Steine. Du kannst auch direkt am Bild zählen.",
    steps:[
      {id:"m06a01",name:"Wie viele liegen da?",
        task:"Ein Windstoß hat die Bohnen durcheinandergebracht. Schätze erst. Wie könntest du sie so legen, dass jemand anderes deine Zahl sofort prüfen kann?",
        cue:"Behalte beim Ordnen die gesprenkelte Bohne im Blick.",
        check:"Sieben Fünfer und zwei einzelne ergeben 37. Aus zwei Fünfern wird ein Zehner. Drei volle Zehner und sieben einzelne sind also dieselbe Menge. Die helle Bohne ist noch da."},
      {id:"m06a02",name:"Die Lücke in der Mitte",
        task:"Immer zehn Bohnen kommen in eine Tüte. Zehn Tüten passen in einen Karton. Du hast neun volle Tüten und neun einzelne Bohnen. Eine Bohne kommt dazu.",
        cue:"Zeig vor dem Film, was gleich in der Mitte liegen wird.",
        check:"Aus der letzten Bohne und den neun einzelnen wird die zehnte Tüte. Alle zehn wandern in den Karton. Daneben bleibt keine lose Tüte. Der leere Platz bekommt eine Null."},
      {id:"m06a03",name:"Was bedeutet die linke Eins?",
        task:"Jetzt passen nur zwei Bohnen in jede Tüte und zwei Tüten in einen Karton. Zeichne einen Karton, keine lose Tüte und eine einzelne Bohne.",
        cue:"Auf dem Zettel steht 101. Zeige erst an deiner Zeichnung, was die linke 1 zählt.",
        check:"Der Karton enthält zwei Tüten zu je zwei Bohnen. Die linke 1 ist hier vier wert. Mit der einzelnen Bohne rechts sind es fünf."}
    ],
    last:"Auf zwei Zetteln steht 101. Auf einem steht es für fünf Bohnen, auf dem anderen für einhunderteins. Welche Frage musst du stellen, bevor du die Lieferung fertig machst?",
    explain:"Wie viele Bohnen kommen in jede Tüte und wie viele Tüten in jeden Karton? Bei der Zweierregel steht die linke 1 für 2 · 2, bei der Zehnerregel für 10 · 10. Die rechte 1 bleibt eine einzelne Bohne.",
    next:"Wechsle beim nächsten Mal vom Packen zum Honigstand. Die Gläser sollen heil nach Hause kommen."
  }
};
export function prepareTrials(topics,plan){
  for(const t of topics){
    const walk=walks[t.id];
    if(!walk||!t.paper?.recall)continue;
    const steps=walk.steps.map(step=>step.id);
    if(!steps.every(id=>t.works.some(w=>w.id===id)))continue;
    t.trial={steps,field:plan.fields[walk.field]};
  }
}
