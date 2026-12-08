const express=require('express');
const router=express.Router();
const Person=require('./../models/person');
const mongoose=require('mongoose');
router.post("/",async(req,res)=>{
    try{
        const data=req.body;
         if(!data||typeof data!=="object"||Array.isArray(data)||Object.keys(data).length===0){
           return res.status(400).json("no valid data provided by client to save,try again");
        }
        if(typeof data.age!=="number"||data.age<0){
            return res.status(400).json({message:"age must a number and greater than zero"});
        }
        const person=new Person(data);
        const response=await person.save();
        res.status(201).json({message:"data saved successfully ",response});
        console.log("data saved successfully"); 
    }
    catch(err){
        if(err.code===11000){
            console.log({err:err.message});
        return res.status(409).json({message:"mobile numbre or email id already exists"});
        }
        if(err.name==="ValidationError"){
            console.log(err.message);
            return res.status(400).json({errorname: err.name, message:err.message});
        }
        console.log(err.message);
        return res.status(500).json("internal server error");
    }
});
router.get("/",async(req,res)=>{
    try{
        const response=await Person.find();
        if(response.length===0){
          return  res.status(200).json([]);
        }
        console.log("all data showed to the client");
        res.status(200).json(response);
        
    }catch(err){
        console.log(err.message);
        return res.status(500).json({message : "internal server error",
            error: err.message});
    }
});
router.get("/:key",async(req,res)=>{
    const data=req.params.key;
    if(!mongoose.Types.ObjectId.isValid(data)){
        return res.status(400).json("invalid objectid");
    }
    try{
        const response=await Person.findById(data);
        if(!response){
            return res.status(404).json("details not found");
        }
        console.log("parameterised data showed to the client");
        return res.status(200).json(response);
    }
    catch(err){
        console.log(err.message);
        return res.status(500).json("internal server error");
    }
});
router.get("/work/:work",async(req,res)=>{
    const data=req.params.work;
    try{
        const response=await Person.find({work:data});
        if(response.length===0){
            return res.status(404).json("details not found");
        }
        console.log("same work type consisting data showed to the client");
        return res.status(200).json(response);
    }
    catch(err){
        console.log(err.message);
        return res.status(500).json("internal server error");
    }
});
router.put("/:key",async(req,res)=>{
    const key=req.params.key;
   if(!mongoose.Types.ObjectId.isValid(key)){
    return res.status(400).json({message:"invalid object id"});
   }
   const data=req.body;
   if(!data||Object.keys(data).length===0){
    return res.status(400).json({message:"please provide data for upadation.."});
   }
    try{
        const response=await Person.findByIdAndUpdate(key,data,
            {   
                returnDocument:"after",
                runValidators:true
            }
        )
        if(!response){
            return res.status(404).json({message:"no data found for the id"});
        }
        console.log("data upadted with",req.body);
        console.log("the user's ip address is ",req.ip);
        console.log("method is ",req.method);
        console.log("url is ",req.url);
        console.log("originalUrl is ",req.originalUrl);
        console.log("route parameter is ",req.params);
        console.log("query parameter is  ",req.query);
        // console.log("header is ",req.headers);
        return res.status(200).json(response);

    }
    catch(err){
        console.log(err.message);
        return res.status(500).json("internal server error"
        );
    }

})
router.delete("/:key",async(req,res)=>{
    const key=req.params.key;
    if(!mongoose.Types.ObjectId.isValid(key)){
        return res.status(400).json({message:"invalid object id"});
    }
    try{
        const response=await Person.findByIdAndDelete(key);
        if(!response){
            return res.status(404).json({message:"no data found for the id"});
        }
        console.log("data deleted successfully");
        console.log(req.ip);
        return res.status(200).json(response);
    }catch(err){
        console.log(err.message);
        return res.status(500).json({message:"internal server error"});
    }
});
router.post("/bulk",async(req,res)=>{
    const data=req.body;
    if(!Array.isArray(data)||data.length===0){
        return res.status(400).json({message:"please provide the details to save"});
    }
    try{
        const response=await Person.insertMany(data);
        console.log("bulk data saved by ip:",req.ip);
        return res.status(201).json({message: "data saved successfully",response});
    }
    catch(err){
        console.log(err.message);
        return res.status(500).json("internal server error");
    }
})
module.exports=router;