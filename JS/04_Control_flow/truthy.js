const useremail = "og511@gmail.com"

if (useremail) {
    console.log("Got user Email");
} else {
    console.log("Don't have user email");
}
//----------------------------------------------------------------
//falsy values
//false, 0, -0, BigInt ,0n , "" ,null ,undefined ,NaN
//-----------------------------------------------------
//truthy values
// "0", "false", " ", [], {}, function(){}
//-----------------------------------------------------------------
//how to check value in array
// const userEmia = []

// if (userEmia.length === 0) {
//     console.log("Array is empty");
    
// }

//how to check object
const emptyObj = {}

if (Object.keys(emptyObj).length) { //Object.keys(emptyObj) it will return you array
    console.log("object is empty");
       
}
