const prompt = require("prompt-sync")()

console.log("Calculating the area of a circle: \n")


function calcArea(radius, pi){
    const radius = parseFloat(prompt("Enter the radius for the circle: \n"));

     const pi = 3.14;

    if(radius < 0){
        return console.log("Radius can't be a negative number!!")
    }
    else{
         const area = (pi * radius * radius)
    }
}

// console.log("The radius of the circle is :", radius)
// console.log("The pi for the circle is: ", pi)
// console.log()

calcArea()