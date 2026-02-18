// var a = 10;
// function print(){
//    // console.log(a);
//     var b = 20;
//     console.log(b);
// }
// console.log(b)//error aega iska kyunki b is not defined vo b func ke andr h and var is function scoped.
// print();
//function scoped
//blocked scoped

// function print(){
//     var b = 20;
//     console.log(b);
//     if(true){
//         let c = 50;
//         console.log("hello");//hello
//         console.log(c);//50
//     }
//     console.log(c)//error
// }
// print()

function print1(){
    var b = 20;
    console.log(b);
    if(true){
        var a = 60;
        let c = 50;
        console.log(a);//60
        console.log(c);//50
    }
    console.log(a)//60 //!kyunki yh var se defined h or vo function scoped h toh yahan pe chl jaega
    console.log(c)//error //!lekin let jo h vo block scoped h toh vo yahan nhi use hoga
}
print1()