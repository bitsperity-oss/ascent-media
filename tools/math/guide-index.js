import {fold} from "./woerter/term.js";
import {lookup} from "./woerter/index.js";

// Four connected readings of the same eight years. The destination is a
// full theme with prerequisites, so each stop has a route back to its roots.
export const strands=[
  {name:"Wasser und Veränderung",steps:[
    ["6L","Wie passt ein Millimeter Regen in eine Literflasche?"],
    ["7L","Wie viel Regen fängt ein Dach auf?"],
    ["8L","Kann die Wasserhöhe verraten, wie viel gerade zufließt?"],
    ["9L","Warum steigt der Pegel in verschiedenen Gefäßen unterschiedlich schnell?"],
    ["10L","Zwei Modelle passen zu den Messungen. Wie kann man sie unterscheiden?"],
    ["11L","Wie schnell ändert sich der Vorrat genau jetzt?"],
    ["12L","Wie wird aus einer Kurve für den Zufluss ein Vorrat in Litern?"],
    ["13L","Wie groß muss das Gefäß sein, damit es auch im ungünstigsten erlaubten Fall reicht?"]
  ]},
  {name:"Zahl und Beweis",steps:[
    ["6B","Wie können zwei Hälften verschieden groß sein?"],
    ["7F","Warum ist die Summe dreier aufeinanderfolgender ganzer Zahlen immer durch drei teilbar?"],
    ["8F","Warum kann kein Bruch genau √2 sein?"],
    ["9H","Wie kann beim Quadrieren eine falsche Lösung entstehen?"],
    ["10J","Wie beweist man mit einem ersten Schritt und einer Regel unendlich viele Fälle?"],
    ["11A","Wie kann eine Summe mit immer mehr positiven Summanden unter einer festen Grenze bleiben?"],
    ["12A","Für welche Basis b ist die Ableitung von bˣ wieder bˣ?"],
    ["13H","Was wird aus i² = −1, wenn eine Multiplikation eine Drehung beschreibt?"]
  ]},
  {name:"Form und Raum",steps:[
    ["6H","Wo kann eine Bank genau drei Meter vom Baum entfernt stehen?"],
    ["7I","Welche Punkte liegen von drei nicht auf einer Geraden liegenden Orten gleich weit entfernt?"],
    ["8G","Warum bleibt der Winkel am Halbkreis beim Wandern ein rechter?"],
    ["9A","Wie verraten drei Seitenlängen, ob ein Dreieck rechtwinklig ist?"],
    ["10C","Wie wird eine Drehung am Kreis zu einer Welle?"],
    ["11G","Warum können sich zwei Flugbahnen auf dem Papier kreuzen und im Raum verfehlen?"],
    ["12H","Wann legen drei Punkte eine einzige Ebene fest?"],
    ["13E","Warum treffen sich die drei Seitenhalbierenden in einem Punkt?"]
  ]},
  {name:"Daten und Zufall",steps:[
    ["6K","Warum können im größeren Beet mehr und zugleich anteilig weniger Samen keimen?"],
    ["7K","Wann genügt es, günstige und mögliche Ergebnisse zu zählen?"],
    ["8I","Was ändert die erste Ziehung an der zweiten?"],
    ["9J","Wie lässt sich eine Auswahl zählen, ohne jede Reihenfolge mitzuzählen?"],
    ["10G","Wie verändert eine neue Information die Wahrscheinlichkeit?"],
    ["11H","Unter welchen Annahmen kann man die Zahl keimender Samen mit einer Binomialverteilung beschreiben?"],
    ["12J","Wie weit können die Ergebnisse gleich großer Zufallsstichproben auseinanderliegen?"],
    ["13F","Was genau bedeutet das Vertrauen in ein Schätzverfahren?"]
  ]}
];

export const firstGrade=6;
export const views=[
  ["Das Quadrat im Regen","Im goldenen Rahmen liegt ein Quadratmeter. Zehn Reihen mit je zehn Feldern überziehen das Glas.",
    "Wie viel Wasser liegt auf jedem kleinen Feld?",
    "Von oben siehst du zehn Felder auf einem Meter. Ein Feld ist 10 cm lang und 10 cm breit. Ein Millimeter Regen ist 0,1 cm hoch. Über jedem Feld sind das 10 cm³ Wasser. Alle hundert Felder zusammen ergeben 1 000 cm³. Das ist ein ganzer Liter."],
  ["Das Gewächshaus","Ein gläsernes Dach mit zwei kupfernen Rinnen und zwei Regentonnen.",
    "Was bringt ein Millimeter Regen?",
    "Bei senkrechtem Regen zählt der waagerechte Grundriss. Das Dach überdeckt 2 m × 1,5 m = 3 m². Ein Millimeter Regen ergibt darauf 3 m² × 0,001 m = 0,003 m³, also 3 Liter vor Verlusten."],
  ["Der Garten","Die Umzäunung, die Beete und der schmale Weg zum Gewächshaus werden sichtbar.",
    "Wie oft passt der vorige Ausschnitt hinein?",
    "Zweimal nebeneinander und zweimal übereinander. Aus 11,25 m² werden 4 × 11,25 m² = 45 m². Die vier hellen Ecken begrenzen den vorigen Ausschnitt."],
  ["Am Seerosenteich","Zwischen den Obstbäumen liegen die Beete, der Teich und eine Wegkreuzung.",
    "Wie oft passt der Ausschnitt aus Klasse 7 hinein?",
    "Zwei Schritte verdoppeln die Breite zweimal, von 4,5 m auf 18 m. Auch die Höhe vervierfacht sich. Insgesamt sieht man die 16-fache Fläche. Das Glasdach selbst ist noch immer 3 m² groß."],
  ["Der Hof","Neben dem Obstgarten stehen der Hof und ein Schuppen. Unten links beginnt der Bachlauf.",
    "Wächst die sichtbare Fläche linear?",
    "Von 11,25 über 45 und 180 auf 720 m². Die Differenzen ändern sich, der Faktor 4 bleibt gleich. Nach n Schritten ab Klasse 7 sieht man 11,25 · 4ⁿ Quadratmeter."],
  ["Die Brücke","Der Hof liegt am Weg zur Holzbrücke. Links windet sich der Bach durch die Wiesen.",
    "Welchen Teil des Bildes füllt das Dach noch?",
    "Die Grundfläche bleibt 3 m². Hier sieht man 72 m × 40 m = 2 880 m². Der Anteil ist 3/2 880 = 1/960. Bei jedem weiteren Schritt wird er geviertelt."],
  ["Wiesen am Wasser","Hinter der Brücke weitet sich der Bach. Am Ufer weiden Schafe, daneben beginnen Felder.",
    "Wie hängt die sichtbare Fläche von der Bildbreite ab?",
    "Der Ausschnitt hat stets das Seitenverhältnis 9 zu 5. Für die Breite b ist die Höhe 5b/9. Die Fläche A(b) = 5b²/9 wächst quadratisch mit der Breite und exponentiell mit der Zahl der Zoomschritte."],
  ["Das ganze Tal","Der Wald, ein Seitenbach, die Felder und die Häuser des Dorfes umgeben den kleinen Hof in der Mitte.",
    "Wie groß ist der Sprung von Klasse 6 bis 13?",
    "Acht Ansichten liegen sieben Schritte auseinander. Die Breite wächst um den Faktor 2⁷ = 128. Die Fläche wächst um 4⁷ = 16 384 auf 46 080 m² oder 4,608 ha. Ein einzelner Ausschnitt von damals wäre hier kaum zu erkennen."]
];

export const disciplines={
  Arithmetic:"Arithmetik",Measurement:"Messen", "Number Theory":"Zahlentheorie","Number Systems":"Zahlbereiche",
  Logic:"Logik","Mathematical Reasoning":"Argumentieren und Beweisen",Algebra:"Algebra",Functions:"Funktionen",
  Analysis:"Analysis","Mathematical Modeling":"Modellieren","Numerical Analysis":"Numerik",
  Geometry:"Geometrie","Linear Algebra":"Lineare Algebra",Statistics:"Statistik",Probability:"Wahrscheinlichkeit",
  Combinatorics:"Kombinatorik"
};

// Search pupil-facing text only. In particular there are no solution keys,
// production notes or off-device requests in the index.
export function records(topics,descriptions){
  return topics.flatMap(topic=>topic.works.map(work=>{
    const {summary,description,place,msc}=descriptions[work.id];
    const subject=disciplines[place[2]]??place[2];
    const title=fold(work.title),about=fold(summary+" "+description);
    const field=fold([topic.id,topic.title,work.mode,work.format,subject,...place,msc,"msc2020"].join(" "));
    const index=[work.id,title,about,field,fold(topic.scope)].join(" ");
    return {topic,work,summary,subject,place,msc,title,about,field,index};
  }));
}

export function fits({topic,work,subject:field},{grade,mode,format,subject}){
  return (!grade||topic.grade===grade)&&(!mode||work.mode===mode)&&(!format||work.format===format)&&
    (!subject||field===subject);
}

export function search(rows,filters={}){
  const {query=""}=filters,match=lookup(query);
  const words=fold(query).split(/\s+/).filter(Boolean);
  const hits=[];
  for(const item of rows){
    const {topic,work}=item;
    if(!fits(item,filters))continue;
    const rank=match?.ids.indexOf(work.id)??-1;
    if(rank>=0){
      hits.push({item,score:100+match.ids.length-rank});
      continue;
    }
    let score=0,ok=true;
    for(const word of words){
      const code=/^(?:(?:[6-9]|1[0-3])[a-l]|v[1-9])$/.test(word);
      if(code?topic.id.toLowerCase()!==word:!item.index.includes(word)){ok=false;break;}
      score+=work.id===word?30:item.title.includes(word)?9:item.about.includes(word)?5:item.field.includes(word)?2:1;
    }
    if(ok)hits.push({item,score});
  }
  return hits.sort((a,b)=>b.score-a.score).map(hit=>hit.item);
}
