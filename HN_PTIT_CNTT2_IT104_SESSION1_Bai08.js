

let finnal = (arr1,arr2,index) =>{

        if (index < 0 || index > arr1.length) {
        console.log("Vị trí chèn không hợp lệ.");
        return;
    }

    let result = [...arr1.slice(0,index), ...arr2, ...arr1.slice(index)];
    console.log(result);
    return result;
}

finnal([1, 2, 3, 7, 8], [4, 5, 6], 3);


finnal(['a', 'b', 'e', 'f'], ['c', 'd'], 2);