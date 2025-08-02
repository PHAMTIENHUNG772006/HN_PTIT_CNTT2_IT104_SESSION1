let a = prompt("Nhap so can kien tra : ");


let checkParity = (a) => {
    if (isNaN(a)) {
         console.log("doi so khong phai la so");
    }else if(a % 2 === 0){
         console.log("doi so dua vao la so chan");
    }else{
         console.log("doi so dua vao la so le");
    }
}
checkParity(a)