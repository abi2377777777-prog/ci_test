const express = require('express')
const app=express()

app.get("/",(req,res)=>{
    res.json({message:'Application Running'});
})
module.exports=app;
