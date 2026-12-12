const User = require("../models/user");

const auth = async (req, res, next) => {
    const userID=req.session.userID;
    if(!userID){
        return res.status(401).json({
            msg:"user not found, or unauthorized ...."
        });
    }else{
        try {
            const isUser=await User.findById(userID);
            if(!isUser){
                return res.status(401).json({
                    msg:"user not found or unauthorized..."
                });
            }
            next();
        } catch (error) {
            console.log(error);
        }
    }

}

//superuser verification middleware....

const superuser=async (req,res,next) => {
    if(req.session.userID && req.session.userRole=='superuser'){
        next();
    }else{
        return res.status(403).json({
            msg:'only superuser access....'
        })
    }
}
module.exports = {auth,superuser};