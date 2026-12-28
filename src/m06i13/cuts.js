import {Fraction} from "../../shared/math/core/numbers.js";
import {rightPanel,triangularTiling} from "../../shared/math/models/cloth-pair.js";
import {choice} from "../../shared/math/tasks/answer.js";
import {finalValue} from "../../shared/math/tasks/final-value.js";

// The panels use dm internally. A pennant uses cm. The free tip on the
// altitude sketch belongs to a different cut with the same base and area.
const places=[
  {name:"Am Bootshaus",roll:150,edges:[40,30,50],join:1,hidden:2,tip:15,pattern:[20,15,25,2],
    list:[["single","Das erste Stück"],["double","Zwei Farben"],["print","Die kleine Wimpelkette"],
      ["drop","Die Öse über dem Steg"],["reverse","Die verschwundene Skizze"]]},
  {name:"Im Innenhof",edges:[60,25,65],join:0,hidden:1,tip:-15,pattern:[12,5,13,3],
    intent:"Eine lange Mauer wirft nur einen schmalen Schatten. Ein Segel soll auch den Tisch schützen. Wie weit darf seine Spitze zur Seite rücken, ohne dass mehr Stoff nötig ist?",
    list:[["drop","Am Rand des Tisches"],["print","Der Festwimpel"],["single","Die Stoffliste"],
      ["reverse","Die knappste Rolle"],["double","Das gestreifte Dach"]]},
  {name:"Am Baumhaus",edges:[30,16,34],join:2,hidden:0,tip:38,pattern:[15,8,17,4],
    intent:"Über dem Baumhaus soll ein Segel aus zwei Farben hängen. Die Bandrolle ist fast leer. Welche Kanten sollten innen verschwinden, damit die Rolle möglichst weit reicht?",
    list:[["print","Hoch im Geäst"],["double","Über den Brettern"],["drop","Die Astgabel"],
      ["single","Das Reservestück"],["reverse","Der letzte Rest"]]}
];
const lengths=q=>[m(q.w),m(q.h)].join(", ")+" und "+m(q.s);
const m=dm=>String(dm/10).replace(".",",")+" m";
const sqm=dm2=>String(Fraction.from(dm2).div(100).number()).replace(".",",")+" m²";
const measure=(unit,id,label,value,wrong,cases=[])=>finalValue(id,label,value,{
  unit,wrong,diagnose:v=>cases.find(([n])=>v.equals(n))?.[1]
});
const size=(id,label,dm,message,pairs=[])=>measure("m",id,label,new Fraction(dm,10),message,
  pairs.map(([x,why])=>[new Fraction(x,10),why]));
const once="So zählst du die Naht einmal mit. Liegt sie außen?";
const twice="Das sind die beiden Umfänge vor dem Nähen. Welche Kanten liegen jetzt innen?";
const priority="Verbinde lange Kanten. Was bleibt dann noch außen?";
const enough="Die Rolle reicht bereits für den kleinsten Rand. Was kann man dann noch sparen?";

function cut(idea,q,order){
  const {w,h,s,area,rim,shortest}=q;
  switch(idea){
    case "single":return {
      question:"Ein rechtwinkliges Dreieck hat die Kanten "+lengths(q)+". Die längste liegt gegenüber dem rechten Winkel. Wie viel Stoff braucht das Stück? Wie lang ist der Rand? Rechne ohne Zugaben.",
      hint:"Verdopple das Dreieck in Gedanken zu einem Rechteck. Was misst du mit Quadraten, was mit einem Maßband?",
      solution:"Die Kanten mit "+m(w)+" und "+m(h)+" stehen senkrecht aufeinander. Zwei solche Dreiecke ergeben ein Rechteck von "+sqm(area.mul(2))+". Die Hälfte davon sind "+sqm(area)+". Zum Einfassen zählst du alle drei Kanten.",
      bridge:m(w)+" · "+m(h)+" : 2 = "+sqm(area)+". Am Rand gilt "+q.lengths.map(m).join(" + ")+" = "+m(rim)+".",
      fields:[
        measure("m²","value","Stoff für ein Stück",area.div(100),"Nimm Grundseite und zugehörige Höhe. Was passiert mit der zweiten Hälfte?",[
          [area.div(50),"Das wäre die ganze Rechteckfläche. Wie viel davon bedeckt der Stoff?"],
          [new Fraction(w*s,200),"Die schräge Kante steht nicht senkrecht auf der Grundseite."],
          [new Fraction(rim,10),"Das ist die Zahl am Maßband. Wie viele Quadratmeter bedeckt das Tuch?"]]),
        size("extra","Band am Rand",rim,"Verfolge alle drei Kanten bis zum Anfang.",[[w+h,"Die schräge Kante gehört auch zum Rand."]])
      ]};
    case "double":{
      const layout=q.joined(order.join);
      const {seam,outside,taped}=layout;
      return {layout,
        question:"Zwei gleiche Dreiecke mit je "+lengths(q)+" treffen entlang der ganzen Kante von "+m(seam)+" aufeinander. Wie viel Band reicht genau für außen? Wie viel brauchst du insgesamt, wenn auch die Naht einmal Band bekommt?",
        hint:"Fahre mit dem Finger einmal ganz außen herum. Wie oft kommst du dabei über die innere Naht?",
        solution:"Vor dem Nähen sind es zweimal "+m(rim)+". An der Naht treffen zwei Kanten von je "+m(seam)+" aufeinander. Beide verschwinden vom Außenrand. Für die Naht selbst genügt ein einziger Streifen.",
        bridge:"Außen bleiben "+m(2*rim)+" − 2 · "+m(seam)+" = "+m(outside)+". Mit der Naht sind es "+m(outside)+" + "+m(seam)+" = "+m(taped)+".",
        fields:[
          size("value","Nur außen",outside,"Zähle die freiliegenden Kanten beider Dreiecke.",[[taped,once],[rim*2,twice],[rim,"Das ist der Rand eines einzigen Dreiecks."]]),
          size("extra","Außen und auf der Naht",taped,"Die Naht erhält ein einziges Band.",[[outside,"Außen reicht das Band. Wo sitzt der Streifen für die Naht?"],[rim*2,"Die beiden inneren Kanten tragen gemeinsam ein Band."]])
        ]};
    }
    case "drop":{
      const x=order.tip,where=x<0?"left":x>w?"right":"in";
      const place={left:"links neben der Strecke",in:"auf der Strecke",right:"rechts neben der Strecke"};
      return {tip:x,where,
        question:"Ein anderer dreieckiger Zuschnitt hat "+sqm(area)+" Fläche. Die waagerechte Grundseite misst "+m(w)+". Die Spitze liegt in der Zeichnung oben. Wie groß ist die zugehörige Höhe in Zentimetern? Wo trifft das Lot die Gerade durch die Grundseite?",
        hint:"Denk dir die doppelte Fläche als Parallelogramm mit derselben Grundseite. Fällt das Lot neben den Stoff, verlängere die Grundseite mit dem Lineal.",
        solution:"Zwei solche Dreiecke ergeben "+sqm(area.mul(2))+". Teile diesen Flächeninhalt durch die Grundseite. Die Höhe misst "+m(h)+", also "+(h*10)+" cm. Der Fußpunkt liegt "+place[where]+".",
        bridge:"2 · "+sqm(area)+" : "+m(w)+" = "+m(h)+". Die Spitze darf auf einer Parallelen zur Grundseite wandern. Der senkrechte Abstand bleibt gleich.",
        fields:[
          measure("cm","value","Senkrechte Höhe",h*10,"Prüfe die Höhe mit der Flächenformel für das Dreieck.",[
            [h*5,"So hoch wäre ein gleich großes Rechteck. Wie hängt seine Fläche mit der des Dreiecks zusammen?"],
            [new Fraction(h,10),"Die Zahl passt zu Metern. Gesucht sind Zentimeter."],
            [w*10,"Das ist die Grundseite. Gesucht ist der Abstand der Spitze von ihrer Geraden."]]),
          choice("extra","Wo liegt der Fußpunkt?",place,where,{wrong:"Gehe von der Spitze genau senkrecht nach unten. Triffst du den Stoff bis ganz unten?"})
        ]};
    }
    case "print":{
      const [a,b,c,n]=order.pattern;
      const small=rightPanel(a,b,c);
      const mesh=triangularTiling(a,b,n);
      const count=mesh.tiles.length;
      const rows=Array.from({length:n},(_,i)=>2*i+1).join(" + ");
      const factor=["","","doppelt","dreimal","viermal"][n];
      return {small,n,mesh,
        question:"Ein kleiner Wimpel hat Kanten von "+a+" cm, "+b+" cm und "+c+" cm. Jede Kante des großen wird "+factor+" so lang. Wie lang ist sein Rand? Wie viele kleine Wimpel decken den großen ohne Lücken oder Überlappungen? Du darfst sie drehen.",
        hint:"Vergleiche erst die Ränder. Wie verändern sich beim Vergrößern die Grundseite und der Abstand zur Spitze?",
        solution:"Jede Kante wird "+factor+" so lang. Der Rand wächst von "+small.rim+" cm auf "+small.rim*n+" cm. Für die Fläche zählt der Faktor "+n+" zweimal, einmal für die Grundseite und einmal für die Höhe.",
        bridge:"Von der Spitze aus liegen in den Reihen "+rows+" = "+count+" kleine Wimpel. Das sind "+n+" · "+n+" Stück.",
        fields:[
          measure("cm","value","Neuer Rand",small.rim*n,"Jede der drei Längen wächst mit demselben Faktor.",[
            [small.rim,"Das ist der Rand des kleinen Wimpels."],[small.rim*n*n,"Der Rand ist eine Länge. Wie oft wächst jede einzelne Seite?"]]),
          measure("","extra","Anzahl kleiner Wimpel",count,"Zeichne kurze Reihen ab der Spitze. Die Lücken zwischen zwei Dreiecken kannst du mit gedrehten Wimpeln füllen.",[
            [n,"So viele kleine Kanten liegen auf einer großen Kante. Was ist mit dem Inneren?"],[n*(n+1)/2,"Zähle auch die umgedrehten Dreiecke in den Lücken."]])
        ]};
    }
    case "reverse":{
      const layout=q.joined(order.hidden),{seam,outside}=layout;
      const saving=outside-shortest;
      return {layout,
        question:"Ein alter Plan zeigt zwei gleiche Dreiecke mit je "+lengths(q)+". Außen sind genau "+m(outside)+" Band vermerkt. Zwei gleich lange Kanten bilden die ganze innere Naht. Wie lang ist sie? Wie viel Außenband könnte man mit denselben Stücken höchstens sparen?",
        hint:"Addiere beide ursprünglichen Umfänge. Wie viele Kanten fehlen am neuen Rand? Überlege dann, welche zwei Kanten du am liebsten innen verstecken würdest.",
        solution:"Am Rand fehlen "+m(2*rim)+" − "+m(outside)+" = "+m(2*seam)+". Die Naht ist halb so lang, also "+m(seam)+". Verbindet man die längsten Kanten von je "+m(s)+", bleiben nur "+m(shortest)+" außen.",
        bridge:saving?"Bei gleicher Stofffläche von "+sqm(area.mul(2))+" sparst du "+m(outside)+" − "+m(shortest)+" = "+m(saving)+"."+(order.roll?" Die "+m(order.roll)+" vom Bootshaus reichen jetzt. Es bleibt "+m(order.roll-shortest)+" übrig.":""):"Die längsten Kanten liegen schon innen. Bei gleicher Stofffläche von "+sqm(area.mul(2))+" kann man noch genau 0 m sparen.",
        fields:[
          size("value","Die verwendete Naht",seam,"Welche Kanten fehlen im Vergleich zu den zwei einzelnen Stücken?",[
            [2*seam,"Das ist die Summe der beiden Kanten, die jetzt aufeinanderliegen."],
            [s,"Damit wird der Außenrand möglichst kurz. War der angegebene Rand schon so kurz?"]]),
          size("extra","Größtmögliche Ersparnis",saving,priority,[
            [shortest,"Das ist der kürzeste neue Rand. Um wie viel ist er kürzer als der vorgegebene?"],
            [s-seam,"Das spart man auf einer Seite. Was ändert sich am zweiten Dreieck?"],
            ...(saving?[[0,priority]]:[[s,enough]])])
        ]};
    }
  }
}

export function awningSheets(){
  return places.map(order=>{
    const panel=rightPanel(...order.edges);
    return {name:order.name,intent:order.intent,
      steps:order.list.map(([idea,title])=>({idea,title,panel,...cut(idea,panel,order)}))};
  });
}
