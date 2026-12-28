import { sequence } from "../../shared/math/stage/sequence.js";
import { lilyPond,boards } from "../../shared/math/material/jetty.js";
import { group,box,line } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";
import { track } from "../../shared/math/core/motion.js";
const water=lilyPond(),a=246,b=82;
const old=boards(a,a,{planks:9,stain:"#5c332481"});
const top=Array.from({length:3},(_,i)=>boards(a,b/3,{seed:701+i,planks:1,stain:"#ffdb8d3c"}));
const right=boards(a,b,{planks:3,seed:706,stain:"#ffdb8d3c"});
const corner=boards(b,b,{planks:3,seed:713,stain:"#e8983830"});
const bridge=boards(302,b,{planks:3,seed:98,stain:"#5c332481"});
const center=track([0,[339,237]],[9,[365,209]],[19,[380,200]],[25,[380,200]],[33,[469,127]],[40,[477,125]],[51,[380,200]]);
const zoom=track([0,1.24],[11,1.05],[19,1],[25,1],[34,1.59],[42,1.59],[52,1.01]);
function lay({ctx,m}){
  const z=m.at(zoom),[u,v]=m.at(center);
  group(ctx,{x:380-z*u,y:Math.min(0,200-z*v),sx:z},()=>{
    water(ctx,m.reduced?1:m.t);
    group(ctx,{x:216,y:36},()=>{
      box(ctx,-230,177,280,b,"#102d3080");
      bridge(ctx,-302,170);
      box(ctx,6,b+8,a,a,"#102d3085");
      old(ctx,0,b);
      const reveal=m.range(4,7)-m.range(41,49);
      group(ctx,{opacity:reveal},()=>{
        line(ctx,[[0,b],[0,0],[a+b,0],[a+b,a+b],[a,a+b]],"#fffdc9",2.5,[9,8]);
      });
      for(let i=0;i<3;i++){
        const t=m.stagger(i,1.8,7,3.8);
        const y=b-(i+1)*b/3;
        const x=mix(-485,0,t);
        box(ctx,x+5,y+5,a,b/3,"#122a2466");
        top[i](ctx,x,y);
      }
      group(ctx,{x:mix(674,a+b,m.range(16,23)),y:b,angle:Math.PI/2},()=>{
        box(ctx,6,-5,a,b,"#0e281c80");
        right(ctx);
      });
      const t=m.range(35,42);
      const y=mix(-163,0,t);
      box(ctx,a+5,y+5,b,b,"#10241988");
      corner(ctx,a,y);
      group(ctx,{opacity:m.range(26,31)-m.range(42,48)},()=>{
        box(ctx,a,0,b,b,null,1,"#fff9b2");
        line(ctx,[[a,b],[a,0],[a+b,0],[a+b,b],[a,b]],"#fff2ac",3.3);
      });
    });
  });
}
sequence([{paint:lay,paper:"dusk",lines:[
 [0,"Am Rand des Teichs endet der schmale Weg auf einem alten Quadrat aus Holz."],
 [6,"Die Plattform soll wachsen. Oben reicht der neue Rand drei Bretter weit."],
 [15,"Rechts kommt ein zweiter Streifen dazu. Er ist genauso breit und genauso lang."],
 [24,"Beide Streifen liegen am alten Holz an. Die äußeren Seiten sollen wieder ein Quadrat bilden."],
 [31,"Durch die offene Ecke scheint noch der Teich. Zu welchem der beiden Streifen gehört sie?"],
 [38,"Ein eigenes Stück schließt die Lücke. Seine Breite kennen wir schon."],
 [46,"Im großen Quadrat stecken jetzt vier Stücke. Die langen liegen quer zueinander. Wie oft taucht ihre Fläche in der Rechnung auf?"]
]}],{cover:29});
