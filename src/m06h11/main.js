import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { point } from "../../shared/math/tasks/coordinates.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { notchedLeaf } from "../../shared/math/material/notched-leaf.js";
import { paperFold } from "../../shared/math/view/fold.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { reflect,rotate } from "../../shared/math/models/geometry.js";
import { plane } from "../../shared/math/models/plane.js";
import { dot,group,line,label } from "../../shared/math/view/draw.js";

const leaf=notchedLeaf(),grid=plane([-6,6],[-5,7],[224,43,312,312],true);
const Z=grid.point(0,0);
const format=([x,y])=>"("+x+" | "+y+")";
function motion(name,a,x){
  const axis=x?"x":"y",other=x?"y":"x";
  const along=x?[1,0]:[0,1],b=reflect([0,0],along)(a),c=b.map(v=>-v);
  const A=grid.point(...a),B=grid.point(...b),C=grid.point(...c);
  const sheet=(ctx,[u,v])=>{
    group(ctx,{x:u,y:v,sx:.25},()=>{
      group(ctx,{x:-leaf.notch[0],y:-leaf.notch[1]},()=>leaf.draw(ctx));
    });
  };
  return {fields:[
    point("mid","Nach der ersten Spiegelung",b,{wrong:"Lass die Koordinate der "+axis+"-Achse stehen. Nur die andere Zahl wechselt ihr Vorzeichen."}),
    point("end","Nach beiden Spiegelungen",c,{wrong:"Starte am Zwischenpunkt. Bei der Spiegelung am Ursprung wechseln beide Vorzeichen."}),
    choice("axis","Gleichwertige einzelne Spiegelachse",{x:"Die x-Achse",y:"Die y-Achse",line:"Die Gerade durch Start und Ursprung"},other,
      {wrong:"Vergleiche den Start mit dem Ende. Welche Koordinate ist gleich geblieben?"})],
    widget:reveal({duration:6.4,requireAnswer:true,
      alt:"Koordinatengitter mit "+name+format(a)+". Beide Achsen sind in Einerschritten beschriftet.",
      explain:"Die Faltung setzt die Kerbe auf "+format(b)+". Eine halbe Drehung um den Ursprung führt zu "+format(c)+".",
      paint({ctx,p,m,model}){
        coordinateWindow(ctx,p,grid,{size:22});
        const u=model.show?m.range(.1,2.1):0,v=model.show?m.range(2.6,4.9):0;
        const axisPoint=grid.point(...along);
        sheet(ctx,A);
        if(u>0){
          line(ctx,[A,B],p.other,3.8,[7,7]);
          paperFold(ctx,Z,axisPoint,u,()=>sheet(ctx,A));
        }
        if(v>0){
          const angle=v*Math.PI;
          line(ctx,[B,Z,rotate(Z,angle)(B)],p.mark,3.2);
          group(ctx,{x:Z[0],y:Z[1],angle},()=>{
            group(ctx,{x:-Z[0],y:-Z[1]},()=>paperFold(ctx,Z,axisPoint,1,()=>sheet(ctx,A)));
          });
          dot(ctx,...Z,6,p.ink,p.paper,2);
        }
        if(v===1)line(ctx,[A,C],p.mark,4,[9,8]);
        for(const [i,t] of [A,B,C].entries()){
          if((i===1&&u!==1)||(i===2&&v!==1))continue;
          dot(ctx,...t,7,i?p.mark:p.ink,p.paper,2);
          label(ctx,name+"′".repeat(i),t[0]+(t[0]<380?-31:31),t[1],{size:27,color:p.ink,halo:p.paper});
        }
      }})
  };
}
shortTest({decoration:false,steps:[
  {title:"Zuerst die waagerechte Achse",
    question:"Die Kerbe liegt bei A(−4 | 3). Spiegle A zuerst an der x-Achse und den Zwischenpunkt anschließend am Ursprung (0 | 0). Gib beide Punkte als x | y an. Welche einzelne Achsenspiegelung hat dieselbe Wirkung?",
    ...motion("A",[-4,3],true),
    hint:"Was bleibt bei der ersten Spiegelung unverändert? Markiere den Zwischenpunkt.",
    solution:"An der x-Achse wird aus (−4 | 3) zunächst (−4 | −3). Die halbe Drehung am Ursprung ergibt (4 | 3). Insgesamt wechselt nur die erste Koordinate ihr Vorzeichen. Das ist die Spiegelung an der y-Achse."}
]},{
  title:"Zuerst die senkrechte Achse",
  question:"Die Kerbe liegt jetzt bei B(3 | −4). Spiegle zuerst an der y-Achse und dann am Ursprung. Trage beide Bildpunkte ein und ersetze die zwei Schritte durch einen.",
  ...motion("B",[3,-4],false),
  hint:"Was ändert die Spiegelung an der y-Achse? Vergleiche nach der Punktspiegelung die Koordinaten mit dem Start.",
  solution:"B geht zuerst auf (−3 | −4) und dann auf (3 | 4). Das erste Vorzeichen wechselt zweimal. Nur das zweite hat sich insgesamt geändert. Die Spiegelung an der x-Achse genügt."
});
