/*console.log("Hello World")
console.log("This is my first javascript page")

operators like ===, ==, !=, !==, >, <, >=, <=

const prompt = require("prompt-sync")() // Thi sis how we collect user input in javascript by first typing npm install prompt-sync in your terminal
const name = prompt("What is your name ")
console.log("Hello" , name , "Thanks for writing your first Javascript page")*/

const prompt = require("prompt-sync")()
const name = prompt("What is your name? ")
console.log("Hello" ,name, "Welcome to our game")

const play_game = prompt("Do you want to play the game? ")
const condition = play_game.toLowerCase() === 'yes'

if(condition){
    console.log("Let's play the agme")
}
