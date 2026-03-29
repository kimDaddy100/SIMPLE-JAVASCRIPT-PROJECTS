const prompt = require("prompt-sync")()

console.log("Calculating the area of a circle:\n ")

const radius = prompt("Enter the radius for the circle:\n ")
const pi = 3.14

function calcArea(radius, pi){
    let area = pi * radius * radius
}
 
calcArea()
console.log("The area of the circle is:\n ", calcArea)