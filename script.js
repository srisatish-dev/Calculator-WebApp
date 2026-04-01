let pre_value = document.getElementById("pre-value");
let input = document.getElementById("input");
let expression = "";
const AllowedCharacter = new Set(["0","1","2","3","4","5","6","7","8","9","0","+","-","*","/","00","^"])
let check = 0;
// const math = require('mathjs');
function ClearAll(){
    input.value = "";
    pre_value.textContent = "";
    expression="";
}
document.addEventListener("keydown",(event)=>{
    if (check===0 && ["/","*","+","00","^"].includes(event.key)){
        return 0;  
    }
    else{
        check+=1;
    
    if (AllowedCharacter.has(event.key)){
        AppendChar(`${event.key}`)
    }
    if (event.key=="Backspace"){
        AppendChar("<");
        console.log(event.key)
    
}
    if (event.key=="Enter"){
        Evaluate();
        // console.log(event.key)
    
}
}})
function AppendChar(char){
    if (check===0 && ["/","*","+","00","^"].includes(char)){
        return 0;
        
    }
    else{
        check+=1;
    }
   
    if (["/","*","+","-","00","^"].includes(char)){
        if(["/","*","+","-","00","^"].includes(input.value.charAt(input.value.length-1))){
           input.value = input.value.slice(0,input.value.length -1)+`${char}`;
        expression = expression.slice(0,expression.length -1)+`${char}`;
    
        }
        else{
            if (char=="<"){
        input.value = input.value.slice(0,input.value.length -1);
        expression = expression.slice(0,expression.length -1);
    }
    else{
    input.value+=char;
    expression+= char;
    }
        }
    }
    else{
        if (char=="<"){
        input.value = input.value.slice(0,input.value.length -1);
        expression = expression.slice(0,expression.length -1);
    }
    else{
    input.value+=char;
    expression+= char;
    }
    }
    input.scrollLeft = input.scrollWidth;
}
function Evaluate(){
    console.log(expression)
    let result = eval(expression);
    expression= result;
    pre_value.textContent = expression;
    input.value = result;
    // expression = ""
}