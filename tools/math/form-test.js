export function submit(inputs){
  const form=document.querySelector(".warm-form");
  for(const [id,value] of inputs){
    const choices=Array.from(form.querySelectorAll("[name=warm-"+id+"]"));
    if(!choices.length)throw Error(id);
    if(choices[0].type==="text"){
      choices[0].value=value;choices[0].dispatchEvent(new Event("input",{bubbles:true}));
    }else{
      for(const field of choices){
        const selected=[value].flat().includes(field.value);
        if(selected!==field.checked&&(selected||field.type==="checkbox"))field.click();
      }
    }
  }
  form.requestSubmit();
}

export function layout(){
  const issue=[];
  const root=document.querySelector(".primer");
  const controls=root.querySelectorAll("button,input,legend,a,.option span,h3,p,h4,canvas,.warm-mark");
  for(const element of controls){
    const box=element.getBoundingClientRect();
    if(box.width===0||box.height===0)continue;
    if(box.left<-.5||box.right>innerWidth+.5)issue.push(element.outerHTML.slice(0,136));
    if(["P","H3","H4","LEGEND","SPAN","BUTTON","A"].includes(element.tagName)&&
      element.scrollWidth-element.clientWidth>1&&!element.classList.contains("warm-live"))issue.push(element.innerText);
  }
  if(document.documentElement.scrollWidth>innerWidth)issue.push("Seitenbreite "+document.documentElement.scrollWidth);
  return issue;
}
