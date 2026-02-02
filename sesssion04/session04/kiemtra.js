let n = +prompt("Nhập số nguyên:");
console.log("Số nguyên:",n);
if(n > 0){
    console.log("Đây là số nguyên dương");
} else if (n<0) {
    console.log("Đây là số nguyên âm");
} else {
    console.log("Số này = 0");
}
if (n % 2 === 0 ) {
    console.log("Đây lầ số chẵn");
} else {
    console.log("Đây là số lẽ");
}

let fizz = 0;
let buzz = 0;
let fizzBuzz = 0;
let tong = 0;
for(let i = 1; i<= 50 ; i++){
    console.log("i = ",i);
    if (i % 3 === 0 ) {
        console.log("Fizz");
        fizz++;
    } else if(i % 5 === 0){
        console.log("Buzz");
        buzz++;
    } else if (i% 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
        fizzBuzz++;
    } else{
        console.log("i",i);
    }
    tong = tong +fizz;
}
console.log("Tổng tất cả các số fizz là",tong);


