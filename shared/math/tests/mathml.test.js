import test from "node:test";
import assert from "node:assert/strict";
import { formulaTree } from "../models/formula-tree.js";
import { frac,pow,parens,root,sub } from "../view/notation.js";
import { matrix } from "../view/array-math.js";
import { integral,evaluateAt } from "../view/integral.js";
import { mathElement } from "../view/mathml.js";

// Inspect exact namespace, child order, text and attributes. Browser
// checks additionally cover computed layout and the accessibility tree.
function math(expression){
  const before=globalThis.document;
  globalThis.document={createElementNS(namespace,localName){
    assert.equal(namespace,"http://www.w3.org/1998/Math/MathML");
    const attrs={},children=[];
    return {localName,attrs,children,
      setAttribute(k,v){attrs[k]=v;},append(...nodes){children.push(...nodes);},
      get text(){return children.map(n=>n.text??n).join("");},
      get shape(){return [localName,...children.map(n=>n.shape??n)];}
    };
  }};
  let result;
  try{result=mathElement(formulaTree(expression));}
  finally{if(before)globalThis.document=before;else delete globalThis.document;}
  assert.equal(result.localName,"math");
  assert.deepEqual(result.attrs,{lang:"de",display:"block"});
  assert.equal(result.children.length,1);
  return result.children[0];
}

test("a radical and a fraction nest without losing a base, an index or the root degree",()=>{
  const result=math(root(frac(pow(parens("x"),3),sub("a",2)),5));
  assert.deepEqual(result.shape,["mroot",["mfrac",
    ["msup",["mrow",["mo","("],["mi","x"],["mo",")"]],["mn","3"]],
    ["msub",["mi","a"],["mn","2"]]],["mn","5"]]);
  assert.deepEqual(math(root(7)).shape,["msqrt",["mn","7"]]);
});

test("a comma between two digits belongs to the decimal number, and an isolated slash stays a slash",()=>{
  const items=math("1,25x² + y/z").children.filter(n=>n.localName!=="mspace");
  assert.deepEqual(items.map(n=>n.shape),[["mn","1,25"],["msup",["mi","x"],["mn","2"]],
    ["mo","+"],["mi","y"],["mo","/"],["mi","z"]]);
  assert.deepEqual(math("DᵢDⱼ").shape,["mrow",["msub",["mi","D"],["mi","i"]],["msub",["mi","D"],["mi","j"]]]);
  assert.deepEqual(math("2⁻²").shape,["msup",["mn","2"],["mrow",["mo","−"],["mn","2"]]]);
  assert.deepEqual(math("x̄").shape,["mi","x̄"]);
  assert.deepEqual(math("±").shape,["mo","±"]);
  assert.deepEqual(math("cm²").shape,["msup",["mi","cm"],["mn","2"]]);
  assert.equal(math("f(x) = ?").text,"f(x)=?");
});

test("the two kinds of vertically stacked numbers stay distinguishable",()=>{
  const [left,,right]=math([{op:"choose",n:10,k:5},frac(10,5)]).children;
  assert.equal(left.children[1].attrs.linethickness,"0");
  assert.equal(left.children[1].attrs["aria-label"],"Binomialkoeffizient 10 über 5");
  assert.equal(left.text,"(105)");
  assert.deepEqual(right.shape,["mfrac",["mn","10"],["mn","5"]]);
  assert.equal(right.attrs.linethickness,undefined);
});

test("limits of integration and summation keep mathematical reading order",()=>{
  const result=math(integral(3,1,"u","u"));
  assert.deepEqual(result.children[0].shape,["msubsup",["mo","∫"],["mn","3"],["mn","1"]]);
  assert.equal(result.text,"∫31udu");
  assert.equal(result.children.at(-1).children[0].attrs.mathvariant,"normal");
  const sum=math({op:"sum",lo:"k = 1",hi:"n",body:pow("k",2)});
  assert.equal(sum.children[0].localName,"munderover");
  assert.equal(sum.children[0].text,"∑k=1n");
  assert.deepEqual(sum.children.at(-1).shape,["msup",["mi","k"],["mn","2"]]);
  const bounds=math(evaluateAt("a","b","F(t)"));
  assert.equal(bounds.localName,"msubsup");
  assert.equal(bounds.text,"[F(t)]ab");
});

test("the augmentation rule stays at the correct column in every row",()=>{
  const [,table]=math(matrix([[1,2,"r"],[3,4,"s"]],{bar:2})).children;
  assert.equal(table.localName,"mtable");
  assert.deepEqual(table.children.map(r=>r.text),["12r","34s"]);
  for(const r of table.children){
    assert.equal(r.localName,"mtr");
    assert.deepEqual(r.children.map(c=>c.attrs.class),[undefined,undefined,"matrix-divider"]);
  }
});

test("words and symbols are inserted as text, never as markup",()=>{
  const result=math("Höhenfaktor <A> = 4");
  assert.equal(result.children[0].localName,"mtext");
  assert.equal(result.text,"Höhenfaktor<A>=4");
  assert.deepEqual(math("<script>").shape,["mrow",["mo","<"],["mtext","script"],["mo",">"]]);
});
