// IIFE (Immediately Invoked Function Expression)

(function coffee() {
    //named IIFE
 console.log(`DB CONNECTED one`);
})();

// IIFE (Immediately Invoked Function Expression)
//pollution from the global scope is avoided because the function is invoked immediately after its definition and does not leave any variables in the global scope.
//-------------------------------------------
//in IIFE it doesn't konw where to actually stop the context .So in such situation in JS,you have to and use 👉🏻 ;   
//-------------------------------------------
//arrow function IIFE // ( () => {} )()
( () => {
    //arrow function IIFE without parameter
    console.log(`DB Connected Two`);
} )();


( (name) => {
    //unnamed IIFE with parameter and arrow function
    console.log(`DB Connected ${name}`);
} )('og is connected')

//how to write two IIFE together so use semicolon ; to separate them

