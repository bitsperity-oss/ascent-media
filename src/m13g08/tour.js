import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {mistake:{above:"1/32",two:"1/32",test:"both",timing:"after"},
    answer:{above:"(1/2)^5",two:"1/16",test:"a",timing:"before"}}
]),{mistake:{other:3,both:"1/64",decision:"keep"},answer:{other:6,both:"2/64",decision:"yes"}});
