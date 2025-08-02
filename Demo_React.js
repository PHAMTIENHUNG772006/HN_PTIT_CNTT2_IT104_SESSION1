
var x = 10;
let y = 10;
const z = 10;

let arr = [1,2,3,4];

function printNumber(a,b,c){
    console.log(a,b,c);
}

printNumber(...arr);

let numbersClone = [...arr];

numbersClone[0] = 7;

console.log(numbersClone);

// rest operator : đóng gói lại

function count(...number){
    console.log(number);
}
count(1,2,3,4,5,6,7,8,9)

let student = {
    id : 1,
    name : "hung",
    age : 18
}

let studentId = student.id;

console.log(studentId);

let {id,name,age} = student
console.log(age);

export {studentId};



