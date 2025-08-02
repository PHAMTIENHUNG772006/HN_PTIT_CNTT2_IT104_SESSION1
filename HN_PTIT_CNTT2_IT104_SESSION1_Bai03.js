 const students =  [
{ id: 1, name: "Nguyễn A" }, 
{ id: 2, name: "Trần B" }
]
students.forEach(student => {
   console.log(  `
    Xin chao..! 
    id : ${student.id}
    name : ${student.name}
    `);
}) 