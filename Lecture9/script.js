// //!---------------asynchronous programming-------------------//
// //?javascript is synchrounous programming and hence it doesn't wait for the completion of the previous task and moves to the next one. This is called asynchrounous programming.


// // console.log(1);             //1 is [printed] thread of excecutionis at line 5 then it moves to line 6 and prints 2
// // console.log(2);

//                 //!--------network request------------------// learn about this
// //?setTimeout is a function that takes a callback function and a time in milliseconds and executes the callback function after the specified time has elapsed. It is used to simulate network requests or to delay the execution of a function.

// // setTimeout(function(){
// //     console.log("hello world")   //after 5 seconds "hello world" will be printed
// // },5000)                            //even if time is given 0 still this line is executed at the end of the callback since it is asynchronous and does not block the execution of the code and allows the code to continue executing while it waits for the specified time to elapse.

// // console.log("hello")
//                         //setTimeout is a higher order function because it takes a function as its parameter and executes that function after a certain time has elapsed. It is also an asynchronous function because it does not block the execution of the code and allows the code to continue executing while it waits for the specified time to elapse

// console.log(1); 
// console.log(2);  
// setTimeout(function(){
//     console.log("hello world")                     //output ---> 1,2,hello,hello world
// },5000)
// console.log("hello") 

// //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++// if these code are written together then output willl be 1,2,hello,1,2,hello,hello world,hello world

// console.log(1); 
// console.log(2);  
// setTimeout(function(){
//     console.log("hello world")                     //output ---> 1,2,hello,hello world
// },0)
// console.log("hello")


// //++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//

// console.log(1); 
// console.log(2);  
// setTimeout(function(){
//     console.log("90") 
//     console.log("91")                     //output ---> 1,2,70,90,91
// },0)
// console.log("70")

// //+++++++++++++++++++++++++++++++++++++++++++++++++++
// console.log("A")
// setTimeout(()=>{
//     console.log("B")
//     setTimeout(() => {
//         console.log("C")
//     },0);                                                   
//     console.log("D")                                        //output--->A,F,B,D,E,C
// },0);
// setTimeout(() => {
//     console.log("E")
// }, 0);
// console.log("F")


//-----------------setTimeout------------------//
let count = 0;
const id = setInterval(()=>{
    console.log("hehehhehehe")
    count++
    if (count == 5){
        clearInterval(id);
    }
},1000)