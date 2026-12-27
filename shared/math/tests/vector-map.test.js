import test from "node:test";
import assert from "node:assert/strict";
import { vectorMap,planarColumns } from "../models/vector-map.js";
import { matrixProduct,transposed } from "../models/rational-matrix.js";
import { complexAction } from "../models/complex-action.js";
import { tableShadow } from "../models/wire-house.js";

const strings=v=>v.map(String);
test("The columns give the image of a basis and determine every combination",()=>{
  const T=planarColumns([1,1],[1,-1]);
  assert.ok(T.det.equals(-2));assert.equal(T.rank,2);
  assert.deepEqual(strings(T.coordinates([5,1])),["3","2"]);
  assert.deepEqual(T.parts([3,2]).map(strings),[["3","3"],["2","-2"]]);
  assert.deepEqual(T.frame(0).apply([3,2]),[3,2]);
  assert.deepEqual(T.frame(1).apply([3,2]),[5,1]);
  for(const a of [-3,1,2])for(const b of [0,1,-1]){
    const map=planarColumns([a,b],[-b,a]);
    const v=[3,-5],z=complexAction([a,b]);
    assert.deepEqual(map.apply(v).map(q=>q.number()),z.apply(v));
    assert.deepEqual(map.frame().apply(v),z.apply(v));
  }
  assert.throws(()=>T.coordinates([2]));assert.throws(()=>T.frame(2));
});
test("A tabletop projection is onto the plane but never injective",()=>{
  const P=vectorMap([[1,0,0],[0,1,0]]);
  assert.ok(P.surjective&&!P.injective);
  assert.deepEqual(P.kernel.map(strings),[["0","0","1"]]);
  for(const z of [-3,0,.5,7]){
    const v=[2,1,z];
    assert.deepEqual(P.apply(v).map(x=>x.number()),tableShadow(v).slice(0,2));
    assert.deepEqual(strings(P.preimage([2,1]).origin),["2","1","0"]);
  }
});
test("The same kernel translates all nonempty fibres. A contradicting target stays empty.",()=>{
  const T=planarColumns([1,2],[2,4]);
  assert.deepEqual(T.image.map(strings),[["1","2"]]);
  assert.deepEqual(T.kernel.map(strings),[["-2","1"]]);
  assert.equal(T.preimage([3,6]).kind,"family");
  assert.deepEqual(strings(T.preimage([3,6]).origin),["3","0"]);
  assert.equal(T.preimage([3,5]).kind,"empty");
  assert.throws(()=>T.coordinates([3,6]));
  for(const t of [-5,.25,0,3])assert.deepEqual(strings(T.apply([3-2*t,t])),["3","6"]);
});
test("Rank and nullity including zero maps and free leading columns",()=>{
  for(const A of [[[0]],[[1],[2],[3]],[[0,1,0,1],[0,0,0,2]],[[0,0],[0,0]],[[2,1],[3,4]],
    [[0,"2/3"],[0,"-3/7"]],[[1,1],[1,"1+1/100000000000000000"]]]){
    const T=vectorMap(A);
    assert.equal(T.rank+T.nullity,T.domain);
    assert.equal(T.image.length,T.rank);
    if(T.kernel.length){
      const product=matrixProduct(T.A,transposed(T.kernel));
      assert.ok(product.flat().every(q=>q.equals(0)));
    }
    assert.equal(T.invertible,T.injective&&T.surjective);
    assert.throws(()=>T.apply([]));
  }
  assert.equal(vectorMap([[1,1],[1,"1+1/100000000000000000"]]).rank,2);
});
