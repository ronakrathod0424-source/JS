// const coding = ["js", "cpp","ruby","java", "python"]

// const values = coding.foreach ( (item) => {
//      //console.log(item);
//      return item
     
// })
// //console.log(values); // for each loop is not Return any Value

//--------------------------------------
// const myNums =[1,2,3,4,5,6,7,8,9,10]

// const newNums = myNums.filter ((num)=>{
//     return num > 4
// })
// //console.log(newNums);


//------------------------------------------------

const books = [
{ title: 'Book One', genre: 'Fiction', publish: 1981,       
edition: 2004 },
{ title: 'Book Two', genre: 'Non-Fiction', publish: 1992,   
edition: 2008 },
{ title: 'Book Three', genre: 'History', publish: 1999,     
edition: 2007 },
{ title: 'Book Four', genre: 'Non-Fiction', publish: 1989,  
edition: 2010 },
{ title: 'Book Five', genre: 'Science', publish: 2009,      
edition: 2014 },
{ title: 'Book Six', genre: 'Fiction', publish: 1987,       
edition: 2010 },
{ title: 'Book Seven', genre: 'History', publish: 1986,     
edition: 1996 },
{ title: 'Book Eight', genre: 'Science', publish: 2011,     
edition: 2016 },
{ title: 'Book Nine', genre: 'Non-Fiction', publish: 1981,  
edition: 1989 },
];


let userbooks = books.filter( (bk) => bk.genre === 'History') 

 userbooks = books.filter ( (bk) => {
    return bk.publish >= 2000 && bk.genre === "History"
}) //in this we open a scope how!🤔 we use {} if we use scope so we want to add_ return _
//and i want check one more condition  so we use_&&_ add condition
console.log(userbooks);



