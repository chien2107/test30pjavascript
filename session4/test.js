let number = +prompt("Mời bạn nhập vao 1 số nguyên");
console.log(number);
if(number % 2 ==0){
    console.log(`Số ${number} là số chẵn`);    
}else{
    console.log(`Số ${number} là số lẻ`);
}
if(number >= 0){
    for(let i = 1 ; i <= number ; i++){
        console.log(`${i}`);
    }
}else if(number <= 0){
    console.log(`giá trị ${number} không hợp lệ để tạo dãy số`);
}else{
    console.log(`Số không hợp lệ`);
}

