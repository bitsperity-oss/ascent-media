import { unitYard } from "../../../shared/math/scenes/unit-yard.js";
import { group,polygon,line } from "../../../shared/math/view/draw.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { number } from "../../../shared/math/tasks/answer.js";
import { clamp,mix } from "../../../shared/math/core/numbers.js";

const origin=[0,0,0],two=[2,2,2];
export function timber(index){
  return {alt:[
    "Zwei volle Lagen, jede vier Würfel lang und drei Würfel breit. Die obere Lage schwebt über der unteren.",
    "Ein einzelner Würfel und ein größerer Würfel mit doppelt so langen Kanten.",
    "Ein kleiner Würfel ruht auf einem breiteren Quader. Beide sind aus bemaltem Holz."
  ][index],paint(ctx){
    const {stage,bed,camera,block,note}=unitYard(112);
    stage(ctx);
    if(index===0){
      const c=camera([4,3,3],{y:158,unit:55,pitch:.48});
      bed(ctx,c,4,3,{grid:false});
      block(ctx,c,origin,[4,3,1]);
      block(ctx,c,[0,0,2],[4,3,1],"honey");
      note(ctx,"Nur volle Lagen");
    }else if(index===1){
      for(const [x,size] of [[169,[1,1,1]],[507,two]]){
        const c=camera(size,{x,y:size===two?157:195,unit:81});
        bed(ctx,c,size[0],size[1],{grid:false});
        block(ctx,c,origin,size);
      }
      note(ctx,"Kante · Fläche · Raum");
    }else{
      const c=camera([4,3,4],{y:155,unit:46});
      bed(ctx,c,4,3,{grid:false});
      block(ctx,c,origin,[4,3,2]);
      block(ctx,c,[0,0,2],two,"honey");
      note(ctx,"Wo berühren sich die Klötze?");
    }
  }};
}

// Eight rigid 2 × 2 × 2 blocks. Lift the two layers apart before
// separating them horizontally. Only then lower them onto one plane.
function split(yard,ctx,t){
  const shift=clamp((t-.16)/.49),spread=clamp((t-.43)/.48);
  const height=1+.44*clamp(t/.16)-1.44*clamp((t-.66)/.32);
  const c=yard.camera([4,4,4],{target:origin,y:162,unit:mix(48,32,clamp(t/.39)),
    yaw:mix(.51,.15,shift),pitch:mix(.46,.72,spread)});
  const blocks=Array.from({length:8},(_,id)=>{
    const bits=[id%2,(id>>1)%2,id>>2];
    const [i,j,k]=bits.map(a=>2*a-1);
    const center=[i*(1+.94*spread)+k*4.86*shift,j*(1+1.54*spread),k*height];
    return {bits,at:center.map(n=>n-1),depth:c.depth(center)};
  });
  for(const piece of blocks.sort((a,b)=>a.depth-b.depth)){
    const pos=yard.block(ctx,c,piece.at,two);
    for(let d=0;d<3;d++){
      const front=Number(c.normal[d]>0);
      if(piece.bits[d]===front)continue;
      const corners=[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>{
        const q=[0,0,0];q[d]=front;q[(d+1)%3]=u;q[(d+2)%3]=v;
        return pos(q);
      });
      group(ctx,{opacity:clamp(t*4)},()=>{
        polygon(ctx,corners,"#fab52ac9","#522e0c",2.5);
        line(ctx,[corners[0],corners[2]],"#7d4416",1.9);
      });
    }
  }
}

export function takeApart(){
  let yard;
  return {goal:"Die verborgenen Quadrate",
    fields:[
      number("v","Gesamtvolumen nach dem Trennen",64,{unit:"cm³",wrong:"Wird Holz weggenommen oder nur verteilt? Vergleiche dein Ergebnis mit dem ursprünglichen Würfel."}),
      number("before","Oberfläche vorher",96,{unit:"cm²",wrong:"Ein großer Würfel hat sechs Außenflächen. Wie groß ist eine davon?"}),
      number("after","Summe der Oberflächen nachher",192,{unit:"cm²",
        wrong:v=>+v===96?"Jetzt kannst du auch an den Schnittflächen streichen. Wie viele davon hat ein kleiner Würfel?":"Berechne die Oberfläche eines kleinen Würfels. Wie viele gleiche Würfel liegen vor dir?"})
    ],
    sample:"Nimm den Würfel vorne links oben. Vorne, links und oben konnte man seine Flächen schon sehen. Hinten, rechts und unten berührte er andere Würfel. Jede neue Fläche ist 2 cm mal 2 cm groß. Bei acht Würfeln kommen 8 · 3 · 4 cm² = 96 cm² hinzu.",
    transfer:"Denke dir einen der kleinen Würfel herausgegriffen. Zeige an ihm drei Flächen, die vorher außen lagen, und drei, die erst jetzt frei geworden sind.",
    picture:unfold({paper:"linen",body:400,develop:5.7,rest:2.6,
      alt:"Ein Holzwürfel. Vier kleine Kanten von je einem Zentimeter bilden eine große Kante.",
      explain:"Die acht kleineren Würfel liegen jetzt getrennt voneinander. Gold mit einem diagonalen Strich markiert neu freigelegte Flächen. Jeder kleine Würfel hat drei alte und drei neue Außenflächen.",
      start:"4 cm × 4 cm × 4 cm",finish:"8 · (6 · 4 cm²) = 192 cm²",
      draw({ctx,progress:t}){
        yard??=unitYard(611);
        yard.stage(ctx);split(yard,ctx,t);
        yard.note(ctx,t?"Gold zeigt freie Schnittflächen":"Jedes kleine Quadrat misst 1 cm²");
      }})
  };
}
