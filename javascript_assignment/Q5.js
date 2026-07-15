// 5. Swap two variables using array destructuring.

let a = 10;
let b = 20;

console.log("Before Swap");
console.log(a, b);

[a, b] = [b, a];

console.log("After Swap");
console.log(a, b);