// MathML Core, also available to the system's reading and selection
// tools. The source is always the typesetter tree for the current frame.
// Never parse HTML, inspect a task, or turn a slash into an inferred group.
const ns="http://www.w3.org/1998/Math/MathML";

function element(name,...items){
  const node=document.createElementNS(ns,name);
  node.append(...items);
  return node;
}
function set(node,name,value){
  node.setAttribute(name,value);
  return node;
}
const row=(...values)=>element("mrow",...values);
const operator=value=>element("mo",value);
const space=value=>set(element("mspace"),"width",value+"em");
const fence=(left,body,right)=>row(operator(left),body,operator(right));
const name=value=>set(element("mi",value),"mathvariant","normal");
const scripts=["⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ˣ","₀₁₂₃₄₅₆₇₈₉₊₋ₐₙᵢⱼ"];
const plain=["0123456789+−x","0123456789+−anij"];
const nonScript=/(?![ˣₐₙᵢⱼ])[\p{L}\p{M}]/u;
const symbol=/^\p{L}\p{M}*$/u;
const functions=/^(?:ln|log|sin|cos|tan|exp|lim|sup|inf|arg|det|dim|mod|Var|Re|Im|min|max)$/u;

// Treat a written script as such only next to a single base. A lone ² or
// a closing bracket followed by ² stays literal. Guessing the operands
// from neighbouring strings could change the scope of a power.
function literal(source){
  const parts=[];
  for(const text of String(source).match(/\d+(?:[.,]\d+)?|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ˣ]+|[₀₁₂₃₄₅₆₇₈₉₊₋ₐₙᵢⱼ]+|(?:(?![ˣₐₙᵢⱼ])[\p{L}\p{M}])+|\s+|./gu)??[]){
    const type=scripts.findIndex(values=>values.includes(text[0]));
    if(type!==-1){
      const base=parts.at(-1);
      if(base&&["mi","mn"].includes(base.localName)){
        const content=Array.from(text,t=>plain[type][scripts[type].indexOf(t)]).join("");
        parts.pop();
        parts.push(element(type?"msub":"msup",base,literal(content)));
      }else parts.push(element("mtext",text));
    }else if(/^\d/u.test(text))parts.push(element("mn",text));
    else if(/^\s/u.test(text))parts.push(space(Math.min(.86,.15*text.length)));
    else if(symbol.test(text))parts.push(element("mi",text));
    else if(functions.test(text)||/^(?:cm|dm|mm|km)$/u.test(text))parts.push(name(text));
    else if(nonScript.test(text)){
      // Implicit products such as πr² and Δx retain separate symbols.
      // Keep words and names together in the surrounding prose.
      if(/^(?:[a-zA-Zα-ωΔ]{2}|[α-ωΔ][a-zA-Zα-ωΔ]+)$/u.test(text)&&text!=="in")
        parts.push(...Array.from(text,t=>element("mi",t)));
      else parts.push(element("mtext",text));
    }else parts.push(operator(text));
  }
  return parts.length===1?parts[0]:row(...parts);
}

function matrix(tree,values){
  const {rows,bar}=tree.node;
  let i=0;
  const lines=rows.map(line=>element("mtr",...line.map((_,j)=>{
    const cell=element("mtd",values[i++]);
    if(j===bar)set(cell,"class","matrix-divider");
    return cell;
  })));
  return fence("(",element("mtable",...lines),")");
}

function layout(tree){
  const {kind,node}=tree;
  const parts=tree.children.map(layout);
  const [a,b,c,d]=parts;
  switch(kind){
    case "atom":return tree.role==="Differenzial"?row(name("d"),literal(String(node).slice(1))):literal(node);
    case "row":return row(...parts.flatMap((part,i)=>i?[space(.14),part]:[part]));
    case "fraction":return element("mfrac",a,b);
    case "power":return element("msup",a,b);
    case "index":return element("msub",a,b);
    case "parentheses":return fence("(",a,")");
    case "root":return b?element("mroot",a,b):element("msqrt",a);
    case "choose":{
      const pair=set(element("mfrac",a,b),"linethickness","0");
      // MathML Core uses mfrac with a zero-width rule for a binomial.
      // Keep a German name for readers that expose the generic role.
      set(pair,"aria-label","Binomialkoeffizient "+node.n+" über "+node.k);
      return fence("(",pair,")");
    }
    case "sum":return row(element("munderover",operator("∑"),a,b),space(.15),c);
    case "brackets":return element("msubsup",fence("[",c,"]"),a,b);
    case "integral":return row(element("msubsup",operator("∫"),a,b),space(.17),c,space(.22),d);
    case "matrix":return matrix(tree,parts);
    default:throw Error("Unbekannte Lesefassung "+kind);
  }
}

export function mathElement(tree){
  const result=element("math",layout(tree));
  set(result,"lang","de");
  set(result,"display","block");
  return result;
}
