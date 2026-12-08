const mongoose=require('mongoose');
//  const url= 'mongodb://127.0.0.1:27017/employee';
 const url='mongodb+srv://skkalamahamad_db_user:mongoQwerty@cluster0.yjqu33q.mongodb.net/hotels';
mongoose.connect(url);
const db=mongoose.connection;
db.on("connected",()=>{
    console.log("database is connected");
});
db.on("disconnected",()=>{
    console.log("database is disconnected");
});
db.on("error",(err)=>{
    console.log({error:"error occured during database connection",err});
});
module.exports=db;