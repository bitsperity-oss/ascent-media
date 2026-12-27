import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
export default nextCase(ctx=>worksheet(ctx,[{mistake:{v:"−2|−3|−6",d:49,move:"turn"},answer:{v:"2|3|6",d:"√49",move:"same"}}]),
 {mistake:{back:"2|-2|-1",length:9,action:"one"},answer:{back:"-2|2|1",length:"3",action:"all"}});
