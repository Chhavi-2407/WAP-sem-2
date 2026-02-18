//! -------------------- fetch the button ----------------------------- //
const btn = document.querySelector("button")
function move(distance,time,cb){
    setTimeout(()=>{
        btn.style.transform = `translateX(${distance}px)`
        if(page.width-btn.width>0){
            cb()//yh callback func call hoga
        }
        else{
            alert("stoppppppppp!!!!!")
        }
    },time)
    
}
move(100,2000,
    move(50,1000,
        move(500,4000)))
// move(100,2000,                  //!---------callback hell-----------//
//     move(50,1000,
//         move(100,3000,
//             move(200,4000,
//                 move(100,5000)
//             )
//         )
//     )
// )
// ? yh callback hell difficult hogya tha islie promise aaya


//! -------------- promises -------------- !//
//pending
//fulfilled
//reject
//? promise is an object that represents tha completion or failure of the task.
function returnRupees(val){
    setTimeout(() => {
        return val
    }, 3000);
    return undefined //yh by default ho jata h
}
const rs = returnRupees(500);
console.log(rs) //undefined print hoga kyunki synchronous hoga

const res = new Promise((resolve,reject)=>{
    resolve("no class tomorrow")
})
    
console.log(res) 



//promise is and object that represents failure or completion of a task
//promises has 3 stages - 
//1) pending
//2) fulfilled
//3) rejected

// function returnPaise(val){
//     setTimeout(() => {
//         return val
//     }, 3000);
//     //it retruns undefined
// }

// const rs = returnPaise(500)
// console.log(rs)

//Syntax - 
let prom = new Promise((resolve, reject) => {
    setTimeout(()=>{
        const num = Math.random() * 5 + 1
        console.log(num)
        if (num < 3){
            resolve("no class tomorrow")
        }
        else{
            reject("class tomorrow")
        }
    },2000)
})

prom
.then((val) => console.log(val))
.catch((err) => console.log(err))
console.log(prom)