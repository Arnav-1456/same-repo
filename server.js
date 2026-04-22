 
// const express = require('express')
// const app = express()
// app.use(express.json())
// app.get('/', (req,res)=>{
//     res.send('Hello World')
// })
// app.listen(3000,()=>{
//     console.log('Server is running on port 3000')
// })
// console.log(name)   
// const name = "Arnav"
// console.log(name)

function outer() {
    const message = "hello from outer";   // variable in outer scope

    function inner() {
        console.log(message);             // inner can access outer's variable
    }

    return inner;
}

outer();  // This will call the inner function and print "hello from outer"


SDFSADF
SF
ASFS
F
ASFSF
ASF
ASDF
S