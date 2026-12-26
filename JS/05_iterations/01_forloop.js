//For Loop
for (let i = 0; i < 10; i++) {
    const element = i;
    if (element == 5) {
       // console.log("5 is best number");    //output:-1,2,3,4,5 is best numbar,
        
    }
    //console.log(element);                   //          5,6,7,8,9
    
}
// How many time I want Use (i) i can use // but
// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
    
// }

// // Here I dont use i Again Because forloop Inside forloop index name Should be not a repeat
// for (let i = 0; i < array.length; i++) {
//     for (let j = 0; j < array.length; j++) {
//         const element = array[j];
        
//     }
//     const element = array[i];
//----------------------------------------------------------------------------------    
for (let a = 1; a < 10; a++) {
    //console.log(`--------table:${a}`);
    
    for (let b = 1; b <=10; b++) {
      //console.log( a + "*" + b + "=" + a*b );
        
    }
    
} // Output:- is 0 to 9 table

//----------------------------------------------------------
let myArry =["japan","india","dubai"]
//console.log(myArry.length);


for (let index = 0; index < myArry.length; index++) {
    const element = myArry[index];
    //console.log(element);
    
    
}
//--------------------------------------------------
//break and continue
//break 
for (let index = 1; index <= 10; index++) {
   if (index == 5) {
    //console.log(`5 is Detected`);
    break
   }

   // console.log(`value of i is ${index}`);
}

//continue--------------------------
for (let index = 1; index <= 10; index++) {
   if (index == 5) {
    console.log(`5 is Detected`);
    continue     // skip your continue for one time 
   }

    console.log(`value of i is ${index}`);
}
//output:_
//value of i is 1
// value of i is 2
// value of i is 3
// value of i is 4
// 5 is Detected
// value of i is 6
// value of i is 7
// value of i is 8
// value of i is 9
// value of i is 10