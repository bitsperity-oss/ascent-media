import { notchedLeaf } from "../../../shared/math/material/notched-leaf.js";
import { mirrorWater } from "../../../shared/math/material/mirror.js";
import { landscape } from "../../../shared/math/material/valley.js";
import { forestTable } from "../../../shared/math/material/bark.js";
import { palette } from "../../../shared/math/material/editions.js";
import { paperFold } from "../../../shared/math/view/fold.js";
import { coordinateWindow } from "../../../shared/math/view/system.js";
import { pair } from "../../../shared/math/models/coordinates.js";
import { reflect } from "../../../shared/math/models/geometry.js";
import { plane } from "../../../shared/math/models/plane.js";
import { dot,group,line,box,label } from "../../../shared/math/view/draw.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { number,choice } from "../../../shared/math/tasks/answer.js";
import { clamp } from "../../../shared/math/core/numbers.js";

function place(ctx,sheet,point){
  group(ctx,{x:point[0],y:point[1],sx:.52},()=>{
    group(ctx,{x:-sheet.notch[0],y:-sheet.notch[1]},()=>sheet.draw(ctx));
  });
}
export function leaf(index){
  if(!index)return {alt:"Blattspitze nach oben, links eine markierte Kerbe. Am Stiel beginnt das Wasser mit dem Spiegelbild.",
    paint(ctx){
      const shape=notchedLeaf(),mirror=mirrorWater({width:796,bank:200,seed:9}),sky=landscape();
      group(ctx,{x:-18},()=>mirror(ctx,g=>{
        sky(g,796,200,"dawn",113);
        group(g,{x:398,y:200},()=>shape.draw(g,{mark:1}));
      },{wave:.1,opacity:.84}));
    }};
  if(index===1)return {alt:"Das Blatt mit seiner Kerbe links liegt aufrecht auf Papier. Rechts daneben steht die Faltkante senkrecht.",
    paint(ctx){
      const shape=notchedLeaf();
      forestTable()(ctx);
      box(ctx,51,29,658,342,"#fff4d5",7);
      group(ctx,{x:234,y:318,sx:1.28},()=>shape.draw(ctx,{mark:1}));
      line(ctx,[[380,29],[380,371]],"#193e36",5,[10,7]);
    }};
  return {alt:"Auf einem Gitter liegt die Kerbe bei (−4 | 3), links von der senkrechten Achse und über der waagerechten.",
    paint(ctx){
      const p=palette("linen"),g=plane([-6,6],[-4,5],[140,42,480,306],true);
      box(ctx,0,0,760,400,p.paper);
      coordinateWindow(ctx,p,g,{size:25});
      const a=g.point(-4,3);
      place(ctx,notchedLeaf(),a);
      dot(ctx,...a,9,p.mark,p.ink,3);
      label(ctx,"A",a[0]-26,a[1],{size:32,color:p.ink});
    }};
}

export function imagePoint(){
  const a=[-3,2],b=reflect([0,0],[0,1])(a);
  const g=plane([-6,6],[-3,5],[85,55,590,360],true),A=g.point(...a),B=g.point(...b),M=g.point(0,a[1]);
  let sheet;
  return {goal:"Die Kerbe klappt hinüber",
    fields:[
      {type:"pair",id:"image",label:"Bildpunkt von P",answer:b.join(" | "),placeholder:"x | y",check(text){
        const [x,y]=pair(text);
        if(!x.equals(b[0]))return "Wie viele Schritte liegt P links von der senkrechten Achse? Gehe von der Achse aus genauso weit nach rechts.";
        return y.equals(b[1])||"Folge dem Kästchenpapier im rechten Winkel zur y-Achse. Welche Höhe bleibt dabei gleich?";
      }},
      number("gap","Abstand zwischen Punkt und Bildpunkt",b[0]-a[0],{unit:"Einheiten",wrong:"Zähle beide Teile des Weges, bis zur Achse und von der Achse zum Bild."}),
      choice("still","Ein beliebiger Punkt auf der y-Achse …",{zero:"… wandert in den Ursprung.",flip:"… wechselt das Vorzeichen seiner Höhe.",stay:"… bleibt an seinem Ort."},"stay",
        {wrong:"Lege den Finger genau auf die Faltkante. Wie weit ist dieser Punkt von der Achse entfernt?"})
    ],
    sample:"Auch (3|4) ist drei Kästchen von der y-Achse entfernt. Faltest du das Blatt an der Achse, dann treffen sich die Kerben aber nur auf derselben Höhe. Die Verbindung von P zu seinem Spiegelbild muss die y-Achse im rechten Winkel schneiden.",
    transfer:"Reicht derselbe Abstand zur Achse allein, um das Spiegelbild zu treffen? Markiere einen Gegenfall zwei Kästchen höher.",
    picture:unfold({paper:"linen",body:468,develop:4.7,rest:2.4,
      alt:"Die Kerbe des Blattes liegt bei P(−3 | 2). Die Spiegelachse verläuft senkrecht durch den Ursprung.",
      explain:"Die Kerbe klappt zu (3 | 2). Der Weg zu diesem Punkt ist sechs Einheiten lang und wird von der y-Achse senkrecht halbiert. Die Stelle (0 | 2) bleibt fest.",
      start:"P (−3 | 2)",finish:"3 + 3 = 6 Einheiten",
      draw({ctx,p,progress:t}){
        sheet??=notchedLeaf();
        coordinateWindow(ctx,p,g,{size:28});
        line(ctx,[g.point(0,-3),g.point(0,5)],p.other,4);
        const u=clamp((t-.05)/.64),after=clamp((t-.71)*6);
        place(ctx,sheet,A);
        if(u>0)paperFold(ctx,g.point(0,0),g.point(0,1),u,()=>place(ctx,sheet,A));
        group(ctx,{opacity:after},()=>{
          line(ctx,[A,B],p.paper,8);
          line(ctx,[A,B],p.mark,5,[9,5]);
          line(ctx,[[M[0]+22,M[1]],[M[0]+22,M[1]+22],[M[0],M[1]+22]],p.ink,3.8);
          dot(ctx,...M,8,p.other,p.ink,2);
          for(const pt of [A,B])label(ctx,"3",(pt[0]+M[0])/2,pt[1]-27,{size:32,color:p.mark,halo:p.paper});
          dot(ctx,...B,11,p.mark,p.ink,2);
          label(ctx,"P′",B[0]+38,B[1],{size:35,color:p.ink,halo:p.paper});
        });
        dot(ctx,...A,11,p.mark,p.ink,2);
        label(ctx,"P",A[0]-34,A[1],{size:35,color:p.ink,halo:p.paper});
      }})
  };
}
