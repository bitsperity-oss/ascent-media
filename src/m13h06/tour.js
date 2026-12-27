import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {mistake:{one:"0|-1",unit:"1|0",real:"y",imag:"-x",move:"right",twice:"same"},
    answer:{one:"(0|1)",unit:"-1|0",real:"0-y",imag:"x",move:"left",twice:"opposite"}}
]),{mistake:{image:"2|3",move:"same",undo:"0|-1"},answer:{image:"(-2|-3)",move:"back",undo:"0|1"}});
