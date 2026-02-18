//----------revision of last class------------
// function namesAfterJ(name){
//     if(name[0] >'J'){
//         return true
//     }
//     return false
// }
// function checkGreaterThan50(num){
//     if(num>50) return true;
//     return false;
// }
// function check(arr,func){
//     const result=[];
//     for(let i of arr){
//         if(func(i)) result.push(i);
//     }
//     return result;
// }


//---------------------------forEach()--------------------------------//

// const numbers = [90,10,111,12,130,14,115,183];
// console.log(numbers.length);
// numbers.forEach(getNums);
// function getNums(ele){
//     console.log(ele)
// }


// numbers.forEach(function(num){
//     console.log(num);                         //forEach takes callback function as its parameter and executes that function for each element in the array
// })                                              //the callback in turn get the element of the array as its parameter and we can do whatever we want with that element in the callback function body

// numbers.forEach((num)=>{
//     console.log(num);
// })                                              //we can also use arrow function as callback function in forEach loop

// numbers.forEach(num=>console.log(num))          //if there is only one parameter in the callback function and only one statement in the body of the function then we can remove the parenthesis around the parameter and also remove the curly braces and return keyword from the function body 
//forEach returns nothing (undefined) it just executes the callback function for each element in the array and does not return anything





// const nums=[90,10,50,60,100,20,30,70]
// let s=0;
// nums.forEach(function(ele){
//     s+=ele
// })
// console.log(s)

// let c=0
// const nums=[90,10,50,99,60,100,20,30,70]
// nums.forEach(function(ele){
//     if(ele==99) console.log(c)
//     else c+=1
// })

// nums.forEach(function(ele,idx){
//     if(ele==99) console.log(idx)
// })




//---------------------------.map()------------------------------------//

// const numbers = [9,10,4,78,90,103]
// const arr = numbers.map(function(num,idx){
//     return num*2;
// })
// console.log(arr)                               //   [ 18, 20, 8, 156, 180, 206 ]
// const arr = numbers.map(function(num,idx){
                                                     //  [undefined, undefined, undefined, undefined, undefined, undefined ]
// })
// console.log(arr)                             //if nothing is returned from the callback function then map will return an array of undefined values of the same length as the original array


// ques: remove "the" prefix from each country name 
// const countries = ["The United States","The Netherlands","the United Kingdom","Canada","Germany"]
// const newCountries = countries.map(function(country){
//     const a=country.slice(0,3)
//     if(a=="the" || a=="The"){
//         return country.slice(4)
//     }
//     else if(a!="the" || a!="The"){
//         return country
//     }
// })
// console.log(newCountries)                    


//------------------------.filter()--------------------------//

// let arr =[1,2,3,4,5,6,7,8,9];
// let filterArray = arr.filter((num) => num%2===0)                    //filter method also takes a callback function as its parameter and executes that function for each element in the array and if the callback function returns true for any element then that element is included in the new array returned by the filter method otherwise it is not included in the new array returned by the filter method
// console.log(filterArray)



//----------------------.find()-----------------------------//

let arr = [
    {id:1,name:"Raju"},
    {id:2,name:"Priya"},
    {id:3,name:"Kiran"},
    {id:4,name:"Rahul"},
    {id:1,name:"Ram"}
]
let element = arr.find((ele) => ele.id==1);      //returns the first element (first occurence) in the array that satisfies the condition specified in the callback function and if no element satisfies the condition then it returns undefined
// let element = arr.find((ele) => ele.id==6 );
console.log(element)