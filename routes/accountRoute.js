const express=require('express');
const { auth } = require('../middleware/auth');
const {deleteAccount, deactiveAccount, updateAccountInfo, recoverAccount, accountGateway}=require('../controller/accountController')
const route=express.Router();

route.delete('/delete-account',auth,deleteAccount);
route.post('/deactive-account',auth,deactiveAccount);
route.put('/update-account',auth,updateAccountInfo);
route.post('/recover-account',recoverAccount);
route.post('/account-gateway',accountGateway)
module.exports=route;