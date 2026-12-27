import { bench,shadow } from "../../shared/math/material/bench.js";
import { glass } from "../../shared/math/view/vessel.js";
import { vessel } from "../../shared/math/models/water.js";
import { staff } from "../../shared/math/material/staff.js";
import { rings,drop } from "../../shared/math/material/ripple.js";
import { group,line } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";
import { sequence } from "../../shared/math/stage/sequence.js";
const table=bench();
const tank=vessel("cylinder",11,24),funnel=vessel("cone",12,24);
const zoom=track([0,1.31],[9,1.48],[19,1.55],[30,2.38],[38,2.42],[53,1.01],[57,1.01],[63,1.18]);
const focus=track([0,[291,206]],[9,[290,202]],[19,[290,208]],[30,[340,187]],[38,[337,181]],[53,[380,200]],[57,[380,200]],[63,[430,204]]);
const levels=track([0,1/6],[5,1/6],[12,1/3],[14,1/3],[21,1/2],[30,1/2],[40,1/8],[47,1/8],[57,1/2]);
const ticks=Array.from({length:13},(_,i)=>[i*20]);
function windowView({ctx,m}){
  const [u,v]=m.at(focus),z=m.at(zoom);
  const height=240,y=330,x=222,depth=m.at(levels);
  group(ctx,{x:380-z*u,y:200-z*v,sx:z},()=>table(ctx,()=>{
    shadow(ctx,212,338,148,32);
    shadow(ctx,360,337,60,15);
    glass(ctx,{model:tank,x,y,height,volume:tank.capacity*depth,edge:"#234842"});
    for(const [a,b] of [[5,12],[14,21],[47,57]]){
      const size=m.range(a,a+.6)-m.range(b-.6,b);
      if(size>0&&!m.reduced){
        line(ctx,[[207,-5],[207,y-depth*height]],"#438992b0",8*size);
        line(ctx,[[209,-5],[209,y-depth*height]],"#eaffefd7",2*size);
        rings(ctx,207,y-depth*height,78,(m.t-a)%2.4,{duration:1.04,aspect:.2});
      }
    }
    for(const start of [2,13,22]){
      const t=m.t-start;
      if(t>=0&&t<1&&!m.reduced)drop(ctx,x,-20+t*t*(y-depth*height+20),8);
      if(!m.reduced)rings(ctx,x,y-depth*height,99,t-1,{duration:1.75,aspect:.18});
    }
    const a=m.range(22,27);
    if(a>0){
      line(ctx,[[324,210],[324+35*a,210]],"#fff2c7",5);
      line(ctx,[[324,210],[324+35*a,210]],"#74311f",2);
    }
    staff(ctx,{x:375,y,height,ticks,notch:a===1?120:null});
    group(ctx,{opacity:m.range(43,50)},()=>{
      shadow(ctx,570,334,94,12);
      line(ctx,[[510,332],[534,245],[606,245],[630,332]],"#4c3223",6);
      glass(ctx,{model:funnel,x:570,y,height,volume:0,edge:"#493426"});
      line(ctx,[[528,245],[612,245]],"#91571f",4);
      line(ctx,[[560,330],[580,330]],"#533622",5);
      group(ctx,{opacity:m.range(52,58)},()=>{
        line(ctx,[[401,210],[630,210]],"#fffce0",4.4,[9,7]);
        line(ctx,[[401,210],[630,210]],"#693927",2.3,[9,7]);
      });
    });
  }));
}
sequence([{paint:windowView,paper:"dusk",lines:[
 [0,"Am Abend fällt ein Tropfen ins gerade Glas."],
 [5,"Eine Kanne Wasser lässt den Spiegel um zwei Teilstriche steigen."],
 [14,"Wir füllen dieselbe Kanne noch einmal. Wieder sind es zwei Striche."],
 [22,"Hier, genau auf halber Höhe, schneiden wir eine kleine Kerbe ins Holz."],
 [30,"Das Wasser wandert zurück ins Beet. Die Kerbe bleibt."],
 [39,"Sie merkt sich eine Höhe. Woher wissen wir, wie viel Wasser dazu gehört?"],
 [47,"Im geraden Glas hat jede gleich hohe Schicht dieselbe Grundfläche. So kennen wir die Menge bis zur Kerbe."],
 [55,"Und wenn das Glas unten in einer Spitze endet? Was verrät uns dann die halbe Höhe?"]
]}],{cover:56});
