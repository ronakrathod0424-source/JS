// //operators:- ==, ===, !=, !===, <, <=, >, >=

// //if
// const isuserloggedin = true;
// const temperature = 30;

// if (temperature < 50) {
//    console.log("less than 50");

// } else {
// console.log("temperature is greater than 50");
// }
// //----------------------------------------------------------------
// const score = 200

// //let ,const and if use var is not recommended because of the scope issue
// //block scope 
// if (score > 100) {
//     const power ="fly"
//     console.log(`user power: ${power}`);
// } 
// console.log(`out of block context: ${power}`); // if we use var instead of const it will print.so we not use 🙅🏻‍♂️var
//----------------------------------------------------
// nested if else
// const balance = 1000

//     if (balance < 500) {
//       console.log("less than 500");
//     } else if (balance < 700){
//       console.log("less than 750");
//     }else {
//         console.log("less than 1200");
//     }

//----------------------------------------------------
const userLoggedIn= true
const debitCard= true
const LoggedInFromGoogle = false
const LoggedInFromEmail = true

if(userLoggedIn && debitCard){
  console.log("allow to buy");
}
if(LoggedInFromGoogle || LoggedInFromEmail){
 console.log("user logged in ");
}