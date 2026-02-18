let backend = `{
    "name" :"aryan",
    "age":"123"
}`

let data = JSON.parse(backend)
console.log(data)
console.log(data.name)
//json obj nhi hota h sirf uski tarah dikhta h bus usme notation jo hota h vo aise hi string hota h toh hmesha phele datatyoe check krna hota h kyunki json ka datattype string aaega obj ka object aaega
