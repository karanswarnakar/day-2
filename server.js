const express = require('express');
const app = express()


app.get("/",(req,res)=>{
    res.send("Welcome, Karan Swarnakar")
})
app.get("/about",(req,res)=>{
    res.send("I am a backend Devloper")
})

app.listen(3000,()=>{
    console.log("Server is running on port: 3000");
})




