import { millimetre } from "../../../shared/math/scenes/millimetre.js";
import { decimalLens } from "../../../shared/math/models/decimal-lens.js";
import { readingWindow } from "../../../shared/math/models/reading-window.js";
import { forestTable } from "../../../shared/math/material/bark.js";
import { brassRule } from "../../../shared/math/material/brass-rule.js";
import { group,dot,box,line,label } from "../../../shared/math/view/draw.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { multi } from "../../../shared/math/tasks/answer.js";
import { clamp } from "../../../shared/math/core/numbers.js";

const ink="#153b30",light="#fff2cf";
function tag(ctx,s,x,y,w){
  box(ctx,x-w/2,y-27,w,54,ink,9,light);
  label(ctx,s,x,y,{size:35,color:light,max:w-20});
}
export function lens(index){
  if(!index)return {alt:"Ein Zentimeter auf dem Messinglineal. Eine Lupe liegt zwischen 0,3 und 0,4 cm.",
    paint:ctx=>millimetre().paint(ctx,decimalLens(3,6),{caption:"Wie klein ist der nächste Schritt?"})};
  if(index===1)return {alt:"Die Karten tragen die Aufschriften 0,4 cm, 0,40 cm und 0,04 cm. Darunter liegt eine Zentimeterskala.",
    paint(ctx){
      forestTable()(ctx);
      for(const [i,s] of ["0,4 cm","0,40 cm","0,04 cm"].entries()){
        const x=150+230*i;
        group(ctx,{x,y:91,angle:.07*(1-i)},()=>{
          box(ctx,-100,-42,202,92,"#170e0496",8);
          box(ctx,-100,-46,200,92,light,8);
          label(ctx,s,0,0,{size:42,color:ink});
        });
      }
      brassRule(0,1).paint(ctx,380,264);
    }};
  return {alt:"Ein Schild zeigt eine auf ganze Meter gerundete Länge von 2 m. Darunter reicht der Maßstab von einem bis zu drei Metern.",
    paint(ctx){
      forestTable()(ctx);
      tag(ctx,"2 m",380,75,180);
      brassRule(1,3).paint(ctx,380,222);
      tag(ctx,"auf ganze Meter gerundet",380,348,522);
    }};
}

export function hike(){
  const {band}=readingWindow(800,100);
  const a=band.lo.number(),b=band.hi.number();
  const values=[749,750,850];
  let table,ruler;
  return {goal:"Der Wegweiser",
    fields:[multi("length","Kreuze alle passenden Entfernungen an. Bei gleichem Abstand runden wir auf.",
      Object.fromEntries(values.map(v=>[v,v+" m"])),values.filter(v=>band.has(v)).map(String),
      {wrong:chosen=>chosen.includes("749")?"Vergleiche, wie weit es von 749 m bis zu 700 m und bis zu 800 m ist.":
        chosen.includes("850")?"Bei 850 m bist du genau zwischen zwei Anzeigen. In welche Richtung runden wir hier?":"Überprüfe auch den Fall genau in der Mitte."})],
    sample:"1 249 m sind 1,249 km. Bis 1,2 km sind es 49 m zurück und bis 1,3 km noch 51 m vorwärts. 1 250 m liegen genau in der Mitte. An dieser Grenze runden wir auf 1,3 km auf.",
    transfer:"Finde zwei Strecken, die nur einen Meter auseinanderliegen. Eine wird als 1,2 km angezeigt, die andere als 1,3 km.",
    picture:unfold({paper:"linen",body:400,develop:3.9,rest:2.1,
      alt:"Ein Wegweiser mit der Angabe 0,8 km und eine Messleiste von 700 bis 900 Metern.",
      explain:"Die vergrößerten Ränder zeigen 750 m mit einem vollen und 850 m mit einem offenen Punkt. Der Strich für 749 m liegt knapp vor dem ersten Punkt.",
      start:"auf 0,1 km gerundet",finish:"750 m ≤ Länge < 850 m",
      draw({ctx,progress:t}){
        table??=forestTable();ruler??=brassRule(700,900,{major:100,width:616});
        table(ctx);
        const left=clamp(4*t),right=clamp((t-.48)*3),pan=clamp(t*4);
        const y=187-92*pan;
        ruler.paint(ctx,380,y);
        const x=v=>380+ruler.x(v);
        group(ctx,{opacity:1-pan},()=>{
          tag(ctx,"0,8 km",380,52,224);
          tag(ctx,"Messleiste in Metern",380,323,452);
        });
        if(!t)return;
        const mark="#07554d",accent="#96360b";
        group(ctx,{opacity:left},()=>{
          line(ctx,[[x(a),y-23],[x(a+(b-a)*clamp(t*2)),y-23]],mark,10);
          for(const [i,v] of [a,b].entries())group(ctx,{opacity:i?right:1},()=>{
            const at=x(v),u=i?552:208;
            const badge=(xx,yy)=>dot(ctx,xx,yy,12,band.has(v)?mark:light,mark,4);
            badge(at,y-23);
            line(ctx,[[at,y-8],[at,y+69],[u,228]],ink,6);
            line(ctx,[[at,y-8],[at,y+69],[u,228]],light,2,[7,6]);
            box(ctx,u-161,223,322,151,light,10,ink);
            line(ctx,[[u-109,276],[u+109,276]],"#8b714a",4);
            line(ctx,[[u,276],[u+(i?-109:109),276]],mark,10);
            for(const k of [-1,0,1]){
              const px=u+109*k;
              line(ctx,[[px,259],[px,294]],ink,3);
              label(ctx,(v+k)+"",px,333,{size:34,color:band.has(v+k)?mark:accent});
            }
            badge(u,276);
          });
        });
      }})
  };
}
