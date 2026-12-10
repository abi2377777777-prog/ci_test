const express = require('express')
const app=express()

app.get("/",(req,res)=>{
    res.json({message:'Application is Running'});
})
module.exports=app;
