import test from "node:test";
import assert from "node:assert/strict";
import { formulaLines,formulaChoices,formulaName,formulaNote,formulaPart,formulaTree,formulaPick } from "../models/formula-tree.js";
import { formulaBlock } from "../view/formula-areas.js";
import { formulaAreas } from "../view/formula-scan.js";
import { frac,parens,root,sub,pow,notation,tint } from "../view/notation.js";
import { arrayMath,matrix,col } from "../view/array-math.js";
import { integral,evaluateAt,integralLine } from "../view/integral.js";
import { sumSign } from "../view/sum.js";
import { binomialIdentity } from "../view/binomial.js";
import { arrange,morph,fraction } from "../view/algebra.js";
import { group } from "../view/draw.js";

const paper={ink:"#1a3e45",other:"#823915"};
// Narrow drawing harness. The real browser tour also checks CSS sizes,
// differential indices, the host and the browser's accessibility tree.
function context(){
  const stack=[],letters=[];
  const id={a:1,b:0,c:0,d:1,e:0,f:0};
  let m=id;
  const point=(x,y)=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f];
  return {letters,globalAlpha:1,
    getTransform:()=>({...m,inverse:()=>({multiply:x=>x})}),
    save(){stack.push({m,alpha:this.globalAlpha,font:this.font});},
    restore(){const item=stack.pop();m=item.m;this.globalAlpha=item.alpha;this.font=item.font;},
    translate(x,y){const [e,f]=point(x,y);m={...m,e,f};},
    scale(u,v){m={...m,a:m.a*u,b:m.b*u,c:m.c*v,d:m.d*v};},
    rotate(r){
      const {a,b,c,d}=m,x=Math.cos(r),y=Math.sin(r);
      m={...m,a:a*x+c*y,b:b*x+d*y,c:c*x-a*y,d:d*x-b*y};
    },
    measureText(text){return {width:Number.parseFloat(this.font.split(" ")[1])*.57*String(text).length};},
    fillText(text,x,y){letters.push([text,point(x,y)]);},
    beginPath(){},setLineDash(){},moveTo(){},lineTo(){},stroke(){},bezierCurveTo(){},closePath(){},fill(){},ellipse(){}
  };
}
const center=({area:{box:[x,y,w,h]}})=>[x+w/2,y+h/2];
const names=node=>formulaChoices(node).map(formulaName);

test("reading a nested radical follows the drawing, including a reflected and rotated sheet",()=>{
  const item=tint(frac(root(pow(parens("x + 1"),5),3),sub("a",2)),paper.other);
  for(const sx of [-.6,1])for(let n=0;n<73;n++){
    const ctx=context();
    const [line]=formulaLines(formulaAreas(ctx,()=>{
      group(ctx,{x:380,y:200,angle:Math.PI*2*n/73,sx,sy:.84},()=>{
        notation(ctx,paper,item,0,0,{size:35});
      });
    }));
    assert.equal(line.kind,"fraction");
    assert.deepEqual(names(line),["Zähler","Nenner"]);
    assert.deepEqual(names(line.children[0]),["Radikand","Wurzelexponent"]);
    assert.deepEqual(names(formulaPart(line,[0,0])),["Basis","Exponent"]);
    assert.deepEqual(names(line.children[1]),["Grundzeichen","Index"]);
    const selected=[["x + 1",[0,0,0,0]],[5,[0,0,1]],[3,[0,1]],["a",[1,0]],[2,[1,1]]];
    for(const [text,path] of selected){
      const value=formulaPart(line,path);
      const [,point]=ctx.letters.find(v=>v[0]===String(text));
      const [x,y]=center(value);
      assert.ok(Math.hypot(x-point[0],y-point[1])<1e-8);
      assert.deepEqual(formulaPick([line],point),{line:0,path});
    }
    assert.equal(formulaPick([line],[1,1],4),undefined);
    assert.deepEqual(formulaPick([line],[1,1],Infinity),{line:0,path:[]});
    assert.throws(()=>formulaPart(line,[0,.5]),RangeError);
  }
});

test("limits of an integral and an evaluation keep their order even when decreasing",()=>{
  const ctx=context();
  const expression=[integral(3,1,"u","u"),"=",evaluateAt(3,1,frac(pow("u",2),2))];
  const [whole]=formulaLines(formulaAreas(ctx,()=>integralLine(ctx,paper,expression)));
  assert.deepEqual(names(whole),["Integral","Auswertung"]);
  const [left,right]=formulaChoices(whole);
  assert.deepEqual(names(left),["Untere Grenze","Obere Grenze","Integrand","Differenzial"]);
  assert.deepEqual(names(right),["Untere Grenze","Obere Grenze","Klammerinhalt"]);
  for(const item of [left,right]){
    const [lo,hi]=item.children;
    assert.equal(lo.node,3);
    assert.equal(hi.node,1);
    assert.ok(center(lo)[1]>center(hi)[1]);
    assert.deepEqual(formulaPick([whole],center(lo)).path,lo.path);
    assert.match(formulaNote(hi,item),/Vorzeichen/);
  }
  assert.equal(left.children[3].node,"du");
  assert.deepEqual(names(right.children[2]),["Zähler","Nenner"]);
});

test("a value after an equality is outside the summand, including inner equalities",()=>{
  const ctx=context(),draw=(body,result)=>formulaLines(formulaAreas(ctx,()=>{
    sumSign(ctx,paper,"x = 0",2,body,380,212,{result});
  }))[0];
  const expression=draw("x · P(X = x)","1,2");
  const [sign]=formulaChoices(expression);
  assert.deepEqual(names(sign),["Untere Grenze","Obere Grenze","Summand"]);
  assert.equal(sign.children[2].node,"x · P(X = x)");
  assert.equal(formulaPart(expression,[1,1]).node,"1,2");
  assert.ok(center(formulaPart(expression,[1,0]))[0]>center(sign.children[2])[0]);
  const nested=draw(pow("k",2),frac("n(n + 1)(2n + 1)",6));
  assert.deepEqual(names(nested),["Summe","Bruch"]);
  assert.deepEqual(formulaChoices(nested)[1].path,[1,1]);
  assert.equal(draw("x").kind,"sum");
});

test("choose two objects and divide two integers are distinct operations",()=>{
  const ctx=context();
  const [whole]=formulaLines(formulaAreas(ctx,()=>binomialIdentity(ctx,paper,380,190,6,2,frac("6 · 5",2))));
  assert.deepEqual(names(whole),["Binomialkoeffizient","Bruch"]);
  const [left,right]=formulaChoices(whole);
  assert.deepEqual(names(left),["Obere Zahl","Untere Zahl"]);
  assert.deepEqual(names(right),["Zähler","Nenner"]);
  assert.deepEqual(formulaPick([whole],center(left.children[1])),{line:0,path:[0,1]});
  assert.deepEqual(formulaPick([whole],center(right.children[0])),{line:0,path:[1,1,0]});
  assert.match(formulaNote(left),/Reihenfolge/);
  assert.match(formulaNote(right),/Division/);
});

test("matrix and vector retain each position and the dividing column",()=>{
  const ctx=context();
  const [line]=formulaLines(formulaAreas(ctx,()=>arrayMath(ctx,paper,[
    matrix([[1,0,frac(2,3)],[0,1,4]],{bar:2}),"→",col([frac(2,3),4])
  ],380,205)));
  assert.deepEqual(names(line),["Matrix","Spaltenvektor"]);
  const [a,b]=formulaChoices(line);
  assert.equal(a.node.bar,2);
  assert.deepEqual(names(a).filter((_,i)=>i>=4),["Zeile 2 · Spalte 2","Zeile 2 · Spalte 3"]);
  assert.deepEqual(names(b),["Zeile 1","Zeile 2"]);
  assert.ok(center(a.children[2])[0]>center(a.children[1])[0]);
  assert.ok(center(a.children[2])[1]<center(a.children[5])[1]);
  assert.deepEqual(formulaPick([line],center(a.children[2].children[1])).path,[0,2,1]);
});

test("indices of logarithms and limits have their own reading",()=>{
  for(const [tree,name,title] of [[sub("log",frac(1,2)),"Logarithmus","Logarithmusbasis"],
    [sub("lim","x → 0⁻"),"Grenzwert","Grenzübergang"],[sub("t",0),"Indexschreibweise","Index"]]){
    const item=formulaTree(tree);
    assert.equal(formulaName(item),name);
    assert.equal(names(item)[1],title);
    assert.ok(formulaNote(item));
  }
  assert.throws(()=>formulaTree({kind:"surprise"}),/Unbekannt/);
  assert.throws(()=>formulaTree(null),TypeError);
  assert.throws(()=>formulaTree([1,2],{children:[]}),/weichen/);
});

test("digits, ghost layers, unfinished algebra and clipped answers cannot become a reading",()=>{
  const ctx=context(),secondary=context();
  const draw=()=>notation(ctx,paper,frac(7,8),380,120);
  const old=arrange(ctx,[{id:"a",text:"x"},{id:"b",text:"="},{id:"c",text:"2"}],250,180);
  const next=arrange(ctx,[{id:"c",text:"2"},{id:"b",text:"="},{id:"a",text:"x"}],250,180);
  const areas=formulaAreas(ctx,()=>{
    notation(ctx,paper,7,120,73);
    notation(secondary,paper,frac(2,3),115,90);
    group(ctx,{opacity:.43},draw);
    group(ctx,{x:1200},draw);
    group(ctx,{sx:0},draw);
    notation(ctx,paper,["x","=",7],759,116);
    morph(ctx,old,next,.56,paper);
    assert.equal(formulaLines(formulaAreas(ctx,draw)).length,1);
    assert.throws(()=>formulaAreas(ctx,()=>{throw Error("aborted");}),/aborted/);
  });
  assert.equal(formulaLines(areas).length,0);
  assert.equal(formulaAreas(ctx,()=>{}).length,0);
  assert.throws(()=>formulaAreas(ctx,()=>formulaBlock(ctx,"?",4,5,6,7,()=>{throw Error("cancel");})),/cancel/);
  for(const [t,text] of [[0,"x=2"],[1,"2=x"]]){
    const [equation,f]=formulaLines(formulaAreas(ctx,()=>{
      morph(ctx,old,next,t,paper);fraction(ctx,6,9,425,200,paper);
    }));
    assert.equal(equation.node.join(""),text);
    assert.deepEqual(formulaPick([equation,f],center(f.children[0])),{line:1,path:[0]});
  }
});
