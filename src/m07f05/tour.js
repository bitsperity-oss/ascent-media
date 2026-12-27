import { worksheet,attempt } from "../../tools/math/worksheet.js";
export default async function(context){
  await worksheet(context,[
  {
    "mistake": {
      "rule": "3x+3"
    },
    "answer": {
      "rule": "6+3x"
    }
  },
  {
    "mistake": {
      "value": "34+6"
    },
    "answer": {
      "value": "18"
    }
  },
  {
    "mistake": {
      "x": "4",
      "probe": "21"
    },
    "answer": {
      "x": "5",
      "probe": "2(5+3)+5"
    }
  }
  ]);
  const {frame,assert}=context;
  const panel=frame.locator(".workpad:visible");
  await panel.locator('[name$="-x"]').fill("4");
  assert.equal(await panel.locator("[data-check=ok]").count(),0);
  await attempt(frame,{x:5,probe:"3*5+6"});
  assert.match(await panel.locator(".result").innerText(),/gezeigt/);
}
