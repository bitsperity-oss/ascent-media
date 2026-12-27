import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
export default nextCase(ctx=>worksheet(ctx,[{mistake:{rate:"6-t",when:0,stock:10,start:3,max:0,test:"c"},
  answer:{rate:"2(3-t)",when:3,stock:19,start:0,max:6,test:"a"}}]),
  {mistake:{t:1,volume:8,s:0,speed:-2,why:"never"},answer:{t:5,volume:24,s:5,speed:8,why:"edge"}});
