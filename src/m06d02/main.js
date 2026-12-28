import { sequence } from "../../shared/math/stage/sequence.js";
import { shadeBed } from "../../shared/math/scenes/shade-bed.js";
import { overlap } from "../../shared/math/models/garden-cells.js";
import { label,box } from "../../shared/math/view/draw.js";

const {show}=shadeBed(),q=overlap(4,3,3,2);
function count({ctx,p,m,index}){
  const t=m.t;
  const fence=m.range(9.2,13.2)-m.range(93,95)+m.range(103.3,106.4);
  const shade=m.range(28.4,32.8);
  const focus=m.range(93,94);
  const both=m.range(34,36)-m.range(92.6,94)+m.range(105,107);
  const numbers=t<42?Array.from({length:q.both},(_,i)=>m.stagger(i,.8,37.1,.2)).filter(k=>k===1).length:
    t<64?6:t<81?0:t<93?6:t<110?0:6;
  show(ctx,p,q,{fence,shade,focus,combined:m.range(52,54)-m.range(91,93)+m.range(110,112),
    showCount:both,numbered:numbers});
  const text=["das ganze Beet","drei der vier Spalten","neun Felder hinter dem Zaun","zwei der drei Reihen",
    "sechs von neun","Bezug wechseln","sechs von zwölf","ein Teil von einem Teil",
    "alle Felder zählen","nur die gemeinsamen Felder","Schatten zuerst","drei von vier Spalten",
    "dieselben sechs Felder","die Hälfte des Beets"][index];
  box(ctx,116,354,528,43,"#fff4d2",10);
  label(ctx,text,380,376,{size:31,color:p.ink,max:498,weight:570});
}
sequence([{paint:count,paper:"linen",lines:[
  [0,"Vier Spalten, drei Reihen. Jedes Feld ist gleich groß. Zusammen sind alle zwölf Felder unser ganzes Beet."],
  [9,"Der goldene Zaun umfasst die drei linken Spalten. Eine bleibt draußen. Drei von vier Spalten sind drei Viertel der Fläche.","3/4"],
  [18,"In jeder der drei Spalten stehen drei Pflanzen. Der eingezäunte Teil hat also neun Felder.","3 · 3 = 9"],
  [27,"Von diesen neun Feldern liegen zwei Drittel im Schatten. Das sind die beiden oberen Reihen im Zaun. Wo treffen sich die Farben?"],
  [36,"Zähle die Ringe. In jeder der beiden Reihen sind es drei. Sechs der neun eingezäunten Felder liegen im Schatten.","6/9 = 2/3"],
  [45,"Jetzt ändern wir die Frage. Welchen Anteil machen genau diese sechs Felder am gesamten Beet aus, die Spalte rechts eingeschlossen?"],
  [54,"Jetzt zählen alle zwölf Felder. Dieselben sechs sind die Hälfte des Beets. Vorher bezogen wir uns auf neun Felder.","6/12 = 1/2"],
  [63,"Zwei Drittel von drei Vierteln. Diesen Anteil eines Anteils berechnen wir durch Multiplikation. Das Wort „von“ wird hier zum Malpunkt.","2/3 · 3/4"],
  [73,"Der Nenner zählt alle Felder des gleichmäßigen Gitters. Drei Reihen mal vier Spalten ergeben zwölf.","3 · 4 = 12"],
  [82,"Der Zähler zählt die gemeinsamen Felder. Zwei Reihen mal drei Spalten sind sechs. So entstehen Zähler mal Zähler und Nenner mal Nenner.","2/3 · 3/4 = (2 · 3)/(3 · 4) = 6/12"],
  [92,"Geht es andersherum? Lass den Zaun zunächst weg. Im Schatten liegen zwei Reihen mit je vier Feldern. Das sind acht."],
  [102,"Von diesen acht nehmen wir jetzt drei Viertel. Der Zaun umfasst wieder die drei linken Spalten."],
  [110,"Die Ringe sitzen an denselben Stellen. Drei Viertel von zwei Dritteln ergeben ebenfalls sechs Zwölftel.","3/4 · 2/3 = 6/12"],
  [119,"Ob du zuerst nach dem Schatten oder nach dem Zaun schaust, die gemeinsame Fläche bleibt gleich.","3/4 · 2/3 = 2/3 · 3/4 = 1/2"]
]}],{cover:55});
