import { page,answer,aside,lead,table } from "./layout.js";
import { evidence } from "./reasoning.js";
import { observe } from "./entry.js";
import { pairs } from "./figures.js";
import { weather,travel } from "./tasks.js";

// Each row ends at a particular task and closes with a diagnostic exchange.
// A correct result alone may hide an important misunderstanding.
const cues={
  "6A":[
    [5,"Wofür steht die Eins?","Schiebe bei 101 die erste Eins eine Stelle nach rechts. Was ändert sich an der Zahl, wenn die Basis zwei ist? In 011 stehen nun zwei und eins, also drei. Im Zehnersystem sind es elf."],
    [10,"Werden Seiten doppelt gezählt?","Lass einen Stab an der Grenze zweier Quadrate herausnehmen. Was ist jetzt an beiden Quadraten offen? Eine Berührstelle spart genau einen Stab. Beim Rechenterm hilft dieselbe Frage nach dem letzten hinzugefügten Teil."]],
  "6B":[[3,"Was ist hier ein Ganzes?","Lass das Kind direkt auf eine ganze Einheit zeigen. Bei den Rechtecken sind die Ganzen verschieden groß. Auf der Zahlengeraden muss dieselbe Einheit dagegen überall dieselbe Länge haben. Auch beim Vergrößern bleiben Reihenfolge und Werte erhalten."]],
  "6C":[[3,"Was zählt der Nenner?","Lass zwei Siebtel und drei Siebtel auf demselben Streifen markieren. Könnte man auch mit Vierzehnteln rechnen? Ja, dann entsprechen die Stücke vier und sechs Vierzehnteln. Zusammen sind das zehn Vierzehntel."]],
  "6D":[[4,"Wovon ist es ein Rest?","Wenn bei der Schleife nur „ein Achtel“ zu hören ist, frag nach der Einheit. Stehen 16 cm im Modell für den ganzen Meter, dann sind noch 14 cm Band da. Nach vier Schleifen von je 3 cm bleiben 2 cm. Das Reststück belegt zwei Drittel davon."]],
  "6E":[
    [4,"Woher kommt die nächste Stelle?","Ein Taschenrechner endet am Rand der Anzeige. Die Rechnung kann weitergehen. Lass beim Teilen von eins durch drei den Rest nach der vierten Stelle nennen. Er ist wieder eine Eins in der jeweils kleineren Einheit."],
    [8,"Welches Maß passt zum Ergebnis?","Bei der Multiplikation kann aus zwei Längen eine Fläche werden. Beim Teilen gleichartiger Größen kann sich die Einheit aufheben. Lass das Kind zu 1,25 m und 0,4 m ein Rechteck zeichnen und danach beide Längen nebeneinanderlegen."]],
  "6F":[[6,"Wo liegt die Null?","Lass einen Finger auf der Startposition und bewege den anderen um die genannte Änderung. „Zeig mir den Endpunkt. Zeig mir jetzt nur die Länge der Bewegung.“ In einer Rückwärtsrechnung können Zeitdifferenz und Änderungsrate beide negativ sein."]],
  "6G":[
    [4,"Worauf beziehen sich die Prozente?","Den Preis vor der Senkung in zwei gleichen Streifen einzeichnen. Den zweiten nach der Senkung kürzen. Jetzt zu jedem ein Viertel zeigen lassen. Beim Saft vergleichen wir einen Teil einmal mit dem Ganzen und einmal mit dem Rest."],
    [8,"Ist eine Vorhersage sicher?","Ein fünfter Tag mit 10 cm folgt aus der vorgegebenen Wachstumsregel. Bei einem echten Trieb bleibt das eine Vorhersage. Bei den Steinmustern kann auch eine andere Regel zu allen vier Anzahlen passen."]],
  "6H":[
    [4,"Wo beginnt der Winkel?","Bleibt das Geodreieck bei B und wird die Grundlinie gedreht, sind zwei Skalen lesbar. Erst schätzen und mit einem rechten Winkel vergleichen. So lässt sich entscheiden, ob 45° oder 135° zur Öffnung passt."],
    [7,"Sind mehrere Namen möglich?","Ein Quadrat gehört auch zu den Rechtecken, Rauten und Parallelogrammen. Frag nach einem Rechteck, das keine Raute ist. Ein Gegenbeispiel entscheidet die Umkehrung."],
    [9,"Warum blieb B stehen?","B liegt auf der x-Achse und bleibt bei der Spiegelung an ihr fest. Bei der Punktspiegelung am Ursprung liegt nur der Ursprung selbst auf seinem Bildpunkt. Lass die Verbindung von B zum zweiten Bild zeichnen. Wo ist ihre Mitte?"]],
  "6I":[
    [3,"Einheiten am Rand","Mit dem Finger am Rand entlangfahren, dann mit der flachen Hand die Fläche zeigen. Die Länge des Randes trägt eine einfache Längeneinheit, die bedeckte Fläche eine Quadrateinheit. Bei der ausgeschnittenen Ecke ändern sich beide Größen verschieden."],
    [6,"Wo liegt der rechte Winkel?","Lass die gegenüberliegende Seite als Gerade über beide Ecken hinaus verlängern. Ein außerhalb liegender Höhenfuß ist zulässig. Eine schräg gezeichnete Verbindung kann länger sein als die gesuchte Höhe."]],
  "6J":[
    [4,"Warum sind es zwei Flächen weniger?","Lege ein dünnes Papierquadrat zwischen zwei Würfel. Zeige nacheinander auf die beiden Seiten, die das Papier berühren. Von außen wären beide beim Bemalen unerreichbar."],
    [7,"Wie prüft man ein Netz?","Vor dem Schneiden zwei Kanten vorhersagen und kennzeichnen. Beim ersten Falten beobachten, ob sie sich in einer Ecke treffen oder auf der ganzen Länge. Die Vorlagen auf dem letzten Blatt sind für die Probe nach dem Zeichnen gedacht."],
    [9,"Was hat sich verdoppelt?","Lege die erste Reihe eines größeren Würfels und danach eine ganze Schicht. Welche Zahl beschreibt die Kante, die Fläche, den Raum? Beim Kegel entspricht der Bogen des Kreisausschnitts dem Umfang der Grundfläche."]],
  "6K":[
    [4,"Wer oder was ist ein Strich?","Auf der Wiese zählen wir einzelne Pflanzen nach einer vereinbarten Regel. In der Häufigkeitstabelle steht je ein Strich für ein untersuchtes Feld. Die Summe der Häufigkeiten muss zur Zahl der Felder passen."],
    [7,"Was fehlt unter den Balken?","Zeichne die zehn weggelassenen Minuten wieder darunter. Prüfe den Unterschied, wenn beide Balken bei null beginnen. Die tatsächliche Dauer bleibt gleich."]],
  "6L":[[4,"Wann ist das Wasser fort?","Lass auf dem Blatt nach jedem Schritt einen eigenen Pegel markieren. Übergelaufenes Wasser lässt sich abends nicht mehr entnehmen. Beim Beet reichen die verbleibenden 250 ml noch für ein Drittel des sechsten Tagesbedarfs."]]
};
export function extra(id){
  if(id==="6H-4")return "Im Plan gilt AB ∥ CD und AD ∥ BC. Bei B stehen BA und BC senkrecht. Die kleinere Öffnung zwischen BC und BE beträgt 45°, die zwischen BA und BE 135°. Die größeren betragen 315° und 225°.";
  if(id==="6I-6")return "In der Vorlage beträgt die Höhe von C auf AB im Originaldruck 29 mm. Die beiden anderen Höhenfußpunkte liegen jenseits von C.";
  if(id==="6J-8")return pairs.join(". ")+".";
  if(id==="6K-6"){
    const values=[...weather].sort((a,b)=>a-b);
    return "An der Talstation stehen sortiert "+values.join(", ")+" °C. Median "+values[3]+" °C, Spannweite "+(values.at(-1)-values[0])+" °C.";
  }
  if(id==="6K-7")return "Die vier Zeiten ergeben "+travel[0].join(" + ")+" = 48 und "+travel[1].join(" + ")+" = 56 Minuten. Beide Summen sind durch vier zu teilen.";
  return "";
}

function opening(start,rows,firstCard,lastCard){
  return page("weg","Zum Werkheft · Begleitung","Eine gute Frage zuerst",
    lead("„Zeig mir, wo du die Rechnung in deinem Bild siehst.“")+
    aside("Startfrage im Werkheft",start.solution)+
    table("Auf welcher Seite beginnt das Thema im jeweiligen Heft?",["Thema","Werkheft","Lösungen","Aufgaben"],rows)+
    aside("An einem anderen Tag","Zieh eine Karte. Lass zuerst ohne Vorlage arbeiten. Hilfe und Lösungen auf S. "+firstCard+"–"+lastCard+".")+
    aside("Woher die Aufgaben kommen","BW verweist auf den Bildungsplan Baden-Württemberg für Klasse 5 und 6. Die Aufgaben und Beispielwege stammen von Ascent. Andere richtige Wege sind willkommen."));
}
function ending(end){
  return page("beweis","6L · Literbeweis und Ausblick","Was die Tonne verschweigt",
    aside("Erster Hinweis",end.hint)+answer("1–2",end.solution,"Ein Liter aus einem Millimeter",
      "Beim Stapeln darf kein Stück doppelt gezählt werden oder fehlen. Das Bild benutzt gedachte Platten. Es geht um die Menge, die bei gleicher Grundfläche und Höhe ohne Lücken oder Überschneidungen Platz hat.")+
    aside("Für das kleine Dach","Zur Vorhersage braucht man bei senkrechtem Regen die waagerechte Auffangfläche und die Regenhöhe. Für den Stand in der Tonne braucht man außerdem den Anfangsstand, das Fassungsvermögen und Angaben zu Verlusten und Entnahmen.")+
    answer(1,"Auf die 2 m² fallen 2 · 3 l = 6 l. Der Pegel steigt von 7 l auf 10 l. In der Tonne sind 3 l hinzugekommen.","Was verrät eine volle Tonne?")+
    table("Zwei mögliche Geschichten in Litern",["Fall","Vom Dach","Durch die Rinne","Übergelaufen","Am Ende"],[["A",6,3,0,10],["B",6,6,3,10]])+
    answer(2,"Nur die Hälfte kann stimmen. Auch die gesamte Menge könnte durch die Rinne geflossen sein. Alle Werte zwischen 3 l und 6 l sind möglich. Die volle Tonne verrät nur eine Untergrenze für den Zufluss.")+
    answer(3,"Fange das überlaufende Wasser zusätzlich auf. Addiere diese Menge zur Zunahme in der Tonne. Alternativ ein ausreichend großes, anfangs leeres Messgefäß direkt unter den Auslass stellen."));
}
export function solutions(start,topics,index,end){
  // Reserve the index until both books and the card answers have folios.
  const pages=[observe(),null],rows=[];
  for(const t of topics){
    rows.push([t.id+" · "+t.title,index.get(t.id+"-1"),pages.length+1,t.tasks.length]);
    let n=0;
    for(const [to,headline,prompt] of cues[t.id]){
      const first=n+1;
      let body="";
      while(n<to){
        const q=t.tasks[n++],id=t.id+"-"+n;
        if(!q?.check||!index.has(id))throw Error("Fehlender Lösungsweg "+id);
        const source=q.source?"Ascent":"BW "+q.ref;
        body+=answer(n,q.check,"Werkheft S. "+index.get(id)+" · "+source,extra(id),"w-"+id);
      }
      pages.push(page("wege-"+t.id+"-"+first,t.id+" · Aufgaben "+first+"–"+to,t.title,body+evidence(t.id+"-"+first)+aside(headline,prompt),"key"));
    }
    if(n!==t.tasks.length)throw Error("Lösungsweg fehlt in "+t.id);
  }
  pages.push(ending(end));
  const firstCard=pages.length+1;
  for(let i=0;i<topics.length;i+=4){
    const cards=topics.slice(i,i+4).map(t=>answer(t.id,t.recall.solution,t.title,"","k-"+t.id));
    const hints=topics.slice(i,i+4).map(t=>[t.id,t.recall.hint]);
    pages.push(page("hinweise-"+i,"Karten · Nach dem Versuch","Eine kleine Hilfe",
      table("Nur den Hinweis zur gewählten Karte vorlesen.",["Karte","Erster Hinweis"],hints)+cards.join("")));
  }
  pages[1]=opening(start,rows,firstCard,pages.length);
  return {title:"Lösungswege",label:"Lösungswege 6",pages};
}
