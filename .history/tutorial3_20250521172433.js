const prompt = require("prompt-sync")()

function printInfo(){
    console.log("Contact Management Systems")
    console.log("_._._._._._._._._._._._._._._._._._._._._._._._._._._")
    console.log("1. Add a Contact")
    console.log("2. Delete a Contact")
    console.log("3. View Contacts")
    console.log("4. Search Contacts")
    console.log("5. Exit")
}

function addContact(){
    const name = prompt("Enter your Name: ")
    const email = prompt("Enter your email: ")
    const contact = {
        name : name,
        email : email
    }
    contacts.push(contact)
    console.log("Contact Added!")
}

function deleteContact(){
    console.log("Contact IDs")
    for (let i = 0; i < contacts.length; i++){
        const contact = contacts[i]
        console.log((i + 1).toString() + ":", contact.name)
    }
    const number = parseInt(prompt("Enter an ID: "))
    if (isNaN(number) || number > contacts.length) {
        console.log("Invalid")
        return
    }
    contacts.splice(number - 1, 1)
    console.log("Contact Removed!")
}

function searchContact(){
    const searchString = prompt("Search: ").toLowerCase()
    const results = [];

    for (let contact of contacts){
        if(contact.name.toLowerCase().includes(searchString)) results.push(contact)
    }
    listContacts(results)
}

function listContacts(contacts){
    for (let contact of contacts){
        console.log("_-_-_-_-_-_-_-_-_-_-_-_-_-_-_")
        console.log('Name: ', contact.name)
        console.log('Email: ', contact.email)
    }
}


const contacts = []
let KeepGoing = true;

printInfo()

while(KeepGoing){
    const number = prompt("Enter an operation(1-5): ")
    console.log()
    switch(number){
        case "1":
            addContact()
            break;
        case "2":
            deleteContact()
            break;
        case "3":
            listContacts(contacts)
            break;
        case "4":
            searchContact()
            break;
        case "5":
            KeepGoing = false;
            break;
        default:
            console.log("Unknown.")
        break;
    }
}
