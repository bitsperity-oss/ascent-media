// Teacher notes in the plan contain routing instructions. Only the question itself
// and the two independent ways back belong on the learner's shelf.
const keys={
  7:{paths:["V3","V8"],solution:"Eine Einheit enthält vier Viertel. Der fünfte Schritt endet bei 1,25. Beide Summen sind 12. Verschiebst du einen der acht Steine zur Vierergruppe, bekommst du sieben und fünf."},
  8:{paths:["7D","7G"],solution:"3 l sind ein Volumen. 3 l/min beschreiben eine Änderung pro Minute, also bei konstantem Zufluss etwa 6 l in zwei Minuten. Für 2x+5=17 ziehst du 5 ab und halbierst. Die Probe 2 · 6 + 5 = 17 bestätigt x=6."},
  9:{paths:["8B","8K"],solution:"Das Quadrat mit Seite a+b zerfällt in zwei Quadrate und zwei Rechtecke mit Fläche ab. Daher (a+b)² = a²+2ab+b². Verdoppelst du alle Seiten, wächst die Fläche auf das Vierfache."},
  10:{paths:["9I","9E"],solution:"Man könnte die Folge mit Zuwächsen 2, 3, 4 fortsetzen und 13 erhalten. Ohne weitere Regel ist die Fortsetzung offen. Als Lösungen von x²=9 kommen 3 und −3 infrage. Beide Quadrate ergeben 9."},
  11:{paths:["10K","10F"],solution:"2,1² − 2² = 0,41. Teile durch 0,1. Die mittlere Änderungsrate ist 4,1. Die Folge 1, 1, 1/2, 1, 1/3, 1, … kommt beliebig nahe an null, kehrt aber immer wieder zur Eins zurück."},
  12:{paths:["11D","11K"],solution:"Minuten kürzen sich. Übrig bleiben Liter. Steigt ein Bestand mit abnehmender positiver Steigung, liegt die Rate oberhalb der Zeitachse und nimmt ab. Bei 1, 2 und 3 Minuten wären zum Beispiel 3, 2 und 1 l/min passend."},
  13:{paths:["12L","12J"],solution:"Bei gleicher Rate unterscheiden sich mögliche Bestände um einen konstanten Anfangsunterschied. Mit 2 l/min und Start 1 l oder 5 l sind es nach drei Minuten 7 l oder 11 l. 80 von 100 ist ein beobachteter Anteil von 80 %. Über andere Samen braucht man Annahmen zur Stichprobe und muss Unsicherheit berücksichtigen."}
};
export function yearInfo(year,topic){
  if(!year)return;
  const first=topic===year.topics[0],last=topic===year.topics.at(-1);
  return {count:year.topics.flatMap(t=>t.works).length,
    start:first?{...keys[year.grade],title:year.question,intro:year.intro,
      entry:year.entry.split(/ Bei (?:Bedarf|Unsicherheit)| Siehe /)[0]}:undefined,
    end:last?{proof:year.proof,zoom:year.zoom}:undefined};
}
