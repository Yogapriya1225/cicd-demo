// const express = require('express')

// const app = express()

// const newapi = express()
// app.use(newapi)

// app.get('/hello',(req, res)=>{
//     res.status(200).json({
//         message:"Hello Students"
//     })
// })

// newapi.get('/hii', (req, res) =>{
//     res.status(200).json({
//         message:"This is an API testing"
//     })
// })

// module.exports = { app, newapi };

function add(a, b){
    return a+b+a;
}
module.exports=add;