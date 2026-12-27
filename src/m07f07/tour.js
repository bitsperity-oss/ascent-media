import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
 {answer:{verdict:"no",why:"Die Zahlen mit der Mitte n ergeben 3n. 100 hat beim Teilen durch 3 Rest 1."},self:true},
 {mistake:{sum:"a",middle:"-32",reason:"odd"},answer:{sum:"a",middle:"−32",reason:"multiple"}}
]);
