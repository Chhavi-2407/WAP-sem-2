const temp={
    minTemp:20,
    avgTemp:25,
    maxTemp:26
}

const Chhavi={
    height:"5'2",
    weight:70,
    hobby:["kuch nhi","vibby ka dimag khana","shaky ko marna"],
    coding : function(){                                                  //using normal function
        console.log("good marks in end sem")
    }
}

const hehe={
    height:"5'2",
    weight:70,
    hobby:["kuch nhi","vibby ka dimag khana","shaky ko marna"],          //using arrow function
    coding : ()=>{
        console.log("nacho")
    }
}


const lalala={
    height:"5'2",
    weight:70,
    hobby:["kuch nhi","vibby ka dimag khana","shaky ko marna"],          //using arrow function in single line
    coding : ()=> console.log("sat ko bhut dimag khrab hoega due to chakravyuh")
}

console.log(lalala.hobby)
console.log(lalala[3])//object m indexing nhi krte
console.log(lalala["hobby"])
lalala.coding()
console.log(lalala["coding"]())

const student ={
    name : "Chhavi",
    age : 18,
    section : "A",
    studying : ()=> "Student is studying"
}
delete student.section
console.log(student)