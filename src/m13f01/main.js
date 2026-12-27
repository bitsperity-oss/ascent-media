import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { meanProcedure,meanTrials } from "../../shared/math/models/mean-interval.js";
import { rainThread } from "../../shared/math/scenes/rain-thread.js";

const samples=meanTrials(12,meanProcedure(16,2),23,{seed:147});
const rain=rainThread(samples);
const count=track([0,0],[6,0],[10,1],[13,1],[19,3,linear],[24,3],[34,12,linear],
  [36,12],[39,13],[42,13],[48,18,linear],[50,18],[55,23,linear]);
sequence([{paper:"night",paint:({ctx,p,m})=>{
  rain(ctx,p,m,{extent:m.at(count),tension:m.range(0,4),opening:m.range(19,24),
    accent:m.range(56,58)*(1-m.range(62,65))});
},lines:[
  [0,"Im Regen hängt ein goldener Faden. Seine Lage steht fest."],
  [6,"Sechzehn Messungen, eine erste Spur. Der helle Punkt zeigt ihren Mittelwert. Die beiden Enden begrenzen ein Intervall."],
  [14,"Wir messen erneut. Jedes Mal sechzehn neue Werte. Jedes Mal dieselbe Regel für die beiden Enden."],
  [22,"Die Messungen sind simuliert. Wir kennen im Modell den wahren Mittelwert. Für ihn steht der Faden."],
  [29,"Bis hierher haben die Bögen ihn alle erreicht."],
  [36,"Nun bleibt einer rechts daneben hängen. Andere werden folgen."],
  [43,"Auch die achtzehnte Messreihe wird den Faden verfehlen. Die Regel war genau dieselbe."],
  [51,"Dreiundzwanzig Reihen. Einundzwanzig Bögen erreichen den Faden. Zwei bleiben frei."],
  [58,"Das ist eine einzelne Serie. Welche Aussage können wir über das Verfahren machen, wenn wir es immer wieder anwenden?"]
]}],{cover:56});
