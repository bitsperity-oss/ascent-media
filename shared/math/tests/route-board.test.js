import test from "node:test";
import assert from "node:assert/strict";
import { routeBoard } from "../../../tools/math/route-board.js";
import { gridRoute } from "../core/grid-route.js";

test("the editable route always keeps one stone per slot and exports the same permutation",()=>{
  for(let w=2;w<=7;w++)for(let h=1;h<=4;h++){
    const board=routeBoard(w,h),n=w*h;
    const ids=board.names.map((_,i)=>i);
    assert.deepEqual(ids.map(board.target),ids.toReversed());
    board.exchange(0,1);
    board.exchange(n-1,n-1);
    assert.equal(board.target(n-1),n-1);
    assert.equal(new Set(ids.map(board.target)).size,n);
    const [a,b]=board.snippet().split("\n").slice(1,3).map(line=>JSON.parse(line.split(" = ")[1].slice(0,-1)));
    assert.equal(gridRoute(a,b).rounds,board.duration);
    for(const i of ids)assert.deepEqual(a[board.target(i)],b[i]);
    board.reset(false);
    assert.equal(board.duration,0);
    assert.deepEqual(ids.map(board.target),ids);
    assert.throws(()=>board.exchange(0,n),RangeError);
  }
});
