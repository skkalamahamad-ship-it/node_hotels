const mongoose=require('mongooose');
const schema= new mongoose.schema({
    name:{
        type:String,
        required:true,
        default:"kalam"
    },
    
},{
    timestamps:true
})