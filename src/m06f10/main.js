import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { alpineLake } from "../../shared/math/material/alpine-lake.js";
import { weatherDial,signedGauge } from "../../shared/math/view/weather-dial.js";
import { signed } from "../../shared/math/view/walk.js";
import { mix } from "../../shared/math/core/numbers.js";

const lake=alpineLake({seed:216});
function morning(atSix,change){
  const atZero=atSix-change;
  return {widget:reveal({duration:5.7,requireAnswer:true,
    alt:"Die Messung um null Uhr fehlt. Änderung "+signed(change)+" Grad. Um sechs Uhr "+signed(atSix)+" Grad Celsius. Die Skala zeigt halbe Grad.",
    explain:"Zurück zu "+signed(atZero)+" Grad um Mitternacht. Zur Probe wieder zur Messung um sechs Uhr.",
    paint({ctx,m,model}){
      lake(ctx,m.reduced?0:m.t,{shade:.53});
      const turn=model.show?m.range(.18,1.96):0;
      const check=model.show&&m.t>=2.96;
      const u=check?m.range(3.05,4.82):turn;
      const values=[turn===1?signed(atZero):null,signed(change),signed(atSix)];
      for(const [i,title] of ["0 Uhr","Änderung","6 Uhr"].entries()){
        weatherDial(ctx,135+245*i,76,{title,value:values[i],accent:i===1,w:218});
      }
      const start=check?atZero:atSix,end=check?atSix:atZero;
      signedGauge(ctx,{min:-3,max:3,step:.5,start,end,amount:u,point:mix(start,end,u),
        changeText:(check?"Probe ":"Rückweg ")+signed(end-start)+" °C"});
    }}),fields:[
      number("change","Änderung von 0 bis 6 Uhr mit Vorzeichen",change,
        {unit:"°C",wrong:"Lies die Nacht vorwärts. Beschreibt die Meldung eine Erwärmung oder eine Abkühlung?"}),
      number("temp","Temperatur um 0 Uhr",atZero,
        {unit:"°C",wrong:"Gehe von der Temperatur um sechs Uhr gegen die Richtung der Änderung."}),
      number("distance","Abstand der Temperatur um 0 Uhr zu 0 °C",Math.abs(atZero),
        {unit:"Grad",wrong:"Gesucht ist die Länge des Weges von der ersten Messung zur Nullmarke. Ein Abstand ist nie negativ."})
    ]};
}
shortTest({decoration:false,steps:[
  {title:"Die Messung um Mitternacht",
    question:"Um sechs Uhr waren es −2,5 °C. Seit Mitternacht war die Temperatur um 4 °C gefallen. Wie warm war es um Mitternacht und wie groß war damals der Abstand zur Null?",
    ...morning(-2.5,-4),
    hint:"Was musst du rückwärts tun, wenn du vorwärts vier Grad verlierst?",
    solution:"Seit Mitternacht ging es um vier Grad abwärts. Für den Rückweg rechnest du −2,5 + 4 = 1,5. Es waren 1,5 °C. Der Abstand zur Null betrug 1,5 Grad. Die Probe 1,5 − 4 = −2,5 stimmt."}
]},{
  title:"Wind vom Tal",
  question:"An einem anderen Morgen zeigt das Thermometer um sechs Uhr +1 °C. Seit Mitternacht ist es um 3,5 Grad wärmer geworden. Rekonstruiere den ersten Eintrag und den damaligen Abstand zur Null.",
  ...morning(1,3.5),
  hint:"Schätze zuerst. Muss es um Mitternacht wärmer oder kälter gewesen sein als um sechs Uhr?",
  solution:"Die Änderung ist +3,5 °C. Rückwärts ergibt sich 1 − 3,5 = −2,5. Um Mitternacht waren es −2,5 °C, der Abstand zur Null betrug 2,5 Grad. Probe vorwärts ergibt −2,5 + 3,5 = 1."
});
