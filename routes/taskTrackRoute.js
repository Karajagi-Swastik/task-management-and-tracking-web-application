const express=require('express');
const route=express.Router();
const{trackAllTask,deleteTrackedTask}=require('./../controller/taskTrackingController')
const {auth}=require('./../middleware/auth');

route.get('/track-all-task',auth,trackAllTask);
route.delete('/delete-history/:id',auth,deleteTrackedTask);

module.exports=route;