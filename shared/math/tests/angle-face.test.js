import test from "node:test";
import assert from "node:assert/strict";
import { angleKind } from "../view/angle-face.js";

test("Grenzen der Winkelarten einschließlich gleicher Endlage bei verschiedener Drehung",()=>{
  for(const [d,title] of [[0,"Nullwinkel"],[.1,"spitzer Winkel"],[89.99,"spitzer Winkel"],
    [90,"rechter Winkel"],[90.01,"stumpfer Winkel"],[179.99,"stumpfer Winkel"],
    [180,"gestreckter Winkel"],[180.1,"überstumpfer Winkel"],[359.999,"überstumpfer Winkel"],[360,"Vollwinkel"]])
    assert.equal(angleKind(d),title);
  for(const d of [NaN,-.1,360.1])assert.throws(()=>angleKind(d),RangeError);
});
