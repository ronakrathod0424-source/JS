const mynum = [1,2,3,4,]

const mytotal = mynum.reduce(function (accumulator,currval) {
      //console.log(`accum: ${accumulator} and curr: ${currval}`); // (line code 02)  Output :- accum: 0 and curr: 1,accum: 1 and curr: 2,accum: 3 and curr: 3,accum: 6 and curr: 4
      
    return accumulator + currval
},0 )
// 0 is value do you want to give. so accumulator start counting 0 
//console.log(mytotal); // Output :- 10 but accumlator Count so (line code 01)

//--------------------------------------------------------------
const shoppingcart =[
    {
        itemname: "js course",
        price : 999

    },
    {
        itemname: "py course",
        price : 1999

    },
    {
        itemname: "mobile dev course",
        price : 5999

    }
]

const Totalprice = shoppingcart.reduce ( (acc ,item) => acc + item.price ,0)

console.log(Totalprice);
