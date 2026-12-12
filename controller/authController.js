const session=require("express-session");
const bcrypt=require('bcryptjs');
const User= require('../models/user')
const OTP=require('../models/OTP');
const {sendOTPMail}=require('../util/mail');

exports.registerUser=async(req,res)=>{
    const {userName,password,email}=req.body;
    let userExist= await User.findOne({email});
    if(userExist){
        return res.status(400).json('User Already exist...');
    }
    const salt=await bcrypt.genSalt(parseInt(process.env.SALT))
    const hashedPasswd=await bcrypt.hash(password,salt);
    try {
        const user=await User.create({userName:userName,password:hashedPasswd,email});
        const otp=Math.floor(100000+Math.random()*900000).toString();
        console.log("otp is"+otp);
        const action='User verification otp';
        await OTP.create({email,otp,action});
        await sendOTPMail(email,otp,action);
        res.status(201).json({
            msg:'user is created...',
            email:user.email
        }        
);
    } catch (error) {
        console.error(error);
    }
}

exports.verifyOTP=async(req,res)=>{
    const {email,otp}=req.body;
    const otpRec=await OTP.find({email,otp});
    if(!otpRec){
        return res.status(400).json({
            error:'Invalid otp or mail'
        })
    }

    const user=await User.findOneAndUpdate({email},{isVerified:true});

    await OTP.findOneAndUpdate({email});
    return res.status(200).json({
        msg:'account is verified.....',
    })

    
}

exports.loginUser=async(req,res)=>{
    const {email,password} =req.body;
   
    if(!email || !password){
        return res.status(400).json({
            msg:'plz enter and password...'
        })
    }

    const user=await User.findOne({email});
    if(!user){
        return res.status(401).json({
            error:'Invaild user credencial..'
        });
    }
    const isMatch=await bcrypt.compare(password,user.password);

    if(isMatch){
        req.session.userEmail=user.email;
        req.session.userRole=user.Utype;
        req.session.userID=user.id;
        return res.status(200).json({
            msg:'login successfully done....',
            session_id:req.session.userID,
            session_email:req.session.userEmail,
            session_Role:req.session.userRole,
        })
    }else{
         return res.status(400).json({
            error:'Invaild user crendencial..'
        });
    }
   
}

exports.logoutUser=async(req,res)=>{
    console.log("logout route is working");
    
    const user=req.session.userID;
    if(!user){
        return res.status(201).json({
            msg:"user not present"
        })
    }
    req.session.destroy((err)=>{
        if(err){
            return res.status(500).json({
            success:'false',
            msg:'logout failde..'
        });
        }
       
    })
    res.clearCookie('connect-sid');
    return res.status(200).json({
        success:true,
        msg:"logut successfully..."
    });
}