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