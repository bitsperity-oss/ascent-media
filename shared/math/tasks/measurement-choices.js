// A student may compare an example and a personal measurement. Preserve
// a separate draft for radio buttons and checkboxes, just as the row
// editor already does for numerical answers.
export function withMeasurementChoices(widget,key="sheet"){
  return context=>{
    const {ui,update,record}=context;
    const panel=ui.content.querySelector(".workpad:not([hidden])");
    return widget({...context,update(name,data){
      if(name===key&&data.own!==(record.values[key]?.own??false)){
        const choices=[...panel.querySelectorAll(".field .option input")];
        const otherChoices=choices.map(node=>node.checked);
        choices.forEach((node,i)=>{node.checked=data.otherChoices?.[i]??false;});
        data={...data,otherChoices};
      }
      update(name,data);
    }});
  };
}
