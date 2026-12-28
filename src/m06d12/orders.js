import {cordOrder} from "../../shared/math/models/cord-orders.js";
import {choice} from "../../shared/math/tasks/answer.js";
import {finalValue} from "../../shared/math/tasks/final-value.js";

// The same pair of numbers can carry different units. Only the text
// supplies the context. Later sheets also move the unknown and the order.
const docks=[
  ["part","Nachtfahrt","Eine Leine ist 3/4 m lang. Für die Nachtfahrt markieren wir 1/2 der Leine mit grünem Leuchtband. Wie lang ist der markierte Teil?"],
  ["gap","Die beiden Bojen","Die gelbe Boje hängt an einer Leine von 3/4 m, die blaue an einer von 1/2 m. Um wie viel ist die gelbe Leine länger?"],
  ["measure","Das kurze Muster","Ein Musterband misst 1/2 m. Wie viele Musterlängen misst eine 3/4 m lange Schnur? Zähle auch Bruchteile einer Musterlänge mit."],
  ["join","Flicken für das Segel","Wir säumen zwei Kanten. Für die erste brauchen wir 3/4 m Band und für die zweite 1/2 m. Wie viel Band müssen wir dafür mitnehmen?"],
  ["whole","Unter dem Steg","Von einer Schnur ragen 3/4 m aus dem Wasser. Das ist genau 1/2 der Schnur. Wie lang ist sie von einem Ende zum anderen?"]
];
const woods=[
  ["whole","Hinter dem Stamm","Vom Band um eine Buche kannst du 5/6 m sehen. Dieser sichtbare Teil ist 1/3 des Bandes. Wie lang ist das ganze Band?"],
  ["part","Über der Quelle","Ein Ast ist 5/6 m lang. Sein vorderes Drittel hängt über dem Wasser. Wie lang ist dieser Abschnitt?"],
  ["join","Wegweiser","Am ersten Pfosten sind 5/6 m Band befestigt. Das Band am nächsten Pfosten misst 1/3 m. Welche Länge erhältst du, wenn du beide glatt hintereinanderlegst?"],
  ["measure","Schritt für Schritt","Eine Holzleiste ist 1/3 m lang. Sie dient als Muster. Wie viele Musterlängen liegen auf einem Wegstück von 5/6 m? Berücksichtige auch den letzten Teil."],
  ["gap","Eine Stütze für den Baum","Das längere Holzstück ist 5/6 m lang, das kürzere 1/3 m. Wie viel fehlt dem kürzeren bis zur Länge des anderen?"]
];
const market=[
  ["gap","Am Stoffstand","Für eine Schürze sind 7/8 m Stoff vorgesehen. 3/4 m sind bereits abgemessen. Wie viel fehlt?",[7,8],[3,4]],
  ["measure","Goldene Kante","Eine Musterlänge ist 2/5 m. Die goldene Borte misst 7/10 m. Wie viele Musterlängen sind das, wenn ein angefangenes Muster anteilig zählt?",[7,10],[2,5]],
  ["whole","Das letzte Stück","Von einer Borte sind 2/5 übrig. Dieses Stück misst 3/5 m. Wie lang war die Borte zu Beginn?",[3,5],[2,5]],
  ["part","Bänder für die Körbe","Drei Fünftel eines 9/10 m langen Bands sind für die Körbe bestimmt. Wie lang ist dieses Stück?",[9,10],[3,5]],
  ["join","Die lange Naht","Zwei Stoffbahnen stoßen Kante an Kante. Die Naht ist auf der ersten 5/8 m und auf der zweiten 3/8 m lang. Wie lang ist die Naht über beide Bahnen?",[5,8],[3,8]]
];

function explanation({a,b,result,idea,piece,grid,full,tail,rest}){
  const [l,r]=grid.counts,n=grid.n;
  switch(idea){
    case "join":return {
      clue:"Du brauchst beide Längen vollständig.",
      hint:"Denke dir beide Bänder direkt hintereinander auf ein Maßband gelegt. Wo liegt das zweite Ende?",
      solution:"Die zweite Länge beginnt dort, wo die erste endet. Auf derselben Skala zählst du "+l+" und noch "+r+" Schritte von je 1/"+n+" m. Zusammen sind das "+(l+r)+" Schritte und damit "+result+" m."};
    case "gap":return {
      clue:"Es geht um das fehlende Stück zwischen den Enden.",
      hint:"Richte beide Stücke auf der linken Seite bündig aus. Markiere rechts nur den Überstand.",
      solution:"Das erste Stück misst "+l+" und das zweite "+r+" Schritte von je 1/"+n+" m. Die Lücke zwischen den Enden misst "+result+" m. Zur Probe passt "+b+" m + "+result+" m = "+a+" m."};
    case "part":return {
      clue:b+" bezieht sich auf die bekannte Länge von "+a+" m.",
      hint:"Teile das bekannte Ganze zuerst in "+b.d+" gleich lange Abschnitte. Wie viele davon sind gesucht?",
      solution:"Ein Abschnitt misst "+a+" m geteilt durch "+b.d+", also "+piece+" m. "+(b.n===1n?"Genau dieser Abschnitt ist gesucht.":b.n+" davon ergeben "+result+" m.")+" Der Bruch "+b+" bezieht sich auf die Länge von "+a+" m. Das Ergebnis ist kürzer als das ganze Stück."};
    case "measure":return {
      clue:"Hier ist eine Musterlänge von "+b+" m die neue Einheit.",
      hint:"Zähle, wie viele ganze Muster auf die Länge passen. Vergleiche den letzten Rest mit einem Muster.",
      solution:"Die "+a+" m umfassen "+l+" Schritte von je 1/"+n+" m. Für ein Muster brauchst du "+r+" Schritte. "+(full===1n?"Eine ganze Musterlänge passt.":full+" ganze Musterlängen passen.")+" Übrig bleiben "+rest+" m, also "+tail+" einer Musterlänge. Insgesamt sind es "+result+" Musterlängen.",
      bridge:"Die Meterangaben stecken in beiden Längen. Das Ergebnis sagt, wie oft das Muster hineinpasst."};
    case "whole":return {
      clue:"Die bekannte Länge ist selbst nur ein Teil.",
      hint:"Das Stück von "+a+" m steht für "+b.n+" von "+b.d+" gleich langen Abschnitten. Wie lang ist ein Abschnitt?",
      solution:"Die "+a+" m entsprechen "+(b.n===1n?"einem von "+b.d+" gleichen Abschnitten.":b.n+" von "+b.d+" gleichen Abschnitten.")+" Ein Abschnitt misst "+piece+" m. Alle "+b.d+" zusammen messen "+result+" m. Zur Probe ergibt "+b+" von "+result+" m wieder "+a+" m.",
      bridge:"Hier teilst du eine Länge durch einen Anteil. Du erhältst wieder eine Länge."};
  }
}
function fields(q,clue){
  const {a,b,result,symbol,unit,results,idea}=q;
  const alternate={
    plus:"Wie lang sind zwei Schnüre von "+a+" m und "+b+" m zusammen?",
    minus:"Was bleibt, wenn man von "+a+" m genau "+b+" m abschneidet?",
    times:"Welches Stück erhältst du, wenn du "+b+" von "+a+" m nimmst?",
    over:"Wenn "+a+" m genau "+b+" der Schnur sind, wie lang ist die ganze Schnur?"
  };
  const meanings={
    plus:"Das setzt zwei Längen hintereinander.",
    minus:"Das vergleicht zwei Längen und liefert ihren Unterschied.",
    times:"Das nimmt einen Teil der ersten Länge.",
    over:symbol==="times"?"Das würde aus einem Teil zurück zum Ganzen führen.":"Das würde eine Länge in einer anderen Einheit messen oder das Ganze zu einem Teil suchen."
  };
  return [
    choice("op","Welche Rechnung passt?",{
      plus:a+" + "+b,minus:a+" − "+b,
      times:a+" · "+b,over:a+" : ("+b+")"
    },symbol,{compact:true,wrong:v=>meanings[v]+" "+clue}),
    finalValue("amount","Mein Ergebnis",result,{diagnose(value,{op}){
      if(op&&op!==symbol&&results[op]?.equals(value))
        return "Deine Zahl passt zur gewählten Rechnung. Damit löst du eine andere Aufgabe. „"+alternate[op]+"“";
      if(idea==="measure"&&value.equals(q.full))return "Du hast die vollen Muster gezählt. Wie viel vom nächsten Muster passt noch hinein?";
      if(idea==="measure"&&value.equals(q.rest))return "Das ist der Rest in Metern. Vergleiche ihn mit der Länge eines Musters.";
      const other=Object.keys(results).filter(k=>value.equals(results[k]));
      if(other.length===1)return meanings[other[0]]+" "+clue;
      if(idea==="whole"&&value.equals(q.piece))return "So lang ist ein Abschnitt. Wie viele davon brauchst du insgesamt?";
      return "Prüfe deine Zahl mit der Zeichnung. "+clue;
    }}),
    choice("unit","Was bedeutet die Zahl?",{metres:"Meter",copies:"Musterlängen"},unit,{compact:true,
      wrong:unit==="copies"?"Das Muster ist die neue Einheit. Wie oft passt es in das ganze Stück?":"Eine Länge ist gesucht. Womit misst du sie?"})
  ];
}

export function ropeSheets(){
  return [[docks,"Am Bootshaus",[3,4],[1,2]],[woods,"Im Wald",[5,6],[1,3]],[market,"Auf dem Markt"]]
    .map(([list,name,x,y])=>({name,steps:list.map(([idea,title,question,a=x,b=y])=>{
      const q=cordOrder(idea,a,b);
      const {clue,...support}=explanation(q);
      return {title,question,idea,q,fields:fields(q,clue),...support};
    })}));
}
