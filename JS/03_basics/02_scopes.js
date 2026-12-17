let a = 10
const b = 30
var c = 20 // var is mostly used in old version of js but now we use let and const because var is function scoped and let and const are block scoped.
// console.log(c)

console.log(a)
// console.log(b)

// --------------------------------------------------------
let name = "nik"

if (true){
    let name = "jon"
    const age = 22
    console.log("INNER:",name)//output:- jon
}
console.log(name) //output:- nik because name variable is block scoped and it is not accessible outside the block


//------------------------------------------------------------------------------------------------------------------------------------------
//nested block scope
function one(){
    const  username = "OG"

    function two(){
        const wabsite ="YouTube"
        console.log(username);//output:- OG because username is accessible in nested function two but wabsite is not accessible in function one because it is block scoped and it is defined in function two
    }
    console.log(wabsite); //output:- error because wabsite is block scoped and it is defined in function two so it is not accessible in function one

    two()//output:- OG because username is accessible in nested function two but wabsite is not accessible in function one because it is block scoped and it is defined in function two
}

one() //output:- OG because username is accessible in nested function two but wabsite is not accessible in function one because it is block scoped and it is defined in function two

   
