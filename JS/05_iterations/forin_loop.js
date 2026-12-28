const myobject = {
    js : "javascript",
    cpp : "c++",
    rb : 'ruby',
    swift : 'swift for apple device'

}

for (const key in myobject) {
   // console.log(key);              // Only key :- js,cpp,rb,swift
   // console.log(myobject[key]);    // Only value :- javascript,c++,ruby,swift for apple device
    console.log(`${key} shortcut is  for ${myobject[key]}`);  // output:- js shortcut is  for javascript,cpp shortcut is  for c++,rb shortcut is  for ruby,swift shortcut is  for swift for apple device
    
   
}

// Should I use for_in loop for array

const heros = ['batman', "superman","ogman"]

for (const key in heros) {
   console.log(key);// output :-0,1,2  // output is 0,1,2 Because array key is By default number// but how to But i get value so
   console.log(heros[key]); // output:-0,batman,1,superman,2,ogman
   
   
    
}