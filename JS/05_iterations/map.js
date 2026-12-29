const mynumers = [1,2,3,4,5,6,7,8,9,10]

// const newnum = mynumers.map ( (num) => num +10 ) // Condition

const newNums = mynumers
                .map((num)=> num *10) // output:-10,20,30,40,50,60,70,80,90,100    And
                .map((num)=> num+1) // add this output :-11,21,31,41,51,61,71,81,91,101  And
                .filter((num) => num >= 40) // add this output :- 41,51,61,71,81,91,101
console.log(newNums);



