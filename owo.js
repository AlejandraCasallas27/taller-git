const inputName = document.getElementById("inputName");
const inputEmail = document.getElementById("inputEmail");
const btnSend = document.getElementById("btnForm");
const title = document.getElementById("title");
const list = document.getElementById("ulList");
const ollist = document.getElementById("olList");

// function showName(){
//     console.log(inputName.value);
// }

// function click(){
//     console.log("Click")
//     {
//         console.log("Click")
//     }
// }
// title.addEventListener("mouseenter", click);

// title.addEventListener("mouseenter", ()=>);
// {
//     console.log("Click")
// }

// function sumNumer(a,b){
//     return a+b
// }
// (a,b)=>

// btnSend.addEventListener("click", ()=>{
//     let name = inputName.value;
//     let email = inputEmail.value;
//     console.log(name,email);
// });

btnSend.addEventListener("click", ()=>{
    let newElement = document.createElement("li");
    newElement.textContent = inputName.value;
    list.appendChild(newElement);

})

const names = [" Kevin", "Paula", "Danna", "Heidy"]
//html=Document
// DOM= Document Object Model
names.forEach((name)=>{
    let newElement = document.createElement("li");
    newElement.textContent = name;
    ollist.appendChild(newElement);
})

const numbers = [1,2,3,4,5,6];
console.log(numbers);
let result = numbers.map((number)=>{
    return number * 2;
})
console.log(result);