const mongoose=require('mongoose');
const schema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        minlength:3

    },
    age:{
        type:Number,
        min:0,
        max:100,
        required:true,
    },
    work:{
        type:String,
        enum:["manager","chef","waiter"],
        required:true
    },
    mobile:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true,
        default:"not provided"
    },
    address:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    salary:{
        type:Number,
        required:true,
        default:0
    }
    
},
{
        timestamps:true
    });
 const Person= mongoose.model("person",schema);
 module.exports=Person;