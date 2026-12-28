// The formula written by the author is authoritative. Numbers and words in
// a single atom remain written in order. Never evaluate, simplify or recover
// missing terms from an answer key. Paths are in mathematical reading order,
// even where the painter lays down the upper index first.
const names={
  atom:"Zeichen",row:"Ausdruck",fraction:"Bruch",power:"Potenz",index:"Indexschreibweise",
  parentheses:"Klammer",root:"Wurzel",matrix:"Matrix",sum:"Summe",choose:"Binomialkoeffizient",
  integral:"Integral",brackets:"Auswertung"
};

function argumentsOf(node,kind){
  switch(kind){
    case "atom":return [];
    case "row":return node.map(value=>[value]);
    case "power":return [[node.a,"Basis"],[node.b,"Exponent"]];
    case "index":
      if(node.a==="log")return [[node.a,"Logarithmus"],[node.b,"Logarithmusbasis"]];
      if(node.a==="lim")return [[node.a,"Grenzwertzeichen"],[node.b,"Grenzübergang"]];
      return [[node.a,"Grundzeichen"],[node.b,"Index"]];
    case "fraction":return [[node.a,"Zähler"],[node.b,"Nenner"]];
    case "parentheses":return [[node.a,"Klammerinhalt"]];
    case "root":return node.n===undefined?[[node.a,"Radikand"]]:
      [[node.a,"Radikand",1],[node.n,"Wurzelexponent",0]];
    case "choose":return [[node.n,"Obere Zahl"],[node.k,"Untere Zahl"]];
    case "sum":return [[node.lo,"Untere Grenze",1],[node.hi,"Obere Grenze",0],[node.body,"Summand",2]];
    case "integral":return [[node.a,"Untere Grenze",1],[node.b,"Obere Grenze",0],
      [node.body,"Integrand",2],["d"+node.variable,"Differenzial",3]];
    case "brackets":return [[node.a,"Untere Grenze",2],[node.b,"Obere Grenze",1],
      [node.body,"Klammerinhalt",0]];
    case "matrix":return node.rows.flatMap((row,i)=>row.map((v,j)=>[v,
      "Zeile "+(i+1)+(row.length===1?"":" · Spalte "+(j+1))]));
    default:throw Error("Unbekannte Form "+kind);
  }
}

export function formulaTree(input,area,role="",path=[]){
  let node=input;
  while(node?.kind==="color")node=node.a;
  const kind=Array.isArray(node)?"row":node?.op??node?.kind??(node?.rows?"matrix":"atom");
  if(kind==="atom"&&!["number","bigint","string"].includes(typeof node))
    throw TypeError("Formelzeichen als Zahl oder Text angeben");
  const parts=argumentsOf(node,kind);
  if(area&&parts.length!==area.children.length)throw Error("Zeichnung und Lesefassung weichen bei "+kind+" voneinander ab");
  const children=parts.map(([value,name,slot],i)=>formulaTree(value,area?.children[slot??i],name,[...path,i]));
  const name=kind==="matrix"&&node.rows[0].length===1?"Spaltenvektor":names[kind];
  return {node,kind,role,name,children,area,path};
}

// Each entry has a stable path to its visible parent. A row is just the
// typesetter's horizontal grouping. Do not invent a precedence hierarchy
// for a string that happens to contain an operator.
export function formulaChoices(tree){
  return tree.children.flatMap(item=>{
    if(item.role)return [item];
    if(item.kind==="atom")return [];
    return item.kind==="row"?formulaChoices(item):[item];
  });
}
export function formulaPart(tree,path){
  let item=tree;
  for(const i of path){
    if(!Number.isSafeInteger(i)||i<0||i>=item.children.length)throw RangeError("Formelteil nicht vorhanden");
    item=item.children[i];
  }
  return item;
}

export function formulaName(part){
  if(!part.role&&part.kind==="index"){
    if(part.node.a==="log")return "Logarithmus";
    if(part.node.a==="lim")return "Grenzwert";
  }
  return part.role||part.name;
}
export function formulaNote(part,parent){
  const k=part.kind;
  if(k==="fraction")return "Der Bruchstrich bedeutet Division. Teile den ganzen Zähler durch den ganzen Nenner. Der Nenner darf nie null sein.";
  if(k==="power")return "Die Basis steht unten, der Exponent oben rechts. Ist der Exponent eine positive ganze Zahl, zählt er, wie oft die Basis als Faktor vorkommt.";
  if(k==="root")return part.children.length===1?
    "Unter der Wurzel steht der Radikand. Seine Quadratwurzel ist die nichtnegative Zahl, die mit sich selbst multipliziert den Radikanden ergibt.":
    "Die Zahl unter dem Wurzelzeichen heißt Radikand. Die kleine Zahl links legt fest, welche Wurzel gemeint ist.";
  if(k==="index"&&part.node.a==="log")return "Die kleine Zahl bestimmt die Basis des Logarithmus. Der Logarithmus gibt an, welcher Exponent zur gesuchten Zahl führt.";
  if(k==="index"&&part.node.a==="lim")return "Am Grenzwertzeichen steht, wie sich die Variable verändern soll. Beobachte, welchem Wert sich der Ausdruck dabei nähert.";
  if(k==="index")return "Ein Index steht tief. Er kann zum Beispiel die Stelle in einer Folge oder die Nummer einer Messung bezeichnen.";
  if(k==="parentheses")return "Die Klammern halten ihren Inhalt zusammen. Prüfe, welche Rechenzeichen für den ganzen Inhalt gelten.";
  if(k==="choose")return "Auswahl ohne Reihenfolge. Oben steht die Zahl der verfügbaren Dinge, unten die Zahl der ausgewählten. Zwischen beiden steht kein Bruchstrich.";
  if(k==="sum")return "Der Laufindex durchläuft die angegebenen Werte. Setze sie nacheinander in den Summanden ein und addiere die Ergebnisse.";
  if(k==="integral")return "Das Integral summiert vorzeichenbehaftete Beiträge. Das Differenzial am Ende zeigt, nach welcher Variablen integriert wird.";
  if(k==="brackets")return "Setze im Klammerinhalt die obere und die untere Grenze ein. Ziehe vom ersten Wert den zweiten ab.";
  if(k==="matrix"){
    const {rows,bar}=part.node;
    const size=rows.length+(rows.length===1?" Zeile":" Zeilen")+" und "+rows[0].length+
      (rows[0].length===1?" Spalte.":" Spalten.");
    return size+(bar?" Der senkrechte Strich trennt die Spalten der erweiterten Matrix.":
      " Zähle Zeilen von oben und Spalten von links.");
  }
  if(parent?.kind==="integral"||parent?.kind==="brackets"){
    if(part.role==="Untere Grenze")return "Hier beginnt das Integrationsintervall in der angegebenen Richtung. Diese Grenze kann größer als die obere Grenze sein.";
    if(part.role==="Obere Grenze")return "Hier endet das Integrationsintervall in der angegebenen Richtung. Beim Vertauschen der Grenzen wechselt das Vorzeichen des Integrals.";
  }
  if(parent?.kind==="sum"){
    if(part.role==="Untere Grenze")return "Hier steht, mit welchem Wert der Laufindex beginnt.";
    if(part.role==="Obere Grenze")return "Bis zu diesem Wert läuft der Index. Der letzte Summand zählt mit.";
  }
  if(part.role==="Zähler")return "Der Zähler steht über dem Bruchstrich. Teile seinen gesamten Wert durch den Nenner.";
  if(part.role==="Nenner")return "Unter dem Bruchstrich steht der Nenner. Durch seinen Wert wird geteilt. Er muss von null verschieden sein.";
  if(part.role==="Basis")return "Auf die Basis bezieht sich die Hochzahl.";
  if(part.role==="Exponent")return "Hier steht die Hochzahl. Bei einer positiven ganzen Zahl zählt sie die gleichen Faktoren.";
  if(part.role==="Radikand")return "Der Radikand ist der ganze Ausdruck unter dem Wurzelzeichen.";
  if(part.role==="Wurzelexponent")return "Die kleine Zahl bestimmt den Grad der Wurzel.";
  if(part.role==="Logarithmusbasis")return "Zu dieser Basis wird der Exponent gesucht. Sie muss positiv und von eins verschieden sein.";
  if(part.role==="Grenzübergang")return "Der Pfeil gibt an, wie sich die Variable verändert. Ein hochgestelltes Plus oder Minus an der Zielzahl unterscheidet rechts und links.";
  if(part.role==="Index")return "Die tief gestellte Angabe gehört zum Zeichen links davon.";
  if(part.role==="Summand")return "Dieser Ausdruck wird für die einzelnen Werte des Laufindex addiert.";
  if(part.role==="Integrand")return "Dieser Ausdruck wird zwischen den beiden Grenzen integriert.";
  if(part.role==="Differenzial")return "Der Buchstabe hinter dem d gibt an, nach welcher Variablen integriert wird.";
  if(part.role==="Obere Zahl")return "So viele verschiedene Dinge stehen zur Auswahl.";
  if(part.role==="Untere Zahl")return "So viele Dinge werden ausgewählt.";
  return "";
}

export function formulaLines(areas){
  return areas.flatMap(area=>{
    if(!area.visible||area.complete===false)return [];
    let tree=formulaTree(area.node,area);
    // Don't require an extra step through a typesetter's single-item row.
    while(tree.kind==="row"&&tree.children.length===1){
      const child=tree.children[0];
      tree=formulaTree(child.node,child.area);
    }
    // Stand-alone digits in a row of tiles are labels. A structured
    // expression or a complete relation is useful for focused reading.
    if(tree.kind==="atom"&&!/[=≈≡<>≤≥±√∫∑·÷⁰¹²³⁴⁵⁶⁷⁸⁹]/u.test(String(tree.node)))return [];
    return [tree];
  });
}

// Distances in logical scene units. A bounding rectangle alone would
// select a neighbouring sign in the corner of a rotated formula.
function distance(corners,[x,y]){
  let positive=false,negative=false,best=Infinity;
  for(let i=0;i<corners.length;i++){
    const [u,v]=corners[i],[a,b]=corners[(i+1)%corners.length];
    const dx=a-u,dy=b-v;
    const cross=dx*(y-v)-dy*(x-u);
    if(cross>0)positive=true;
    if(cross<0)negative=true;
    const length=dx*dx+dy*dy;
    const t=length?Math.min(1,Math.max(0,((x-u)*dx+(y-v)*dy)/length)):0;
    best=Math.min(best,Math.hypot(u+t*dx-x,v+t*dy-y));
  }
  return positive&&negative?best:0;
}

export function formulaPick(trees,point,padding=0){
  function closest(items,limit){
    let result,size=Infinity;
    for(const entry of items){
      if(!entry.area?.visible)continue;
      const d=distance(entry.area.corners,point);
      const [, ,w,h]=entry.area.box;
      if(d<limit||d===limit&&w*h<size){
        result=entry;size=w*h;limit=d;
      }
    }
    return result;
  }
  const line=closest(trees,padding);
  if(!line)return;
  let part=line;
  while(true){
    const target=closest(formulaChoices(part),0);
    if(!target)break;
    part=target;
  }
  return {line:trees.indexOf(line),path:part.path};
}
