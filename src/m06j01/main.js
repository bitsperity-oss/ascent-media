import { bench } from "../../shared/math/stage/bench.js";
import { village } from "../../shared/math/scenes/village.js";
import { forms } from "../../shared/math/models/study-solid.js";
import { rad } from "../../shared/math/models/geometry.js";
import { group } from "../../shared/math/view/draw.js";

const {town,alone}=village();
const parts=[
  ["Das Haus unter dem flachen Spitzdach","Sechs gleich große Quadrate treffen sich. Alle zwölf Kanten sind gleich lang.","Bei 0° siehst du ein Quadrat. Dreh weiter. Aus welcher Richtung wird es wieder ein Quadrat?","Ein Quadrat bildet das Dach des Würfels. Auch unten und an jeder Seite liegt ein Quadrat."],
  ["Das lange Haus unter dem Satteldach","Sechs Rechtecke. Gegenüberliegende Flächen sind gleich groß. Der Würfel ist ein besonderer Quader.","Vergleiche bei 0° den Zylinder. Beide liefern hier dasselbe Rechteck. Was passiert nach einer Vierteldrehung?","Hier siehst du die Länge und die Tiefe als Seiten des Rechtecks. Seine Höhe bleibt verborgen."],
  ["Das lange Dach","Zwei gleiche Dreiecke stehen einander gegenüber. Drei Rechtecke verbinden sie. Das ist ein gerades Dreiecksprisma.","Bei 0° siehst du ein Dreieck. Drehe bis 90°. Jetzt verschwindet die Dachspitze im rechteckigen Umriss.","Zwischen den Enden des Dachs läuft eine Kante, der First. Aus der Luft siehst du ihn mitten im Rechteck."],
  ["Das Dach mit einer einzigen Spitze","Über der quadratischen Grundfläche treffen sich vier Dreiecke in einer Spitze.","Drehe langsam weiter. Die Spitze bleibt ganz oben. Die Breite des Dreiecks verändert sich.","Die vier Kanten von den Ecken zur Spitze erscheinen als Linien vom Rand in die Mitte."],
  ["Der runde Turm unter dem kurzen Dach","Oben und unten liegen gleich große Kreise. Eine gebogene Fläche, der Mantel, verbindet sie.","Ein Rechteck, bei jeder Drehung gleich breit. Versuche dasselbe mit dem Quader.","Hier siehst du einen Kreis. Wo versteckt sich die Höhe des Zylinders?"],
  ["Das spitze Dach auf dem Rundbau","Alle geraden Wege auf dem Mantel vom Rand der Kreisfläche zur Spitze sind hier gleich lang.","Auch beim Drehen bleibt das Dreieck gleich breit. Was passiert beim Dach der Pyramide?","Der Rand ist ein Kreis. Bei diesem geraden Kegel liegt die Spitze in der Ansicht genau über der Kreismitte."],
  ["Die grüne Kugel auf dem Sockel","Vom Mittelpunkt bis zur Oberfläche ist es überall gleich weit. Die Kugel hat keine Ecken und keine Kanten.","Bei jeder Drehung bleibt es ein Kreis. Vergleiche mit dem Zylinder im Gegenlicht.","Der Umriss bleibt ein Kreis, sogar wenn du genau von oben schaust. Gehe zum Kegel und prüfe, ob er das auch kann."]
];
bench({width:760,height:400,aria:"Blick auf die Baukörper",views:["Dorf","Bauteil","Umriss","Von oben"],
  parameters:[
    {id:"kind",label:"Körper",min:0,max:6,value:2,format:i=>forms[i]},
    {id:"turn",label:"Drehung",min:0,max:72,value:0,format:n=>5*n+"°"}
  ],travel:(a,b)=>Math.abs(a-b)>1?0:410,
  select({x,set,model}){
    const start=model.turn;
    return u=>set("turn",start+(x-u)/8);
  },
  paint({ctx,m,model:{kind,turn}}){
    const mode=Math.round(m.t);
    group(ctx,{opacity:1-Math.abs(m.t-mode)*1.6},()=>{
      if(mode===0)town(ctx,kind,rad(5*turn));
      else alone(ctx,kind,rad(5*turn),mode);
    });
  },
  effect(sound,from,to){
    sound.cue(["wind","turn","wing","line"][to],{level:.58,pan:-.47,to:.48});
  },
  read({kind:i,turn},mode){
    const title=forms[i]+" · "+5*turn+"°";
    const text=mode?parts[i][mode]:parts[i][0]+" trägt einen goldenen Rand. Bei 0° steht dieser Bau vorn. Ziehe das Dorf nach links oder wähle „Bauteil“.";
    return {title,text,description:title+". "+text};
  }
});
