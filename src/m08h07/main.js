import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,multi } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { clearing } from "../../shared/math/scenes/shadows.js";
import { box,group,label,line,polygon } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { landscape } from "../../shared/math/material/valley.js";
const wood=clearing();
const evening=landscape(),ground=316;
// Both triangles share one scale of 37 units per metre.
const staff=[[118,ground],2*37,3*37],mast=[[392,ground],5*37,7.5*37];
const poles=reveal({paper:"linen",duration:2.6,alt:"Ein Stab von 2 m Höhe wirft einen Schatten von 3 m. Daneben steht ein Mast von 5 m Höhe, die Länge seines Schattens ist offen.",
  explain:({done})=>done?"Der Mast ist zweieinhalbmal so hoch, also ist auch sein Schatten zweieinhalbmal so lang.":"Die Lichtstrahlen verlaufen parallel. Beide Dreiecke haben dieselbe Form.",
  paint({ctx,p,m,model}){
    const u=model.show?m.range(0,1.5):0;
    evening(ctx,760,400,"dawn",143);
    box(ctx,0,ground-34,760,118,gradient(ctx.createLinearGradient(0,ground-34,0,400),"#bdba65","#8e9a4a","#4d6a34"));
    for(const [i,[[x,y],h,s]] of [staff,mast].entries()){
      line(ctx,[[x,y+2],[x+s,y+2]],"#173f34b0",i?9:6);
      line(ctx,[[x-.38*s,y-1.38*h],[x+s,y]],"#fff1a7",2.6);
      line(ctx,[[x,y],[x,y-h]],"#66300f",i?9:6);
      group(ctx,{opacity:u},()=>polygon(ctx,[[x,y-h],[x,y],[x+s,y]],(i?"#164c5b":"#a23a1c")+"66",i?"#164c5b":"#a23a1c",3.4));
      const tag=(text,a,b)=>{
        box(ctx,a-45,b-20,90,40,"#fffaf0e8",10);
        label(ctx,text,a,b,{size:26,color:i?"#164c5b":"#8c2f14"});
      };
      tag(i?"5 m":"2 m",x-(i?55:47),y-h/2+(i?0:-6));
      tag(i?(model.done?"7,5 m":"?"):"3 m",x+s/2,y+38);
    }
  }});
shortTest({decoration:false,lead:"Ein senkrechter Stab ist 1,5 m hoch. Sein Schatten misst 2 m. Zur gleichen Zeit ist der Schatten einer Fichte daneben 12 m lang.",
  steps:[{title:"Miss bis zur Spitze",question:"Vergleiche Baum mit Stab. Rechne im Modell zweier rechtwinkliger Schattendreiecke und markiere seine Voraussetzungen.",
    widget:reveal({paper:"linen",duration:3.6,
      alt:"Stab und Fichte auf der Lichtung. Der Schatten des Stabs ist 2 m lang, der Baumschatten 12 m.",
      explain:"Die Lichtwege durch die Spitzen sind parallel, der Boden ist waagerecht. Die Winkelpaare stimmen überein.",
      paint(s){
        const {ctx,p,m,model}=s;
        const u=m.range(0,2.1);
        wood(s,{paper:u,angles:m.range(1.7,2.9),ray:1,other:1});
        if(!u)return;
        group(ctx,{opacity:m.range(1.7,2.6)},()=>{
          label(ctx,"2 m",128,364,{size:27,color:p.mark});
          label(ctx,"12 m",505,364,{size:27,color:p.other});
          label(ctx,"1,5 m",121,231,{size:26,color:p.mark});
          line(ctx,[[120,251],[95,280]],p.mark,2);
          label(ctx,model.done?"9 m":"?",266,174,{size:36,color:p.other});
        });
      }}),
    fields:[number("scale","Faktor der Schattenlängen",6,{wrong:"Wie oft passen 2 m in 12 m? Vergleiche in der Richtung vom Stab zum Baum."}),
      number("tree","Höhe der Fichte",9,{unit:"m",wrong:"Multipliziere die Höhe des Stabs mit dem Faktor der beiden Schattenlängen."}),
      multi("assume","Welche Annahmen braucht unsere Rechnung?",{
        flat:"Beide Schatten liegen auf waagerechtem Boden.",
        side:"Stab und Baum stehen senkrecht.",
        top:"Die Lichtstrahlen zu beiden Spitzen verlaufen parallel.",
        crown:"Die Fichte muss so breit sein wie der Stab lang ist."},["flat","side","top"],
        {wrong:"Welche Bedingungen sichern gleiche Winkel am Fuß und an der Schattenspitze? Die Breite der Krone geht nicht in die Rechnung ein."})],
    hint:"Welche Winkel stimmen in beiden Dreiecken überein? Betrachte die Lichtstrahlen und die senkrechten Strecken zum Boden.",
    solution:"Der Boden ist waagerecht und die beiden Höhen stehen senkrecht darauf. Die parallelen Sonnenstrahlen liefern ein zweites gleiches Winkelpaar. Daher ist das Baumdreieck ähnlich mit Faktor 12/2 = 6. Die Höhe ist 6 · 1,5 m = 9 m."}],
  ending:"An einem Hang müsstest du zuerst klären, wie die Schatten gemessen wurden und ob beide Dreiecke noch dieselben Winkel haben."}, {title:"Diesmal ist der Schatten gesucht",widget:poles,
  question:"Ein senkrechter Stab ist 2 m hoch. Sein Schatten auf waagerechtem Boden misst 3 m. Gleichzeitig misst ein senkrechter Mast daneben 5 m in der Höhe. Wie lang ist der Schatten des Masts und um welchen Faktor ist sein Dreieck größer?",
  fields:[number("scale","Faktor für die Seitenlängen","5/2",{wrong:"Vergleiche gleichartige Seiten. Teile die Höhe des Masts durch die Höhe des Stabs."}),
    number("shadow","Schattenlänge","15/2",{unit:"m",wrong:"Der Schatten wird im gleichen Verhältnis wie die Höhe verlängert. Zwei zu drei gehört zum kleinen Dreieck."})],
  hint:"Im Modell mit parallelen Sonnenstrahlen ist das Verhältnis Schattenlänge zu Höhe in beiden Dreiecken gleich.",
  solution:"Der Mast ist 5/2 = 2,5 Mal so hoch wie der Stab. Bei gleichem Sonnenstand und waagerechtem Boden ergibt sich eine Schattenlänge von 2,5 · 3 m = 7,5 m."});
