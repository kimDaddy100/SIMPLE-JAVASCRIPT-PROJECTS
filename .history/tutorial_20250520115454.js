/*console.log("Hello World")
console.log("This is my first javascript page")

operators like ===, ==, !=, !==, >, <, >=, <=
&& - and
|| - or
!  - not 

true && true = true             false || true = true             
false && true = false           true || false = true
false && false = false          true || true = true
                                false || false = false

const prompt = require("prompt-sync")() // This is how we collect user input in javascript by first typing  the command "npm install prompt-sync" in your terminal
const name = prompt("What is your name ")
console.log("Hello" , name , "Thanks for writing your first Javascript page")*/

const prompt = require("prompt-sync")()
const name = prompt("What is your name? ")
console.log("Hello" ,name, "Welcome to  our Adventure  game")

const play_game = prompt("Do you want to play the game? ")

if(play_game.toLowerCase() === 'yes'){
    console.log("Let's play the game")
    // Game Logic
    const leftOrRight = prompt("You enter a maze, do you want to go left or right? ")
    if( leftOrRight === "left"){
        console.log("You go left and see a bridge...")
        const cross = prompt("Do you wanna cross the bridge? ")
        if(cross === "yes"){
            console.log("You have crossed the bridge")
            const crossed_bridge = prompt("Do you wanna walk to the park? ")
            if (crossed_bridge === "yes"){
                console.log(" You are walking to the park, and your are ambushed by Robbers. Do you wanna fight the Robbers or Run like Hell? ")
                const fight_robbers = prompt("Do you wanna start fighting? ")
                if(fight_robbers === "yes"){
                    console.log("Unfortunately, you are defeated, GAME OVER")
                }
                else {
                    console.log("Running until, they stop chasing you.")
                }
            }
            else{
                console.log("Remain standing...")
            }
        }
        else {
            console.log("You don't wanna cross the bridge, Your going back to the start ")
        }
    } else {
        console.log("You go right and fall off the cliff...\nGAME OVER")
    }
} 
else  if (play_game.toLowerCase() === 'no'){
    console.log("Okay :(" , "Quitting Game")
} 
else {
    console.log("Invalid Input ...")
}
