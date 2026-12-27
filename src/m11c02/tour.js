export default async function({jump,snap,frame,assert}){
  for(const [t,name,pattern] of [[138,"sekante",/Halb/],[254,"tangente",/Tangente/],[264,"ableitung",/Ableitung/],[274,"ort",/42 Zentimeter/]]){
    await jump(t);
    assert.match(await frame.locator(".caption").innerText(),pattern);
    await snap(name);
  }
  await jump(139);
}
