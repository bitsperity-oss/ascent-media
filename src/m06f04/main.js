import { sequence } from "../../shared/math/stage/sequence.js";
import { alpineLake } from "../../shared/math/material/alpine-lake.js";
import { weatherDial,signedGauge } from "../../shared/math/view/weather-dial.js";
import { group } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const lake=alpineLake({seed:216});
function record({ctx,m}){
  const t=m.t;
  lake(ctx,m.reduced?0:t,{shade:.2+.57*(m.range(31,35)-m.range(61,70))});
  const first=t<32,warming=t>=110;
  const panel=(start,end,amount,y=312)=>signedGauge(ctx,{min:-5,max:5,start,end,amount,
    point:mix(start,end,amount),changeText:end<start?"−4 °C":"+4 °C",y});
  if(t>=87&&t<110){
    panel(1,-3,m.range(91.7,95.7),102);
    panel(-3,1,m.range(100.3,104.3),303);
    return;
  }
  const path=first?(m.range(9.4,13.4)+m.range(16.6,20.6))/2:
    warming?m.range(122.3,125.9):m.range(65.1,69.35);
  const known=first||path===1;
  const values=first?["+2","−4",path===1?"−2":null]:
    warming?[known?"−3":null,"+4","+1"]:[known?"+1":null,"−4","−3"];
  const titles=["gestern","Änderung","heute"];
  for(let i=0;i<3;i++){
    const u=first?m.stagger(i,.5,1.9,1.8):1;
    group(ctx,{opacity:u,y:36*(1-u)},()=>{
      weatherDial(ctx,135+245*i,76,{title:titles[i],value:values[i],accent:i===1,w:218});
    });
  }
  if(first)panel(2,-2,path);
  else if(warming)panel(1,-3,path);
  else panel(-3,1,path);
}
sequence([{paint:record,paper:"night",lines:[
  [0,"Gestern waren es zwei Grad. Seitdem ist es vier Grad kälter geworden. Wo endet der Pfeil?"],
  [8,"Jetzt zählen wir nach links. Nach zwei Schritten erreichen wir null. Wir sind erst auf halbem Weg."],
  [16,"Noch zweimal nach links. Der Punkt landet bei minus zwei Grad Celsius.","2 + (−4) = −2"],
  [23,"Der Punkt ist der Stand. Der Pfeil sagt uns, was sich ändert. Addieren wir eine negative Änderung, geht es nach links.","Stand gestern + Änderung = Stand heute"],
  [32,"Eine Woche später fehlt der Eintrag von gestern. Heute sind es minus drei Grad. Seit gestern ist es wieder vier Grad kälter geworden."],
  [42,"Vier Schritte nach links? Dann wärst du bei minus sieben. Aber bei minus sieben wäre es gestern kälter gewesen als heute."],
  [51,"Gestern muss es wärmer gewesen sein. Wir kennen das Ende des Pfeils. Gesucht ist sein Anfang."],
  [59,"Die Änderung von gestern bis heute beträgt minus vier. Wir ziehen genau diese Änderung ab. Wohin geht der Rückweg?","−3 − (−4) = ?"],
  [68,"Der Rückweg führt vier Schritte nach rechts. Von minus drei über null bis plus eins.","−3 + 4 = 1"],
  [77,"Eine negative Änderung ziehst du ab, indem du ihre Gegenzahl addierst. Der Pfeil behält seine Länge und dreht um.","−3 − (−4) = −3 + 4 = 1"],
  [87,"Prüfen wir den Eintrag. Oben beginnen wir gestern bei plus eins und gehen vier Schritte nach links. Wir treffen den heutigen Wert.","1 + (−4) = −3"],
  [98,"Unten siehst du den Rückweg. Der rote Punkt landet beim Anfang des oberen Pfeils. Wir haben den Eintrag wieder.","−3 − (−4) = 1"],
  [110,"Und wenn es wärmer wird? Heute zeigt die Station plus eins. Seit gestern ist es vier Grad wärmer geworden. Überlege zuerst selbst.","1 − (+4) = ?"],
  [121,"Hier führt der Rückweg nach links. Gestern waren es minus drei Grad. Vier Grad wärmer ergibt tatsächlich plus eins.","1 − (+4) = −3"],
  [129,"Für jede Änderung gilt derselbe Trick. Folge ihrem Pfeil rückwärts."]
]}],{cover:80});
