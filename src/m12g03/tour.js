import { worksheet,proceed } from "../../tools/math/worksheet.js";
export default async function tour(context){
  await worksheet(context,[
  {
    "mistake": {
      "parts": "2|2|4",
      "dot": 8,
      "test": "image"
    },
    "answer": {
      "parts": "2|2|-4",
      "dot": 0,
      "test": "right"
    }
  }]);
  const {frame,page,snap,assert}=context;
  await page.emulateMedia({reducedMotion:"reduce"});
  const figure=frame.locator(".illustration canvas");
  await figure.scrollIntoViewIfNeeded();
  assert.match(await figure.getAttribute("aria-label"),/rechten Winkel/);
  await snap("lot");
  await page.emulateMedia({reducedMotion:"no-preference"});
  await proceed(frame);
  await worksheet(context,[{
    "mistake": {
      "norm": 9,
      "vertical": 2,
      "cos": "2/9"
    },
    "answer": {
      "norm": 3,
      "vertical": 2,
      "cos": "2/3"
    }
  },
  {
    "mistake": {
      "up": "41,81",
      "down": "48,19"
    },
    "answer": {
      "up": "acos(2/3)",
      "down": "131,81"
    }
  }
  ]);
}
