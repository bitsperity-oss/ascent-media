document.querySelector(".printbar button").addEventListener("click",async()=>{
  await document.fonts.ready;
  window.print();
});
