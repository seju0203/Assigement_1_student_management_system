// Q1. Arrow function to check whether a number is even or odd


const checkEvenOdd = (num) => {
    if (num % 2 === 0) {
        console.log(num + " is Even");
    } else {
        console.log(num + " is Odd");
    }
};

checkEvenOdd(10);
checkEvenOdd(7);