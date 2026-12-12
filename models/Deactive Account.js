const mongoose=require('mongoose');

const deactivedAccountSchema=new mongoose.Schema({
       userName:{
        required:true,
        type:String,
    },
    email:{
        type:String,
        required:true,
        unique:true,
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
    },
   
})

module.exports=mongoose.model('Deactived Accounts',deactivedAccountSchema);