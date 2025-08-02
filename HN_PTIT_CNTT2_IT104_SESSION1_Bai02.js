const  a = 5
const arr = [1,2,3]

arr[3] = 4;
console.log(arr);

a = 10
console.log(a);
// với arr là một mảng và chỉ tham chiếu đến và thay đổi nội dung bên trong chứ không thay đổi biến arr mà chỉ thay đổi các giá trị trong mảng
// đối với việc khai báo băng const thì không được thực hiện việc gán hoặc khai báo lại giá trị nếu gán hoặc khai báo lại sẽ gây lỗi
