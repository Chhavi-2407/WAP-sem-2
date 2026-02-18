// function times(word,num2){
//     console.log(`I want to print ${word} ${num2} times`)
//     print(word,num2);
// }

// function print(word,num2){
//     for (let i = 0;i<num2;i++){
//         console.log(word)
//     }
// }

// times("Hello",3)

// function greet(){
//     let name = "Chhavi";
//     console.log(name)
// }
// greet()


// function multiply(n){
//     return double(n)
// }

// function double(num){
//     return 2*num
// }

// console.log(multiply(8))

// function multiply(num){//closure
//     return function double(num2){
//         return num*num2;
//     }
// }
//lexical scoping
//closure
//console.log(multiply()(8))// iska alternative h neehe vala
// let res = multiply(2)
// console.log(res(8))


function counter(){
    let count = 0;
    return function(){
        count++;
        console.log(count)
    }
}
const count = counter();
count();
count();
count();
count();