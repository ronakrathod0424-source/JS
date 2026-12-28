//on of tha Most used loop 
const coding = ["js", "cpp","ruby","java", "python"]

coding.forEach ( function (val) {   // in callback function we not add name _ Real function is :-function name (){}
    console.log(val);
    //output:- js,cpp,ruby,java,python
} )

// Arrow function
coding.forEach ( (iteam) =>{
 console.log(iteam);
 //output:- js,cpp,ruby,java,python
    
} )