const mongoose=require('mongoose');

const TaskTrackingSchema=new mongoose.Schema({
    status:{
        type:String,
        enum:['pending','in-progress','completed'],
    },
    oldData:{
       type:mongoose.Schema.Types.Mixed,
       default:null,
    },
    NewData:{
       type:mongoose.Schema.Types.Mixed,
       default:null,
    },
    action:{
        type:String,
        enum:['task-created','task-deleted','task-edited','task-status-changed'],
    },
    user:{
        type:String,
    },
    timeStamp:{
        type:Date,
        default:Date.now(),
    }
})

module.exports=mongoose.model('Task Tracking',TaskTrackingSchema);