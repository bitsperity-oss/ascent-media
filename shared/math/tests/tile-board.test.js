import {test} from "node:test";
import assert from "node:assert/strict";
import {tileBoard,tileRows} from "../models/tile-board.js";
import {board,square,plan,letters,groups,example,trial,changes,old,dose,checkRepair,checkNew,
  repaired,design,revision,counters,tips,measure,sunPairs} from "../../../src/m06b12/tiles.js";

test("A single unit cannot be counted twice or transported to a smaller region",()=>{
  assert.throws(()=>tileBoard(27,4));
  assert.throws(()=>tileBoard(4,0));
  assert.throws(()=>board.points(["B5"]));
  assert.throws(()=>board.points(["A1","A1"]));
  assert.throws(()=>board.moves(old,example));
  assert.throws(()=>tileRows(board,plan,["S","W","B"]));
  assert.throws(()=>tileRows(board,plan.slice(1),letters));
  assert.equal(board.connected([]),false);
  assert.equal(board.connected(["F1","A2"]),false);
  assert.equal(board.connected(["C2","D3"]),false);
  assert.equal(board.shape(["A1","A2","B2","C2"]),board.shape(["F1","F2","F3","E3"]));
  assert.notEqual(board.shape(["A1","A2","B2","C2"]),board.shape(["B1","A2","B2","C2"]));
});

test("Every minimal two-tile repair works, regardless of which wave and leaf are traded",()=>{
  assert.deepEqual(groups.sizes,[6,7,7,4]);
  assert.ok(checkRepair({}));
  assert.equal(checkRepair({pins:example}),undefined);
  let count=0;
  for(const a of changes){
    assert.ok(checkRepair({pins:[a.id]}));
    for(const b of changes.filter(b=>b.i>a.i)){
      const pins=[b.id,a.id];
      const fair=[plan[a.i],plan[b.i]].sort().join("")==="LW";
      assert.equal(!checkRepair({pins}),fair);
      if(fair){
        count++;
        const {sizes,tiles}=tileRows(board,repaired(pins),letters);
        assert.deepEqual(sizes,[6,6,6,6]);
        assert.equal(new Set(tiles.map(t=>t.row*6+t.col)).size,24);
        assert.deepEqual(revision({values:{pins},show:true}),pins);
      }
    }
  }
  assert.equal(count,49);
  assert.ok(checkRepair({pins:["F1","A4","C3"]}));
  assert.deepEqual(revision({values:{},show:true}),example);
});

// Use a separate adjacency test on flat indices and a rectangle from
// bounding coordinates. The accepted layouts are never stored as assets.
test("All 134596 choices of six positions give 1204 connected, non-matching quarters",()=>{
  let total=0,matches=0,kept=0;
  const forms=new Set();
  assert.ok(checkNew({}));
  assert.ok(checkNew({pins:["A1","A2","A3","A4"]}));
  assert.equal(checkNew({pins:trial}),undefined);
  assert.deepEqual(design({values:{},show:true}),trial);
  function visit(indices,start){
    if(indices.length<dose){
      for(let j=start;j<=24+indices.length-dose;j++)visit([...indices,j],j+1);
      return;
    }
    total++;
    const reached=new Set([indices[0]]);
    for(const j of reached){
      for(const k of [j-6,j+6,...(j%6?[j-1]:[]),...(j%6<5?[j+1]:[])])
        if(indices.includes(k))reached.add(k);
    }
    const pins=indices.map(i=>board.cells[i].id);
    const valid=!checkNew({pins});
    if(reached.size<dose){assert.equal(valid,false);return;}
    const x=indices.map(j=>j%6),y=indices.map(j=>Math.floor(j/6));
    const extent=v=>Math.max(...v)-Math.min(...v)+1;
    const rect=[extent(x),extent(y)].sort().join("x")==="2x3";
    const shape=board.shape(pins);
    forms.add(shape);
    assert.equal(valid,!rect);
    if(rect){matches++;return;}
    kept++;
    const swaps=board.moves(pins,old);
    assert.deepEqual(swaps.map(r=>r.from.id),pins);
    assert.deepEqual(swaps.map(r=>r.to.id).sort(),old.slice().sort());
    for(const r of swaps)if(old.includes(r.from.id))assert.equal(r.to,r.from);
    assert.deepEqual(design({values:{pins},show:true}),pins);
  }
  visit([],0);
  assert.deepEqual([total,matches,kept,forms.size],[134596,22,1204,35]);
});

test("The two 4-by-4 panels have the same area share but different object shares",()=>{
  assert.deepEqual(measure(counters),{count:13,bright:1,area:32,gold:8});
  assert.deepEqual(measure(tips),{count:20,bright:6,area:32,gold:8});
  for(const [a,b] of sunPairs){
    const [u,v]=square.points([a,b]);
    assert.deepEqual([u.x+v.x,u.y+v.y],[3,3]);
  }
});
