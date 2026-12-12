const express=require('express');
const route=express.Router();
const {auth}=require('../middleware/auth')
const {changePasswordController,getOtpForgetPassword,forgetPassworController}=require('../controller/securityController')

route.post('/get-otp-forget-password',getOtpForgetPassword);
route.post('/forget-password',forgetPassworController);
route.post("/change-password",auth,changePasswordController);

module.exports= route;