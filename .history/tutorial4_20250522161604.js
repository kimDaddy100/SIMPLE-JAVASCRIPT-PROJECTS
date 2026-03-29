const prompt = require("prompt-sync")()

console.log("Calculating the area of a circle: ")
const radius = parseFloat(prompt("\nEnter the radius of the circle: "))
const pi  = 3.14

const area = ParseFloat(pi * radius * radius)
console.log("\nThe area of the circle is : ", area)
// function calcArea(){
//     const radius = parseFloat(prompt("Enter the radius the circle: \n"))
//     const pi = 3.14

//     if(radius < 0){
//         return console.log("Radius can't be a negative number!!")
//     }
//     else{
//          const area = (pi * radius * radius)
//         return area
//     }
// }

// console.log("The radius of the circle is :", radius)
// console.log("The pi for the circle is: ", pi)
// console.log()

// calcArea()