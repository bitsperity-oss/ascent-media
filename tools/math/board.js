export async function draw(frame,...steps){
  const board=frame.locator(".board");
  for(const [op,x,y] of steps){
    await board.locator(".board-tools select").selectOption(op);
    const args=board.locator(".board-input select");
    await args.first().selectOption(String(x));
    if(y!=null)await args.nth(1).selectOption(String(y));
    await board.locator("button.primary").click();
  }
}
export async function viewDrawing({page,frame,snap},name){
  await page.emulateMedia({reducedMotion:"reduce"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await page.waitForTimeout(100);
  await snap(name);
}
