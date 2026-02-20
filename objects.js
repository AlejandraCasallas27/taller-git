let student ={name : "Kevin", age: 20};

console.log(student.name)
console.log(student.age)

let students = [
    {name :"Kevin", age: 20},
    {name :"Sofia", age: 21},
    {name :"Camila", age: 22},
    {name :"Paula", age: 23},
]
students.forEach((student)=>{
    student.age ++;
    console.log(student.name, student.age )
})