import {schoolPress,print,rust,ink} from "../../shared/math/material/school-press.js";
import {schoolYard,words,dark,cream,mint,honey} from "../../shared/math/scenes/school-yard.js";
import {countReport,twoReports} from "../../shared/math/models/count-report.js";
import {labelFade as appear} from "../../shared/math/view/label-fade.js";
import {line,box} from "../../shared/math/view/draw.js";
import {mix} from "../../shared/math/core/numbers.js";
import {decimal} from "../../shared/math/view/plot.js";

const press=schoolPress(),{ground,yard,bench}=schoolYard();
const old=countReport(12,48);
const cases=[6,4,3].map(n=>twoReports(old,countReport(3*n,8*n)));
const percent=x=>decimal(x.number())+" %";
function panel(ctx,text,y,color=cream,size=32){
  words(ctx,text,604,y,color,size,211);
}

export function printRoom({ctx,m}){
  press(ctx,()=>{
    const t=m.range(7.81,8.48);
    appear(ctx,1-t,()=>{
      print(ctx,"50 % mehr Plätze",380,173,ink,52);
      print(ctx,"im Schatten",380,239,ink,54);
      const mark=m.range(4.32,5.3);
      appear(ctx,mark,()=>{
        line(ctx,[[196,205],[mix(196,575,mark),205]],rust,3.8);
        print(ctx,"Stimmt das?",380,339,rust,36);
      });
    });
    appear(ctx,t,()=>{
      print(ctx,"Früher jeder vierte Platz.",380,171,ink,42);
      print(ctx,"Jetzt drei von acht.",380,235,ink,42);
      const a=m.range(16.73,17.4);
      appear(ctx,1-a,()=>print(ctx,"Aus dem Bericht der Schule",380,341,rust,31));
      appear(ctx,a,()=>print(ctx,"Wie viele Plätze gibt es?",380,341,rust,33));
    });
  });
}
export function courtyard({ctx,m}){
  const shift=m.range(15.62,16.9);
  yard(ctx,m,j=>{
    const t=m.stagger(j,.63,17.14,.86);
    return {marked:t>.5?3:2,focus:2,pulse:t};
  });
  const a=m.range(7.48,8.17);
  appear(ctx,1-shift,()=>{
    panel(ctx,"Vorjahr",90,honey,39);
    panel(ctx,"6 Reihen",156);
    panel(ctx,"je 8 Plätze",206);
    appear(ctx,m.range(3.43,4.76)*(1-a),()=>panel(ctx,"48 Plätze",289,cream,38));
    appear(ctx,a,()=>{
      panel(ctx,"12 von 48",268,mint,38);
      panel(ctx,"=  1/4",317,mint,36);
    });
  });
  appear(ctx,shift,()=>{
    panel(ctx,"Entwurf A",89,honey,34);
    panel(ctx,"3 von 8",153,mint,39);
    const s=m.range(21.57,22.45);
    appear(ctx,s,()=>{
      panel(ctx,"18 von 48",222,mint,37);
      panel(ctx,"6 mehr",287,cream,39);
    });
    appear(ctx,m.range(27.37,28.28),()=>panel(ctx,"falls es 48 sind",328,honey,27));
  });
}

function bracket(ctx,x,y,w,c){
  line(ctx,[[x,y],[x,y+11],[x+w,y+11],[x+w,y]],c,3.1);
}
function board(ctx,m){
  ground(ctx,m);
  box(ctx,51,33,666,347,"#04181571",23);
  box(ctx,45,21,666,347,dark,23,"#edbd73");
  box(ctx,55,31,646,327,null,15,"#fbd08d57");
}
export function compared({ctx,m}){
  board(ctx,m);
  const a=m.range(.41,2.38),b=m.range(7.6,9.52),c=m.range(14.03,15.73);
  for(const [j,n] of [2,3].entries()){
    const y=96+108*j;
    bench(ctx,115,y,n,{gap:49,width:47});
    const v=j?b:a;
    appear(ctx,1-v,()=>words(ctx,n+"/8",574,y,cream,43,182));
    appear(ctx,v,()=>words(ctx,percent(j?cases[0].after.rate:old.rate),576,y,mint,41,189));
    if(j===0)continue;
    appear(ctx,c,()=>{
      box(ctx,186,y-30,54,60,null,9,honey);
      bracket(ctx,189,y+37,49,honey);
    });
  }
  const u=m.range(7.45,7.99);
  appear(ctx,1-u,()=>words(ctx,"2 von 8 sind ein Viertel.",380,301,cream,34,547));
  appear(ctx,u*(1-m.range(15.36,15.92)),()=>words(ctx,"1 von 8  =  100 % : 8  =  12,5 %",380,301,honey,34,569));
  appear(ctx,m.range(15.94,16.45),()=>words(ctx,"Abstand   ·   12,5 Prozentpunkte",380,302,honey,36,571));
}
export function growth({ctx,m}){
  board(ctx,m);
  const pulse=m.range(1.37,3.7);
  const x=i=>229+151*i;
  for(let i=0;i<3;i++){
    const t=i===2?pulse:1;
    appear(ctx,t,()=>{
      box(ctx,x(i)-71,116,142,107,i===2?honey:mint,9);
      words(ctx,"1/8",x(i),169,dark,48,116);
    });
  }
  bracket(ctx,x(0)-69,81,289,mint);
  words(ctx,"vorher",305,62,mint,31,227);
  appear(ctx,pulse,()=>{
    bracket(ctx,x(2)-69,81,138,honey);
    words(ctx,"dazu",x(2),62,honey,31);
  });
  const t=m.range(7.86,8.65);
  appear(ctx,1-t,()=>words(ctx,"1 Teil dazu bei vorher 2 Teilen",380,289,cream,36,585));
  const u=m.range(15.53,16.18);
  appear(ctx,t*(1-u),()=>words(ctx,"1 : 2  =  1/2  =  50 %",380,289,honey,45,561));
  appear(ctx,u,()=>words(ctx,"12,5 : 25  =  1/2  =  50 %",380,289,honey,40,561));
}

export function alternatives({ctx,m}){
  const t=m.range(8.87,10.82),u=m.range(10.98,12.41),v=m.range(25.53,27.28);
  const a=1-m.range(8.16,8.84);
  const b=m.range(12.43,13.2)*(1-m.range(24.67,25.34));
  const c=m.range(27.3,28.05);
  yard(ctx,m,j=>({marked:3,opacity:1-(j===5?t:j===4?u:j===3?v:0)}));
  for(const [i,alpha] of [a,b,c].entries()){
    const {after,added}=cases[i];
    appear(ctx,alpha,()=>{
      panel(ctx,"Entwurf "+"ABC"[i],84,honey,34);
      panel(ctx,after.marked+" von "+after.all,150,cream,35);
      panel(ctx,"= 3/8",201,mint,35);
      const show=i===1?m.range(17.66,18.79):i===0?m.range(2.03,3.41):1;
      appear(ctx,show,()=>{
        panel(ctx,"vorher 12",259,cream,30);
        panel(ctx,added>0?added+" mehr":added===0?"gleich viele":(-added)+" weniger",306,honey,36);
      });
    });
  }
}
export function proof({ctx,m}){
  press(ctx,()=>{
    const t=m.range(13.45,14.18);
    appear(ctx,1-t,()=>{
      print(ctx,"Plätze im Schatten",380,151,ink,36);
      for(const [i,r] of cases.entries()){
        const x=193+i*187;
        appear(ctx,m.range(i*3+.4,i*3+1.3),()=>{
          print(ctx,r.after.marked+" von "+r.after.all,x,212,ink,30,169);
          print(ctx,"3/8",x,260,rust,32,115);
        });
      }
      appear(ctx,m.range(8.93,9.88),()=>print(ctx,"Die Gesamtzahl fehlt.",380,342,rust,35));
    });
    appear(ctx,t,()=>{
      print(ctx,"Anteil der Schattenplätze",380,164,ink,41);
      print(ctx,"um die Hälfte gestiegen",380,231,ink,43);
      appear(ctx,m.range(19.75,21.73),()=>{
        line(ctx,[[134,194],[252,194]],rust,3.8);
        print(ctx,"25 %   →   37,5 %",380,341,rust,36);
      });
    });
  },{angle:.013});
}
