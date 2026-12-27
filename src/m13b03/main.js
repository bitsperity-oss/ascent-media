import { exercise } from "../../shared/math/tasks/exercise.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { cupTemplate } from "../../shared/math/tasks/cup-template.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { powerCup } from "../../shared/math/models/power-cup.js";
import { axial,axisThrough } from "../../shared/math/view/axial.js";
import { turned,clay } from "../../shared/math/view/turned.js";
import { meshLayer } from "../../shared/math/view/mesh-buffer.js";
import { pow,parens,root,notation } from "../../shared/math/view/notation.js";
import { integralLine,integral } from "../../shared/math/view/integral.js";
import { line,label } from "../../shared/math/view/draw.js";

const template=cupTemplate(),cup=powerCup();
const c=axial({length:4,scale:66,pitch:.3,roll:0,center:[205,200]}),surface=meshLayer([26,0,368,400]);
const water=clay([116,231,211]),empty=clay([246,178,79]);
exercise({lead:"Aus Birke soll ein kleiner Probierbecher entstehen. Im Inneren gilt r(x) = √x von x = 0 bis 4. Setze x und r als Zahlen in Zentimetern ein. Die Wandstärke spielt für das Fassungsvermögen keine Rolle.",
  decoration:false,steps:[
    {tag:"Form",title:"Dreh die Innenkontur",
      question:"Die Schablone erzeugt r(x) = R · (x/4)ᵖ. Stell oben den Öffnungsradius R und in der Mitte die Potenz p ein. Schiebe den Schnitt zur größten Kreisfläche und begründe deine Wahl.",
      widget:template.widget,
      validate(v){
        const {cup:body,z}=template.read(v);
        if(body.r!==2)return "Prüfe zuerst den Rand. Bei x = 4 fällt der Potenzfaktor weg, denn 1ᵖ = 1.";
        if(body.p!==.5)return "Der Rand stimmt. Vergleiche bei x = 1 mit √1. Wie muss die Potenz von 1/4 lauten, um 1/2 zu erhalten?";
        if(z!==4)return "Das Profil stimmt. Markiere jetzt genau die Stelle mit der größten Kreisfläche.";
        return null;
      },
      fields:[choice("why","Welcher Schluss trägt für das ganze Intervall?",{
        middle:"Der Radius wächst in der Nähe des Bodens am schnellsten, dort ist die Fläche am größten.",
        rim:"Die Wurzel wächst streng. Quadrieren erhält auf nichtnegativen Werten die Reihenfolge.",
        const:"Jeder Querschnitt ist ein Kreis, daher sind alle Querschnitte gleich groß."
      },"rim",{wrong:"Trenne die Größe eines Radius von der Geschwindigkeit, mit der er wächst."})],
      hint:"Die Schablone ist am Rand normiert. Setze x = 4 ein. Schreibe dann die Wurzel als Potenz und ziehe √4 aus dem Nenner.",
      solution:"Am Rand ist R = √4 = 2. Mit p = 1/2 entsteht 2 · √(x/4) = √x im ganzen Intervall. Somit gilt A(x) = πx. Die Fläche wächst bis x = 4."},
    {tag:"Inhalt",title:"Vom Kreis zum Becher",
      question:"Gib die größte Kreisfläche und das gesamte Innenvolumen als exakte Vielfache von π an. Finde dazwischen eine Stammfunktion F von A mit F(0) = 0. Im mittleren Feld ist π bereits ausgeklammert.",
      alt:"Gesucht sind die Fläche am Rand sowie das Integral von π mal dem Quadrat von √x zwischen null und vier.",
      paper:"linen",paint({ctx,p}){
        notation(ctx,p,["A(x) = π",pow(parens(root("x")),2)],380,83,{size:51,ink:p.other});
        integralLine(ctx,p,["V =",integral(0,4,"A(x)")],380,245,{size:50});
        label(ctx,"F′(x) = A(x)     ·     F(0) = 0",380,363,{size:28,color:p.mark});
      },
      fields:[piTerm("area","Größter Querschnitt","4π",{unit:"cm²",wrong:"Berechne die Kreisfläche mit dem Radius bei x = 4."}),
        term("F","F(x) / π","x","x²/2",{wrong:"Vereinfache (√x)², integriere das Ergebnis und leite zur Probe wieder ab."}),
        piTerm("V","Fassungsvermögen","8π",{unit:"cm³",wrong:"Bilde F(4) − F(0). Weder die größte Fläche allein noch ein Zylinder mit dieser Fläche beschreibt den Becher."})],
      hint:"Die Kreisfläche ist linear in x. Die Fläche unter dieser Geraden ist ein Dreieck mit der Breite vier und der Höhe 4π.",
      solution:"A(x) = πx, also A(4) = 4π cm². F(x) = πx²/2. Daraus folgen V = π · 16/2 = 8π cm³, rund 25 ml. Das ist die Hälfte des umschließenden Zylinders."},
    {tag:"Füllen",title:"Halbe Höhe, halber Inhalt?",
      question:"Der Becher steht aufrecht. Die Wasseroberfläche ist bei x = 2. Welchen Anteil des Fassungsvermögens nimmt das Wasser ein? Wie viel kannst du bis zum Rand noch nachgießen?",
      ...sealed({alt:"Die Marke liegt genau auf halber Höhe des nach oben breiter werdenden Bechers.",
        explain:"Bis zur Marke liegt ein Viertel des Volumens. Über der Marke sind noch drei Viertel frei.",paper:"night",
        paint({ctx,p,m,model}){
          const z=2*m.range(0,2.1),measured=model.open&&z===2;
          surface(ctx,c,mesh=>{
            turned(mesh,cup,{low:z,sweep:Math.PI,material:empty});
            if(z>0)turned(mesh,cup,{high:z,material:water});
          });
          axisThrough(ctx,p,c,{offset:[-22,0],after:.62});
          line(ctx,[[45,200],[397,200]],p.ink,2.5,[6,6]);
          for(const [y,text] of [[120,measured?"6π cm³ frei":"Noch frei?"],[200,"x = 2 cm"],[281,measured?"2π cm³ Wasser":"Wasser?"]])
            label(ctx,text,551,y,{color:y===120?p.mark:y===200?p.ink:p.other,size:31,max:310});
        }}),
      fields:[number("part","Anteil als Bruch","1/4",{wrong:"Wie hängen die Füllmenge und das Quadrat der Höhe zusammen?"}),
        piTerm("more","Noch frei","6π",{unit:"cm³",wrong:"Ziehe die Menge unterhalb der Marke vom gesamten Fassungsvermögen ab."})],
      hint:"Setze 2 in F ein. Vergleiche F(2) mit F(4). Der obere Teil reicht von der Marke bis zur Öffnung.",
      solution:"F(2) = 2π cm³, also ein Viertel von 8π. Über der Marke ist Platz für 8π − 2π = 6π cm³. Die oberen zwei Zentimeter fassen dreimal so viel wie die unteren."}
  ]});
