// function calcSomething(a){//parameter
//     console.log(a);//6

// }
// calcSomething(6);//argument
// calcSomething("Chhavi");

// function calcSomething(a,word,num,greet){
//     console.log(a);//6
//     greet();//hello
// }


// function greet(){
//     console.log("hello");
// }

// let num = 30;
// calcSomething(6,"hello",num,greet);//abhi yahan pe greet ke baad parenthesis nhi lgaenge kyunki hmne bus ise pass kra h call nhi kia baad m kbhi bhi call kr skte h

// const names = ["Chhavi","Alice","Bob","Charlie"];
// for (const name of names){
//     console.log(`Welcome, ${name}`)
// };

// const numbers = [1,2,3,4];
// for (const num of numbers){
//     console.log(num*2);
// }

//!callback
//it is a func that is passed as an argument to another func.
//it is just a normal function.

// function fun1(){
//     console.log("Statement 1")
// }

// function fun2(){
//     console.log("Statement 2")
// }

// fun1(fun2())//Statment 2 \n Statement 1

// function add(a,b){
//     console.log(a+b)
// }

// function subtract(a,b){
//     console.log(a-b)
// }

// function multiply(a,b){
//     console.log(a*b)
// }

// function calculator(a,b, op){
//     op(a,b)
// }
// calculator(4,2,add);
// calculator(4,2,subtract);
// calculator(4,2,multiply);

//!Higher order func :
// it is func which takes an another func as a parameter and returns a func.


const name = ["Prachi","Ramni","Ayan","Aryaman","Muskan"];
const scores = [80,40,10,20,90];

// function nameAfterJ(arr){
//     const newArr = [];
//     for (let ele of arr){
//         if (ele[0]>"J"){
//             newArr.push(ele)
//         }
//     }
//     console.log(newArr)
// }

// function nameGreaterthan50(arr){
//     const newArr = [];
//     for (let ele of arr){
//         if (ele>50){
//             newArr.push(ele)
//         }
//     }
//     console.log(newArr)
// }

function checkGreater50(num){
    if (num>50){
        return true
    }
    return false
}
function checkGreaterJ(num){
    if (num[0]>"J"){
        return true
    }
    return false
}

// 300 


function fun(arr,check){
    const newArr = [];
    for (let ele of arr){
        if (check(ele)){
            newArr.push(ele)
        }
    }
    console.log(newArr)
}

fun(name,checkGreaterJ)