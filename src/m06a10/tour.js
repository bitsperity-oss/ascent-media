import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"border":9,"all":25},"mistake":{"border":10,"all":26}},
  {"answer":{"eight":64,"nine":81},"mistake":{"eight":64,"nine":80}},
  {"answer":{"add":25,"new":169},"mistake":{"add":26,"new":170}},
  {"answer":{"last":400,"previous":361},"mistake":{"last":40,"previous":359}},
  {"answer":{"low":324,"high":361,"verdict":"gap"},"mistake":{"low":324,"high":361,"verdict":"fits"}}
]);
