// function ok(a,b){
//     console.log((a+b))
// }
// ok(2,3)
// this is function statement

// let sum=function(a,b){
//     return a+b;
// }
// console.log(sum(2,2));
// this is function expression

// let  add = (a,b)=>a+b
// console.log(add(2,9));
// arrow function 

// function greet(name) {
//     console.log(`hello, ${name}`);
// }

// function user(name, callback) {
//     callback(name);
// }

// user("vivek", greet);

// function sum(){
//     let a=0;
//     let inc=  function(){
//         a++;
//         console.log("a",a)
//     }
//     console.log("a",a)
//     return inc;
// }
// let res = sum();
// res();


function createCounter(){
    let count = 0;
    function increase(){
        count++;
        return count;
    }
    return increase;
}
const counter = createCounter()
console.log(counter());
console.log(counter());
