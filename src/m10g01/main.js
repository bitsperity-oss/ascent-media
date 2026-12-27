import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { group,label,box } from "../../shared/math/view/draw.js";
import { weatherScreen,weather,calendar,dayPosition } from "../../shared/math/scenes/weather.js";

const screen=weatherScreen();
const [x0,y0]=dayPosition(calendar[15]);
const zoom=track([0,[x0,y0,3.8]],[5,[x0,y0,3.4]],[11,[380,200,1]]);
function paint({ctx,m}){
  const [x,y,z]=m.at(zoom);
  const a=m.range(22,25)-m.range(33,36);
  const b=m.range(39,42);
  const glow=m.range(13,17)-m.range(20,22)+m.range(26,29)-m.range(32,34)+m.range(43,46);
  group(ctx,{x:380-z*x,y:200-z*y,sx:z},()=>{
    screen(ctx,m.reduced?0:m.t,{
      turn:e=>{
        const delay=(e.id%6)*.19;
        const u=m.after(delay);
        const first=u.range(21,24)-u.range(32,35),second=u.range(38,41);
        return (e.rain?0:first*Math.PI/2)+(e.wind?0:second*Math.PI/2);
      },
      shine:e=>e.rain&&e.wind?glow:0
    });
  });
  const title=m.t<11?"":m.t<21?"Alle "+weather.total+" Tage":a===1?
    "Nur Regen   ·   "+weather.a+" Tage":b===1?"Nur Wind   ·   "+weather.b+" Tage":"";
  if(title){
    box(ctx,232,3,296,37,"#0b2b30ef",17);
    label(ctx,title,380,22,{color:"#fff3cf",size:23});
  }
  if(m.t>49){
    box(ctx,183,361,394,37,"#072b30f5",17);
    label(ctx,weather.both+" Tage mit beiden Zeichen",380,380,{size:23,color:"#fff2b5"});
  }
}
sequence([{paper:"night",paint,lines:[
 [0,"Ein Tropfen für Regen. Ein Wirbel für Wind. Auf diesem Blatt steht das Wetter eines Tages."],
 [8,"Vier Reihen mit je sechs Tagen. Ein Blatt ohne Zeichen bedeutet trocken und windstill."],
 [14,"Einige Blätter tragen beide Zeichen. Kannst du sie zählen, bevor der Wind dreht?"],
 [21,"Blende alle trockenen Tage aus. Jetzt gehören nur noch Regentage zu unserer kleinen Welt."],
 [27,"Unter den acht Regentagen leuchten sechs mit einem Windzeichen. Sechs von acht."],
 [34,"Hol alle Tage zurück. Ändere jetzt nur die Bedingung."],
 [39,"Diesmal bleiben die Windtage sichtbar. Wie viele von ihnen waren nass?"],
 [46,"Es sind dieselben sechs Blätter mit zwei Zeichen."],
 [52,"Aber jetzt stehen ihnen insgesamt zwölf Windtage gegenüber. Sechs von zwölf."],
 [59,"Wie kann dieselbe Gruppe einmal drei Viertel und einmal die Hälfte ausmachen?"]
]}],{cover:17});
