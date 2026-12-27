// The catalogue serves these checks only once the work sequence exists.
// Each exercise is identified by its curriculum reference, even if several topics share it.
const checks={
  "2.1/1-2":"Für drei aufeinanderfolgende ganze Zahlen ist die Summe stets durch drei teilbar. Auch bei −3, −2, −1 oder −1, 0, 1 halten die Versuche stand. Den Beweis liefert (n−1)+n+(n+1)=3n mit n aus ℤ. Das testet alle Mitten auf einmal.",
  "2.3/4-5":"Bei senkrechtem Regen und ohne Verlust gilt V = A · h. Mit h in m und A in m² ergibt sich V in m³. Ein Millimeter auf einem Quadratmeter ergibt 0,001 m³, also einen Liter. Beispiel mit 7 mm auf 4 m² ergibt 28 l.",
  "2.5/1-2":"Teile beide Seiten in a und b. Neben zwei Quadraten mit a² und b² entstehen zwei Rechtecke mit je ab. Also (a+b)² = a²+2ab+b². Für x²+6x+9 passen a=x und b=3. Geometrisch sind die Längen nichtnegativ. Das Ausmultiplizieren beweist die Gleichung auch für negative Zahlen.",
  "3.2.1/5-7":"Bei gleichbleibendem Zuwachs um zwei und dem Startjahr n=1 entstehen 2n−1 und 2n. Weiter geht es mit 7 und 8, im achten Jahr mit 15 und 16. Aus nur drei Werten folgt die Regel nicht eindeutig. Nenne deine Annahme.",
  "3.2.1/8-9":"Verteilen ergibt 3x+6+2x+6. Tauschen und Umklammern der Summanden führt zu (3x+2x)+(6+6). Ausklammern von x liefert (3+2)x+12 = 5x+12. Allgemein gilt a+b=b+a, (a+b)+c=a+(b+c), entsprechend für Produkte, sowie a(b+c)=ab+ac."
};
export function paper(plan,topic){
  const tasks=plan.standards.prompts.filter(q=>q.topics.includes(topic.id)).map(q=>{
    const ref=q.section+"/"+q.numbers;
    return {ref,task:q.task,links:q.topics.filter(id=>id!==topic.id),check:checks[ref]};
  });
  return {tasks,recall:topic.recall};
}
