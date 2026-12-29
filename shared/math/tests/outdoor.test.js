import {test} from "node:test";
import assert from "node:assert/strict";
import {mosaic,tiles,basins} from "../../../tools/math/heft/mosaic.js";
import {board,plan,trial,old,letters,checkNew,checkRepair,initial}
  from "../../../src/m06b12/tiles.js";

test("Tiles are physically interchangeable with each basin and match the repair task",()=>{
  const units=svg=>svg.match(/width="18" height="18"/g).length;
  assert.equal(units(tiles()),24);
  assert.ok(tiles().includes(initial));
  assert.equal(units(basins()),12+16);
  assert.ok(basins().includes('width="36" height="36"'));
  assert.deepEqual(letters.map(k=>[...plan].filter(l=>l===k).length),[6,7,7,4]);
  const perimeter=ids=>board.points(ids).reduce((total,a)=>total+4-
    board.points(ids).filter(b=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y)===1).length,0);
  assert.deepEqual([perimeter(old),perimeter(trial)],[10,14]);
  assert.ok(!checkNew({pins:trial}));
  assert.ok(!checkRepair({pins:["D3","F3"]}));
  let count=0;
  for(const a of board.cells)for(const b of board.cells){
    if(a.i<b.i&&!checkRepair({pins:[a.id,b.id]}))count++;
  }
  assert.equal(count,49);
  assert.equal(mosaic.first.id,"brunnen");
});
