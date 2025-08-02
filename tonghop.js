class Student {
    constructor(id, name, age, scores) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.scores = scores; 
    }
}

let student1 = new Student("SV001", "Nguyễn Văn A", 20, [7.5, 8, 9]);
let student2 = new Student("SV002", "Trần Thị B", 19, [6, 7.5, 8]);
let student3 = new Student("SV003", "Lê Văn C", 21, [9, 8.5, 9.5]);
let student4 = new Student("SV004", "Phạm Thị D", 22, [5, 6, 7]);
let student5 = new Student("SV005", "Hoàng Văn E", 20, [8, 8, 8]);

const studentList = [student1, student2, student3, student4, student5];

const averageScore = (student) => {
    const total = student.scores.reduce((sum, score) => sum + score, 0);
    return total / student.scores.length;
};

const getStudentById = (studentList, id) => {
    return studentList.find(student => student.id === id);
};

const getTopStudents = (studentList) => {
    const maxAvg = Math.max(...studentList.map(st => averageScore(st)));
    return studentList.filter(st => averageScore(st) === maxAvg);
};

const getClassAverage = (studentList) => {
    const total = studentList.reduce((sum, st) => sum + averageScore(st), 0);
    return (total / studentList.length).toFixed(2);
};

const getStudentsByScoreRange = (studentList, min, max) => {
    return studentList.filter(st => {
        const avg = averageScore(st);
        return avg >= min && avg <= max;
    });
};

const sortStudentsByName = (studentList) => {
    return [...studentList].sort((a, b) => a.name.localeCompare(b.name));
};


console.log(getStudentById(studentList, "SV001"));
console.log(getTopStudents(studentList));
console.log(getClassAverage(studentList));
console.log(getStudentsByScoreRange(studentList, 7, 9));
console.log(sortStudentsByName(studentList));

