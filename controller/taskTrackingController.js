const taskTracking=require('../models/TaskTracking');

const trackAllTask=async(req,res)=>{
    const email=req.session.userEmail;
    try {
        const allHistory=await taskTracking.find({user:email});
        console.log(allHistory);
        
        return res.status(200).json({
            msg:'here is all todos histroy...',
            allTracking:allHistory,
        })
    } catch (error) {
        console.log(error);
    }
}

const deleteTrackedTask=async (req,res) => {
    const email=req.session.userEmail;
    const Did=req.params.id;
    if(!Did || !email){
        return res.status(500).json({
            msg:"plz enter valide task id or unauthorized access"
        });
    }
    try {
        const data=await taskTracking.findOneAndDelete({user:email,_id:Did});
        console.log(data);
        
        res.status(201).json({
            msg:"history is deleted...",
            data:data
        });
    } catch (error) {
        console.log(error);
    }
}

module.exports={trackAllTask,deleteTrackedTask}