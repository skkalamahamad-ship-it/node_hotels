const mongoose=require('mongoose');
require('dotenv').config();
const   URL = process.env.URL;
const db=mongoose.connection;
// db.on("connected",()=>{
//     console.log("database is connected");
// });
// db.on("disconnected",()=>{
//     console.log("database is disconnected");
// });
// db.on("error",(err)=>{
//     console.log({error:"error occured during database connection",err});
// });
console.log("URL exists:", !!process.env.URL);

mongoose.connect(URL)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("MongoDB error:", err.message));
module.exports=db;
// console.log("URL loaded:", !!process.env.URL);