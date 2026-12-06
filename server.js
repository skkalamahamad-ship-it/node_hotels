const express=require('express');
const app= express();
const db=require('./db');
const mongoose=require('mongoose');
app.get("/",(req,res)=>{
    res.status(200).send("hello sir welcome");
});
const bodyParser=require('body-parser');
app.use(bodyParser.json());
const Person=require("./models/person");
const personRoute=require('./routes/personRoutes'); 
app.use("/person",personRoute);
app.listen(3000,()=>{{
    console.log("server is live on 3000");
}});