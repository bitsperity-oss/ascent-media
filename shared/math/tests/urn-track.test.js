import test from "node:test";
import assert from "node:assert/strict";
import { urn } from "../models/urn.js";
import { urnTrack } from "../models/urn-track.js";

test("Every frame conserves each colour, clears the heading and avoids the other record",()=>{
  for(const replace of [false,true]){
    const tree=urn({R:2,W:1},2,{replace});
    for(const node of tree.nodes){
      const track=urnTrack(tree,node.path);
      const end=track.at(track.duration);
      assert.equal(end.entries.length,replace?node.path.length:0);
      assert.deepEqual((replace?end.entries:end.balls).map(b=>b.colour),node.path);
      assert.deepEqual(end.bag,node.bag);
      assert.deepEqual(end,track.at(10));
      for(let i=0;i<=2000;i++){
        const frame=track.at(i/1000);
        const inventory={...frame.bag};
        for(const b of frame.balls){
          const [x,y]=b.point,r=b.radius*(1+b.lift*.12);
          inventory[b.colour]++;
          assert.ok(Math.hypot(Math.max(0,391-x),Math.max(0,y-54))>r+4);
          assert.ok(x-r>0&&x+r<760&&y-r>0&&y+r<308);
          for(const other of frame.balls){
            if(other!==b)assert.ok(Math.hypot(x-other.point[0],y-other.point[1])>r+track.slot);
          }
          for(const entry of frame.entries){
            assert.ok(Math.hypot(x-entry.point[0],y-entry.point[1])>r+track.slot);
          }
        }
        assert.deepEqual(inventory,tree.root.bag);
        assert.equal(frame.done,i/1000>=track.duration);
      }
    }
  }
});
test("A replay reconstructs the recorded draws and rejects impossible paths",()=>{
  const tree=urn({R:2,W:1});
  assert.throws(()=>urnTrack(tree,["W","W"]),RangeError);
  assert.throws(()=>urnTrack(tree,["R","W","R"]),RangeError);
  assert.throws(()=>urnTrack(tree,[],{places:[[1,2]]}),RangeError);
  const track=urnTrack(tree,["W"]);
  const start=track.at(0),later=track.at(1);
  assert.deepEqual(later.bag,{R:2,W:0});
  assert.deepEqual(track.at(-1),start);
  assert.throws(()=>track.at(NaN),RangeError);
});
