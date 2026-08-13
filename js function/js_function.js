// let str="vivek"
// console.log(str);

// WET WRITE EVERYTHING TWICE OR MORE THAN TWICE
// dRY DON'T REPEAT YOURSELF

// WHT FUNCTION - AGAR AAPKO KOI BHI CHIIZ TURANT USE NAHI KRNA AUR USKE SAATH SAATH CODE KO REUSSE BHI KRNA H TB FUNCTION BANATE HAIN

//WHY NEED FUNCTION - JB KOI CODE BAHUT LAMMBA HOTA HAI AUR USKO BAAR BAAR USE KRNA HOTA HAI TB FUNCTION KI JARURT PADTI HAI

// CREATE FUNCTION - FUNCTION NAME(){}

// CALL FUNCTION - NAME();  

//HOW TO PAAS PARAMETERS IN FUNCTION - 



// function name (){
//     console.log('vivek');
//     console.log('kumar');
//     console.log('chandra');   
// }
// name();

// function namee(a,b,c,d){ // parameters
//     console.log(a,b,c,d);
// }
//     namee('summit','ritesh','sparsh','vivek')//arguments- this is giving parameters to the function

//     function name(a,b,c,d){
//     console.log(a,b,c,d);
// }
//     name('summit','ritesh','sparsh') // agr parameter ho aur uski value na ho tb us parameter ki jagha undefined aajaye ga

//   function add(a,b,c,d){
//     console.log(a+b+c+d);

//   }
//   add(1,2,3,4);

// functon statement
// function abc(){
//     // this is function statement
// }

// function expression
// var abcd= function(){
//     // this is function expression
// }

//function anonymous
//  var arr= [1,2,3,4,5,6];
//  arr.forEach(function(){
//     // anonymous function
//  })

//fat arrow function 
// const add = (a, b) => {
//     return a + b;
// };
// console.log(add(10, 20));
// 30 function keyword ki jagah => use hota hai

//fat arrow function with one parameters
// const square = x => {
//     return x * x;
// };
// console.log(square(5)); 
// 25 One parameter ke case me brackets optional hain

//fat arrow function with implicit return
// const square = x => x * x;
// console.log(square(5)); 
// 25 Agar function ke andar sirf ek expression return karna hai, to {} aur return dono hata sakte ho

// Rest Parameter
// function abc(a,b,c,...rest){
//     console.log(a,b,c,rest);
// } 
// console.log(1,2,3,4,5,6,7,8,9);

//hoisting
// console.log(a);
// var a = 12;

// a = 12
// console.log(a)
// var a;

//Function declarations are hoisted entirely, meaning myFunc() can be called before it is defined
// This is different from function expressions, which are not hoisted in the same way.
// console.log(myFunc());
// function myFunc() {
//     return "Hoisting works!";
// }

//Since greet is declared with const, it cannot be reassigned. • The first greet(); works, but
//trying to reassign greet throws a TypeError.
// const greet = function() {
//     console.log("Hello!");
// };
// greet();
// greet = function() {
//     console.log("Hi!");
// };



































































































