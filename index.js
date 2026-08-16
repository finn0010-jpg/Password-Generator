const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordFieldOne = document.getElementById("passwords-one")
let passwordFieldTwo = document.getElementById("passwords-two")

let passwordOne = ""
let passwordTwo = ""

let generateBtn = document.getElementById('generate-passwords')

function generatePassword() {
    if (passwordFieldOne.textContent === "" && passwordFieldTwo.textContent === "") {
        for (let i = 0; i < 15; i++) {
        let randomOne = Math.floor(Math.random() * characters.length)
        let randomTwo = Math.floor(Math.random() * characters.length)
        
        passwordOne += characters[randomOne]
        passwordTwo += characters[randomTwo]
        
        passwordFieldOne.textContent = passwordOne
        passwordFieldTwo.textContent = passwordTwo
        }   
    } else {
        alert("Passwords already generated!")
    }
}

generateBtn.addEventListener('click', generatePassword)