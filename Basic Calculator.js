const prompt = require("prompt-sync")()

function getNumber(numberString){
    while(true){
        const number = parseFloat(prompt(" Enter Number " +  numberString + " : "))
        if (isNaN(number)){
            console.log("Invalid Input")
        } else {
            return number
        }
    }
}
const Num1 = getNumber('One');
const Num2 = getNumber('Two');
/*while(true){
    Num1 = parseFloat(prompt("Enter Number 1: "))
    if (isNaN (Num1)) { 
        console.log("Invalid Input")
    } else {
        break
    }
}
while(true){
    Num2 = parseFloat(prompt("Enter Number 2: "))
    if (isNaN (Num2)) { 
        console.log("Invalid Input")
    } else {
        break
    }
}
    */
const operator = prompt("Enter sign: ")

let result;
let valid = true;
switch(operator){
    case "+":
        result = Num1 + Num2
        break;

    case "-":
        result = Num1 - Num2
        break;

    case "*":
        result = Num1 * Num2
        break;

    case "/":
        if (Num2 === 0){
            valid = false
            console.log("Zero division error.")
        }
        result = Num1 / Num2
        break;

    default:
        console.log("Invalid")
        valid = false;
        break
} 
if (valid)
    console.log(Num1, operator, Num2, "=", result)
