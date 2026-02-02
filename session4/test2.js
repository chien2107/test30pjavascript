let number = +prompt("Mời bạn nhập vào 1 số");
let totalFizz = 0;
for(let i = 0 ; i <= 50 ; i++){
    if(i % 3 == 0){
        console.log("Fizz");
        totalFizz++;
    }else if (i % 5 == 0){
        console.log("Buzz");
    }else if(i % 3 == 0 && i % 5 == 0){
        console.log("FizzBuzz");
    }else{
        console.log(`${i}`);
    }
}
console.log(`Tổng của tất cả các số đã in ra chữ Fizz : ${totalFizz}`);
