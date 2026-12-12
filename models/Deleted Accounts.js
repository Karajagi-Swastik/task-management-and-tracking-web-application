const mongoose=require('mongoose');

const deletedAccountSchema=new mongoose.Schema({
       userName:{
        required:true,
        type:String,
    },
    email:{
        type:String,
        required:true,
    },
    isVerified:{
        type:Boolean,
        default:false,
    },
    password:{
        type:String,
        required:true,
    },
    Utype:{
        type:String,
        enum:['user','superuser'],
        default:'user',
    },
    createdAt:{
        type:Date,
        default:Date.now(),
        expires:60*60*24*30,
    },
   
})

module.exports=mongoose.model('Deleted Accounts',deletedAccountSchema);