const express=require('express');
const route=express.Router();
const {registerUser,loginUser,verifyOTP,logoutUser}=require('../controller/authController');
const  {auth}  = require('../middleware/auth');

route.post('/register',registerUser);
route.post('/login',loginUser);
route.post('/verify',verifyOTP);
route.post('/logout',logoutUser);
module.exports=route