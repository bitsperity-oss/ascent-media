// The catalogue serves these checks only once the work sequence exists.
// Each exercise is identified by its curriculum reference, even if several topics share it.
const checks={
  "2.7/1-2":"Miss zwischen denselben beiden Punkten eine Luftlinie. Etwa 4 cm bei 1 zu 25 000 entsprechen 100 000 cm = 1 km. Zeigt ein digitaler Balken 250 m, müssen vier Balkenlängen dieselbe Strecke ergeben. Beim Zoomen die Skala erneut ablesen.",
  "3.1.1/19-20":"Bei üblicher Rundung positiver Zahlen erhältst du 2 m und 1 m. Möglich sind Längen von 1,5 m bis unter 2,5 m und von 0,5 m bis unter 1,5 m. Die Summe liegt dann zwischen 2 m und knapp 4 m. Die tatsächlichen 3,92 m werden durch 3 m um 92 cm unterschätzt. Erst am Ende gerundet ergibt sich 4 m.",
  "3.1.2/1-3":"Protokolliere etwa Innenhöhe und Durchmesser in cm, die Kreisfläche des Bodens in cm², den Inhalt über einen Messbecher in ml, die Leermasse mit einer Waage in g und die Fülldauer mit einer Stoppuhr in s. Nenne Start, Endmarke und Ablesegenauigkeit. Wiederhole die Zeitmessung bei gleichem Zufluss.",
  "3.1.2/4":"Milli bedeutet ein Tausendstel, Zenti ein Hundertstel, Dezi ein Zehntel, Kilo tausend und Mega eine Million. In Metern ergeben sich 0,001, 0,01, 0,1, 1 000 und 1 000 000. Vor der Einheit m steht also m für Milli und M für Mega.",
  "3.1.2/5":"1 200 g, 15 min, 85 Cent, 340 cm, 2 000 cm² und 30 000 cm³. Die Stunde hat 60 Minuten. Von Metern zu Zentimetern rechnest du für jede unabhängige Richtung mit dem Faktor 100. Eine Fläche ergibt den Faktor 10 000, ein Volumen 1 000 000.",
  "3.1.2/6":"Miss die Handspanne. Bei beispielsweise 20 cm und zehn Spannen wären es 200 cm = 2 m. Für 20 m müsste die Tür hundert dieser Spannen hoch sein. Miss am Rahmen nach und gib die Abweichung zur eigenen Schätzung an.",
  "3.1.2/8":"4 l = 4 000 ml. Fünf Tage mit je 750 ml verbrauchen 3 750 ml. Es bleiben 4 000 ml − 3 750 ml = 250 ml = ¼ l.",
  "3.1.4/7-8":"Bei einem Maßstab von 1 zu 200 entspricht ein Zentimeter zwei Metern. Der Teich braucht 12 cm mal 8 cm. Das passt auf A5. Ein 2 cm langer Steg im Plan ist dann 4 m lang. Andere passende Maßstäbe ergeben andere Steglängen.",
  "3.1.1/14":"1,25 · 0,4 = (125 · 4)/1000 = 0,5. Beim Produkt müssen beide Vergrößerungen rückgängig werden. Beim Quotienten bleibt das Verhältnis erhalten, wenn du beide Zahlen mit 100 multiplizierst. 125 ÷ 40 = 25/8 = 3,125.",
  "3.1.1/18":"Setze (−3/4) und 1/2 ein. Die Summe ist −1/4, die Differenz −5/4, das Produkt −3/8, der Quotient −3/2. Mit −0,75 und 0,5 erhältst du entsprechend −0,25, −1,25, −0,375 und −1,5. Bei der Division passt der halbe Liter dem Betrag nach eineinhalbmal hinein.",
  "2.1/7-8":"Markiere 0, ¼, ½, ¾ und 1 l. Vier gleich lange Schritte an einer gleichmäßigen Skala führen zu einem Liter. Bei V Litern ist die Zahl der Viertelliter V ÷ ¼ = 4V. Nur ganze Portionen zählen? Dann bleibt bei nicht ganzzahligem 4V ein Rest.",
  "3.1.1/5-6":"Vier Gläser mit je ½ l ergeben 2 l. Teile einen Zweiliterstreifen in vier gleiche Abschnitte und färbe drei davon. ¾ · 2 l = 1½ l. Ein halber Liter bleibt. Das Verhältnis Portion zu Rest ist 3 zu 1.",
  "3.1.1/7-8":"Von links nach rechts liegen −1,2 < −¾ < 0,5. Spiegelung an null ändert nur das Vorzeichen. Spiegelbilder in der ursprünglichen Reihenfolge sind ¾, −0,5 und 1,2. Bei den Abständen zur Null gilt 0,5 < ¾ < 1,2.",
  "3.1.1/9":"Der Mittelwert 0,205 = 41/200 liegt genau dazwischen. Für beliebige Brüche a < b ist (a+b)/2 wieder ein Bruch. Sein Abstand zu beiden Enden ist (b−a)/2 > 0. Wiederhole die Halbierung auf einer Hälfte.",
  "3.1.1/10-11":"Erweitere 3/8 auf 375/1000. Das sind 0,375 oder 37,5 %. Bei 2/3 ergibt jede weitere Division wieder den Rest 2. Also 0,666… = 66⅔ %. Die einzelne Ziffer 6 wiederholt sich. 0,45 = 9/20 = 45 %. 12 % = 0,12 = 3/25.",
  "3.1.1/16-17":"Jede Kanne enthält 18/24 l. Alle drei ergeben 54/24 l. Sechs gleiche Anteile ergeben je 9/24 l, gekürzt 3/8 l. Zur Probe ergeben sechs solcher Portionen wieder 9/4 l.",
  "2.5/7-8":"84 = 60 + 24 und 60 = 2 · 24 + 12. Nun teilt 12 die 24, also ist der ggT 12. Ein gemeinsamer Teiler teilt den Rest, und ein Teiler von Divisor und Rest teilt rückwärts auch den Dividend. So bleibt die Menge gemeinsamer Teiler gleich. Bei großen Zahlen spart das Listen. 391 = 299 + 92, 299 = 3 · 92 + 23, 92 = 4 · 23, also ggT 23.",
  "3.1.1/3":"Bei 29 scheiden 2, 5 und 10 wegen der Endziffer aus, 3 und 9 wegen der Quersumme 11, damit auch 6. Da 6² > 29, genügen die Primteilerkandidaten 2, 3 und 5. Also ist 29 eine ungerade Primzahl. Bei 270 zeigen die Endziffer 0 und die Quersumme 9 alle sechs Teilbarkeiten. Es gilt 270 = 2 · 3³ · 5.",
  "2.5/3-4":"Voll sind es 80 · 50 · 40 cm³ = 160 000 cm³ = 160 l. 75 % sind drei Viertel davon. Es bleiben 120 l im Becken und 40 l Platz. Auch mit der Füllhöhe von 30 cm erhältst du 120 l.",
  "3.1.1/1-2":"Die linke Eins steht für 2² = 4 oder für 10² = 100. Insgesamt sind es fünf bzw. einhunderteins. Lies die große Zahl von rechts in Dreiergruppen. Eine Billion, zwei Milliarden und vierzig. Partnerdiktat zum Abdecken der Zahl auf dem Blatt, etwa „fünf Milliarden, sieben Millionen und zwei“ ergibt 5 007 000 002.",
  "3.1.1/12-13":"Grob rechnet man mit 1 200 und 24 oder mit 12 und 2,4. In der genannten Reihenfolge erhältst du genau 1 272, 1 224, 29 952 und 52. Im zweiten Fall sind es 14,88, 10,08, 29,952 und 5,2. Bei der Division helfen die Proben 52 · 24 = 1 248 und 5,2 · 2,4 = 12,48.",
  "3.1.1/15":"3⁴ bedeutet vier gleiche Faktoren 3 und ergibt 81. Die Quadrate in Reihenfolge lauten 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400. Weil 14² < 215 < 15² gilt, ist 215 keine Quadratzahl.",
  "3.1.1/21-22":"Schreibe 42 · 10⁵ geteilt durch 3 · 10¹, mit Klammern um den gesamten Divisor. Das ergibt (42 ÷ 3) · 10⁴ = 140 000. Rückwärts ergeben 140 000 · 30 wieder 4 200 000.",
  "3.1.1/24":"Die Potenz mit Basis 5 und Exponent 2 ergibt 25. Die Summanden 25 und 3 ergeben die Summe 28. Minuend 8 minus Subtrahend 2 ergibt die Differenz 6. Beide Klammerwerte sind Faktoren des Produkts 168. Dividend 168 geteilt durch Divisor 4 ergibt den Quotienten 42.",
  "3.1.1/25-27":"Die Summe besteht aus einem Produkt und einem Quotienten. Der erste Faktor des Produkts ist die Differenz aus einer Potenz und eins. Rechne 99 · 7 als 700 − 7. Der Quotient 28 ÷ 4 bringt genau die 7 zurück. Ergebnis 700.",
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
