import { waterBench } from "../../../shared/math/scenes/water-bench.js";
import { litreView,paintLitre } from "../../../shared/math/scenes/litre-tiles.js";
import { waterCase } from "../../../shared/math/scenes/water-case.js";
import { rainScale } from "../../../shared/math/scenes/rain-scale.js";
import { catchment,cuboidTank } from "../../../shared/math/models/catchment.js";
import { motion } from "../../../shared/math/core/motion.js";
import { polynomial } from "../../../shared/math/core/expression.js";
import { group,box,line,polygon } from "../../../shared/math/view/draw.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { number } from "../../../shared/math/tasks/answer.js";
import { clamp } from "../../../shared/math/core/numbers.js";

export function collector(index){
  if(index===1)return {alt:"Drei Regenmesser an einem Zaun. Einer steht unter Blättern, einer schief, einer frei und gerade.",
    paint:ctx=>rainScale().location({ctx,m:motion(0)})};
  if(index===2)return {alt:"Wasserplättchen liegen lückenlos aufeinander. Der Stapel ist genauso hoch wie breit und tief.",
    paint(ctx){
      const {stage,word,gold}=waterBench("night",194);
      stage(ctx);
      paintLitre(ctx,litreView(motion(64)));
      word(ctx,"10 cm × 10 cm × 10 cm",380,364,gold,33);
    }};
  return {alt:"Eine dünne Wasserschicht über einem Quadratmeter. Ein Quadrat von 10 cm mal 10 cm ist in der Ecke markiert.",
    paint(ctx){
      const {stage,word,gold,mint}=waterBench("night",194);
      stage(ctx);paintLitre(ctx,litreView(motion(0)));
      word(ctx,"1 m²",560,134,mint,48);
      word(ctx,"1 mm hoch",560,208,gold,37,310);
      word(ctx,"von oben",560,277);
    }};
}

export function missingRain(){
  const q=catchment({area:"1.5",depth:4,loss:25});
  const share=q.lost.div(q.gross),jar=cuboidTank(20,20);
  let desk;
  return {goal:"Das fehlende Wasser",
    fields:[
      number("expected","Erwartete Menge bei waagerechter Öffnung",q.gross.number(),{unit:"l",
        wrong:"Zerlege die Öffnung in einen ganzen und einen halben Quadratmeter. Auf beide fallen 4 mm Regen."}),
      number("missing","Fehlende Menge",q.lost.number(),{unit:"l",wrong:"Welche Menge müsste zu den 4,5 Litern noch dazukommen, damit es genauso viel ist wie erwartet?"}),
      number("share","Fehlender Anteil als Bruch, Dezimalzahl oder Prozentwert mit %",share.toString(),{
        check(text){
          const percent=text.endsWith("%");
          const value=polynomial(percent?text.slice(0,-1):text)[0].div(percent?100:1);
          if(value.equals(share))return true;
          if(value.equals(share.mul(100)))return "Meinst du einen Prozentwert? Dann ergänze das Prozentzeichen.";
          if(value.equals(q.lost.div(q.inlet)))return "Du vergleichst mit der angekommenen Menge. Auf welche Menge bezieht sich die Frage?";
          return "Teile das fehlende Wasser durch die Menge, die du ursprünglich erwartet hast.";
        }})
    ],
    sample:"Vielleicht spritzt Wasser über den Rand. Fülle das Gefäß vorsichtig bis zur selben Höhe, trockne es außen ab und stelle es abgedeckt auf trockenes Papier. Nasse Stellen sprechen für ein Leck. Bleibt es trocken, lass noch einmal Wasser von oben hineinregnen. Fange die Spritzer ringsum auf und miss, ob sie den Verlust erklären.",
    transfer:"Ein Kind vermutet ein Loch im Behälter. Nenne eine andere mögliche Erklärung und überlege, wie du die beiden Vermutungen prüfen würdest.",
    picture:unfold({paper:"tide",body:400,develop:4.7,rest:2.4,
      alt:"Das gesammelte Wasser wurde in ein Messgefäß umgefüllt. Darin stehen 4,5 Liter.",
      explain:"Die untersten drei gleich großen Portionen füllen 4,5 Liter. Bis zur Marke für die erwarteten 6 Liter fehlt die vierte Portion von 1,5 Litern.",
      start:"4 mm auf 1,5 m²",finish:"1,5 l von 6 l = 25 %",
      draw({ctx,progress:t}){
        desk??=waterBench("lake",563);
        const {stage,word,ink,mint,gold,cream}=desk;
        stage(ctx);
        const {c}=waterCase(ctx,{width:20,depth:20,height:20,wall:.4},
          {x:196,y:195,unit:10.7,pitch:.16,yaw:.33,fraction:jar.level(q.inlet).number()/20});
        const point=(x,n)=>c.project([x,0,n*jar.level(q.lost).number()]);
        const level=clamp(t/.5),marks=clamp((t-.58)*3);
        word(ctx,"Messgefäß",196,38,cream,32);
        word(ctx,"4,5 l gesammelt",547,222,mint,34,335);
        line(ctx,[point(20,3),[358,222]],mint,3.8);
        if(t===0)return;
        group(ctx,{opacity:level},()=>{
          polygon(ctx,[point(0,3),point(20,3),point(20,3+level),point(0,3+level)],"#ffba4844");
          line(ctx,[point(0,4),point(20,4)],gold,4,[8,5]);
          line(ctx,[point(20,4),[358,135]],gold,3.8);
          word(ctx,"6 l erwartet",547,135,gold,34,335);
        });
        group(ctx,{opacity:marks},()=>{
          for(let i=1;i<=3;i++)line(ctx,[point(0,i),point(20,i)],cream,3.4);
          for(let i=0;i<4;i++){
            const x=405+73*i;
            box(ctx,x,283,66,47,i===3?ink:mint,4,i===3?gold:ink);
            if(i===3)for(let k=0;k<4;k++)line(ctx,[[x+5+14*k,323],[x+18+14*k,290]],gold,3);
          }
          word(ctx,"1,5 l fehlen",548,356,gold,32);
        });
      }})
  };
}
