import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {mistake:{e:"0|1",u:"1,5|−2",v:"3/2|-2",image:"0|-2",claim:"x"},
    answer:{e:"0|0",u:"1,5|−2",v:"3/2|1",image:"(3/2|0)",claim:"y"}}
]),{mistake:{both:"2|3",w:"0|0",range:"all"},answer:{both:"(5|5)",w:"2/3|−4/6",range:"diag"}});
