// function addTwonumber(num1, num2) {
//   console.log(num1 + num2);
// }

// addTwonumber(3, 4);

function addthreenumber(num1, num2, num3){
    let result = num1+num2+num3
    return result
    console.log("form nik"); //this line will not be executed but wan i move this up beforme return it will be executed.
}

const result = addthreenumber(3,4,5)
console.log("Result: " , result);


function loginusermessage(username){
    if(username === undefined){
        console.log("please enter a name")
        return
    }
    return `${username} just logged in`
}
console.log(loginusermessage("nik")) //1 output
console.log(loginusermessage(""))     //2 output
console.log(loginusermessage())        //3 output

// ----------------------------------------------------------------------------------------

function calculateBail(num1){
    return num1 

}
console.log(calculateBail(2)) //output is 2
console.log(calculateBail(200,300,400))//output is only 200 because only first parameter is taken and rest are ignored

//BUT
 function calculateBBail(...num1){
     return num1
 }
 console.log(calculateBBail(200,300,400,500)) //output is an array [200,300,400,500] because we used rest operator (...)
// and 
function calculateBAIL(num1,num2,...num5){
    return num5
}
console.log(calculateBAIL(200,300,400,500))// output num1=200,num2=300 and num5= take all the remaining parameters output[400,500]

//----------------------------------------------------------------
const user={
    username:"Nik".charAt(0) , 
    email:"nikjon@gmail.com",
    age:22,
}
//function to handle object
function handleobject(anyobject){
    console.log(`username is ${anyobject.username} and age is ${anyobject.age}`);
}
//function call
handleobject(user)