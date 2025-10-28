let calculatorMainScreen=document.querySelector("#simpleCalculator .main-screen")

let controlUnit=document.querySelector("#simpleCalculator .control-input-unit")

let btns=document.querySelectorAll("#simpleCalculator .control-input-unit > section")

let screenResult=document.querySelector("#simpleCalculator .main-screen .main-screen-result")

let operationsBar=document.querySelector("#simpleCalculator .main-screen .operations")


function createTextBlock(textInput){
    let text=document.createTextNode(textInput);
    return text;
}
function actionWithNum(el){
    let newNum=document.createTextNode(el.innerHTML)
    operationsBar.append(newNum);
}
function actionWithOperation(el){
    if(el.classList.contains("clear")){
        operationsBar.textContent="";  
        screenResult.textContent="";
        screenResult.append(createTextBlock("0"));
    }else if(el.classList.contains("divide")){
        operationsBar.append(createTextBlock("/"));
    }else if(el.classList.contains("mul")){
        operationsBar.append(createTextBlock("*"))
    }else if(el.classList.contains("backspace")){
        let shiftedText=operationsBar.textContent;
        shiftedText=shiftedText.slice(0,-1);
        operationsBar.textContent="";
        operationsBar.append(createTextBlock(shiftedText));
    }else if(el.classList.contains("minus")){
        operationsBar.append(createTextBlock("-"))
    }
    else if(el.classList.contains("plus")){
        operationsBar.append(createTextBlock("+"));
    }
    else if(el.classList.contains("percent")){
        operationsBar.append(createTextBlock("%"));
    }else if(el.classList.contains("equal")){
      try{
        let testPercent=operationsBar.textContent;
        mathStatement=eval(operationsBar.textContent)
        operationsBar.textContent="";
        screenResult.textContent="";
        screenResult.append(createTextBlock(mathStatement));

    }
    catch (error){
         operationsBar.textContent="";
         screenResult.textContent="";
         screenResult.append(createTextBlock("Error!"))
         }
    }
}

btns.forEach(function(el){
    el.addEventListener("click",()=>{
        if(el.classList.contains("num")){
        actionWithNum(el);
        }else if(el.classList.contains("opr")){
           actionWithOperation(el);
        }
    })
})



