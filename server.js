require('dotenv').config();
const express=require('express');
const app= express();
const db=require('./db');
const mongoose=require('mongoose');
require('dotenv').config();
app.get("/",(req,res)=>{
    res.status(200).send("hello sir welcome");
});
const bodyParser=require('body-parser');
app.use(bodyParser.json());
const Person=require("./models/person");
const personRoute=require('./routes/personRoutes'); 
app.use("/person",personRoute);
const PORT=process.env.PORT||3000;
app.listen(PORT,()=>{{
    console.log(`server is live on ${PORT}`);
}});
