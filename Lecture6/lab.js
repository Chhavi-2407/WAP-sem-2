//!for of loop on object
const students = {
        name : "a",
        sec :"A",
        score : 40
    
}
console.log(Object.values(students))
console.log(Object.keys(students))
for (let i of Object.values(students)){
    console.log(i)
}

// jb object m of use krenge toh aise kuch bnana pdega jisme ordr/sequence ho toh islie iska Object.values/keys krke krte h