import { paperGarden,altitude,dimension,footnote } from "../../../shared/math/scenes/paper-garden.js";
import { doublePatch,stripCut } from "../../../shared/math/models/strip-cut.js";
import { palette } from "../../../shared/math/material/editions.js";
import { group,label,line,dot,polygon } from "../../../shared/math/view/draw.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { number,choice } from "../../../shared/math/tasks/answer.js";
import { clamp,mix } from "../../../shared/math/core/numbers.js";

const cream="#fff7db",mint="#aaf3e4",gold="#ffcb64",ink="#123b36";
export function cut(index){
  const base=index===1?4:6;
  const bed=[stripCut(6,3,2).polygon,doublePatch(4,0,3,1).patch,doublePatch(6,4,3,1).patch][index];
  const u=index?67:62;
  const pts=bed.map(([x,y])=>[380+(x-[4,2,3][index])*u,272-y*u]);
  const [A,B,C,D]=pts;
  return {alt:[
    "Parallelogramm mit Grundseite 6 cm. Die obere Seite liegt 3 cm höher und ist 2 cm nach rechts versetzt.",
    "Dreieck mit Grundseite 4 cm und Höhe 3 cm. Die Mitte der rechten schrägen Seite ist markiert.",
    "Trapez mit den parallelen Seiten 6 cm und 4 cm und der Höhe 3 cm. Ein Punkt markiert die Mitte des rechten Schenkels."
  ][index],paint(ctx){
    const {stage,patch}=paperGarden();
    stage(ctx);patch(ctx,pts);
    dimension(ctx,A,B,base+" cm",{color:gold,offset:[0,31]});
    altitude(ctx,palette("dusk"),D??C,A,B,"3 cm",{offset:[-56,0]});
    if(index){
      dot(ctx,(B[0]+C[0])/2,(B[1]+C[1])/2,11,gold,ink,3.8);
      if(index===2)dimension(ctx,D,C,"4 cm",{offset:[0,-28]});
    }
    footnote(ctx,["Wo setzt du den Schnitt?","Zwei gleiche Dreiecke","Drehpunkt auf der Seite"][index],362);
  }};
}

export function doubleArea(){
  // Fixed base and parallel lines. A 6.8 by 5 bounding rectangle
  // gives the stated 17 cm² triangle at every horizontal offset.
  const pair=doublePatch(6.8,0,5,1.3);
  const project=([u,v])=>[380+(u-pair.center[0])*34,181-(v-pair.center[1])*34];
  const original=pair.patch.map(project),outline=pair.whole.map(project);
  const [A,B,C,D]=outline;
  let garden;
  return {goal:"Zwischen zwei Parallelen",
    fields:[
      number("area","Fläche des Parallelogramms",pair.area*2,{unit:"cm²",
        wrong:v=>+v<17?"Du kennst die Fläche des Dreiecks. Das ist schon eine Hälfte.":"Wie viele gleich große Dreiecke passen genau in das ergänzte Parallelogramm?"}),
      choice("fence","Was lässt sich über den Umfang des Parallelogramms sagen?",{
        same:"Er ist immer doppelt so groß wie der des Dreiecks.",count:"Er beträgt 34 cm.",open:"Er lässt sich mit diesen Angaben nicht eindeutig bestimmen."
      },"open",{wrong:"Verschiebe die obere Seite nach rechts. Bleiben die beiden schrägen Seiten gleich lang?"})
    ],
    transfer:"Zeichne zwei Parallelogramme mit derselben Grundseite und Höhe, die unterschiedlich viel Zaun brauchen. Prüfe deinen Vorschlag mit einer Schnur.",
    sample:"Zeichne ein Rechteck mit 8,5 cm Grundseite und 4 cm Höhe. Schiebe nur die obere Seite um 3 cm nach rechts. Beide Flächen messen 34 cm². Die schrägen Seiten sind länger als der senkrechte Weg. Miss nach. Die Schnur muss von 25 cm auf 27 cm wachsen.",
    picture:unfold({paper:"linen",body:400,develop:5.7,rest:2.4,
      alt:"Ein Dreieck mit 17 Quadratzentimetern Fläche liegt zwischen zwei parallelen Linien. Ein möglicher Umriss des Parallelogramms ist gestrichelt.",
      explain:"Eine gedrehte Kopie ergänzt die 17 zu 34 Quadratzentimetern. Verschiebt man die obere Seite, bleiben Grundseite und Höhe gleich. Die beiden schrägen Seiten werden länger.",
      start:"Dreieck mit 17 cm²",finish:"17 cm² + 17 cm² = 34 cm²",
      draw({ctx,progress:t}){
        garden??=paperGarden(332);
        garden.stage(ctx);
        for(const y of [A[1],D[1]])line(ctx,[[59,y],[701,y]],mint,3);
        const turn=clamp((t-.05)/.49),shear=clamp((t-.65)/.31);
        const alpha=clamp(7*t)*(1-.42*clamp((t-.56)*9));
        const other=pair.copy(turn).map(project);
        garden.patch(ctx,original);
        group(ctx,{opacity:alpha},()=>garden.patch(ctx,other,{edge:gold,tint:"#f5be3459",
          anchor:A,angle:-Math.PI*turn,shade:5+16*Math.sin(Math.PI*turn)}));
        line(ctx,[...outline,A],cream,4,[8,6]);
        if(shear>0){
          const x=mix(0,148,shear);
          polygon(ctx,[A,B,[C[0]+x,C[1]],[D[0]+x,D[1]]],"#e6cd552a",gold,5);
        }
        const half=(x,y)=>label(ctx,"17 cm²",x,y,{size:30,color:cream,halo:ink,haloWidth:7});
        if(turn===0||turn===1)half(A[0]+93,A[1]-55);
        if(turn===1)half(C[0]-93,C[1]+55);
        if(t===0||turn===1)footnote(ctx,shear>0?"Gleiche Fläche, längerer Rand.":turn?"Zwei gleiche Hälften":"Eine mögliche Lage",362);
      }})
  };
}
