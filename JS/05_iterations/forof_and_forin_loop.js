//for Of_loop
const ar =[1,2,3,4,5,6]

for (const num of ar) {
    //console.log(num);   
}

const greetings = "Hello World!"

for (const greeti of greetings) {
    if (greeti <= null) {
        break
    }
    console.log(`Each char is ${greeti}`);
    
}

//---------------map----------------------------
// Maps are known for their unique value.
const map = new Map ()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('FR', "France")
map.set('IN', "India")

//console.log(map);

//output :-Map(3) {
//   'IN' => 'India',
//   'USA' => 'United States of America',
//   'FR' => 'France'}

// order you have entered. and two entries or not Print

for (const key of map) {
    console.log(key);
} //output is all Value 
//but i want in Different value 

for (const [key , value] of map) {
    console.log(key ,":-", value);
}

//output
//IN :- India
//USA :- United States of America
//FR :- France