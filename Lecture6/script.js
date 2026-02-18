// // const student1 = {
// //     Name : "R",
// //     age: 10,
// //     section : "A",
// // }
// // const student2 = {
// //     Name : "W",
// //     age: 10,
// //     section : "A",
// // }
// // const student3 = {
// //     Name : "S",
// //     age: 10,
// //     section : "A",
// // }
// // const student4 = {
// //     Name : "S",
// //     age: 10,
// //     section : "A",
// //  }

//?instead of doing this alg alg we can create a list i that we can make objects and saath m honge sb toh unko access krna bhi easy rhega
// const scores = [90,10,50,40]
// for (let i of scores){
//     console.log(i)
// }
//!array of object
// const students = [
//     {
//         Name : "R",
//         age: 10,
//         section : "A",
//         score:20,
//     },
//     {
//         Name : "W",
//         age: 10,
//         section : "A",
//         score : 70
//     },
//     {
//         Name : "S",
//         age: 10,
//         section : "A",
//         score : 50
//     },
//     {
//         Name : "S",
//         age: 10,
//         section : "A",
//         score : 80
//     }
// ]
// console.log(students[0])
// console.log(students[0].Name)
// console.log(students[0]["Name"])

// for (let i=0;i<students.length;i++){
//     console.log(students[i]["score"])
// }
 //!for of loop 
// for (let i of students){
//     console.log(i["score"])
// }


//!scores ka sum
// summ = 0
// for (let i of students){
//     summ+=i["score"]
// }
// console.log(`scores: ${summ}`)


//!print the count of greater than 40
// count = 0
// for (let i of students){
//     if (i.score>40){
//         count++;
//     }
// }
// console.log(`scores > 40: ${count}`);

// const book1 = {
//     title : "Harry Potter",
//     authorName : "JK Rowling",
//     price : 150,
// }

// // console.log(book1.title)
// // console.log(book1.authorName)
// //  console.log(book1.price)
//? in sb ko alg likhne ki bjae sbko destructure krke kr skte h short hand property  
//! object destructuring
// const {title,authorName} = book1
// console.log(title,authorName)
// const {title: bookname ,authorName} = book1
// console.log(bookname) // jb kisi ko rename krna h like agr uska name bhut bda h toh aone hisab se change kr skte h toh aise jo likha h then colon then uske bad jo likhna h 
// console.log(title)


//! array destructuring
// const scores = [90,10,50,40]
// const [a,b,c,d] = scores;
// console.log(a,b,c,d)


//!spread operator
// const names = ["Chhavi","Aadii","Mayank"]
// names.push("Akshat")
// names.push("Lakshya")
// console.log(names)

// const newNames = [...names,"Prashant"]
// console.log(newNames)

// const names = ["Chhavi","Aadii","Mayank"]
// names.push("Akshat")
// console.log(names)
// const newNames = [...names,"Prashant","lakshay"]
// console.log(newNames)

// const address = {
//     name: "Chhavi",
//     address1 : {
//         city : "Fatehabad",
//         area: "HUDA Sector 3",
//         pincode: {
//             pin : 125050,
//         }
//     }
// }
// console.log(address.address1.pincode.pin)
// const add = {...address};
// console.log(add)


//!rest operator
// rem is used for baki bche hue elements
// const colors = ["purple","red","black","blue"]
// const [...rem] = colors;
// console.log(rem)
// const [col, ...rem] = colors;
// console.log(col,rem)


//TODO yh tb use hogajb hme nhi pta ki kitne parameters ja rhe h islie rest vala use kra h
// function getScores(...a){
//     console.log(a)
// }
// getScores(1,2,3,4,5)//individual-> array:rest
//[1,2,3,4] => 1,2,3,4 //array to individual:spread operator
