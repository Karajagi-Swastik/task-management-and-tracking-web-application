const OTP = require('../models/OTP');
const user = require('../models/user');
const mail = require('../util/mail');
const bcrypt = require('bcryptjs');

const amqp = require('amqplib');

const securityServices = async (email) => {
    try {
        const connection=await amqp.connect(process.env.AMQP_CONNECT);
        const channel=await connection.createChannel();

        const exchange="Security";
        const queue="security";
        const route="routeKey";

        await channel.assertExchange(exchange,"direct",{durable:true});
        await channel.assertQueue(queue,{durable:true});
        await channel.bindQueue(queue,exchange,route);
        const subject="Your password has been changed..."
        const message={email,subject};
        console.log("mail send");
        
        await channel.publish(exchange,route,Buffer.from(JSON.stringify(message)));


        setTimeout(() => {
            connection.close();
        }, 1500);

    } catch (error) {
        console.error(error);
    }
}

const getOtpForgetPassword = async (req, res) => {
    try {
        const { email, action } = req.body;
        if (!email || !action) {
            return res.status(500).json({
                msg: "plz enter email and action....",
                success: false,
            });
        }
        const isUserPresent = await user.findOne({ email });
        if (!isUserPresent) {
            return res.status(500).json({
                msg: "user not found....",
                success: false,
            });
        }
        const otp = Math.floor(100000 + Math.random() * 900000);
        await OTP.create({ email, otp, action });
        mail.sendOTPMail(email, otp, action);
        return res.status(200).json({
            msg: "the otp mail is sent to your mail address..",
            success: true,
        })
    } catch (error) {
        console.error(error);
    }
}

const forgetPassworController = async (req, res) => {
    const { email, otp, newpassword } = req.body;
    try {
        if (!email || !otp || !newpassword) {
            return res.status(501).json({
                msg: "plz enter email, new password and otp.....",
                success: false,
            });
        }
        const isValideOtp = await OTP.findOne({ email, otp });
        if (!isValideOtp) {
            return res.status(404).json({
                msg: "otp not found...",
                success: false
            });
        }
        const salt = await bcrypt.genSalt(parseInt(process.env.SALT));
        const newPassword = await bcrypt.hash(newpassword, salt);
        await user.findOneAndUpdate({ email }, { password: newPassword }, { returnDocument: 'after' });
        securityServices(email);
        return res.status(201).json({
            msg: "the password has beed changed....",
            success: true,
        })
    } catch (error) {
        console.error(error);
    }
}

const changePasswordController = async (req, res) => {
    const isUserPresent = req.session.userID;
    if (!isUserPresent) {
        return res.status(404).json({
            msg: " plz login .... ..",
            success: false
        })
    }
    const { oldPassword, newPassword, newPasswd } = req.body;
    if (!oldPassword || !newPassword || !newPasswd) {
        return res.status(404).json({
            msg: "plz enter email and old password",
            success: false,
        })
    }
    if (newPassword !== newPasswd) {
        return res.status(501).json({
            msg: "both new password not matching....",
            success: false,
        });
    }
    const salt = await bcrypt.genSalt(parseInt(process.env.SALT));
    const password = await bcrypt.hash(newPasswd, salt);
    await user.findByIdAndUpdate(isUserPresent, { password: password });
    const email = req.session.userEmail;
    securityServices(email);
    req.session.destroy();

    return res.status(200).json({
        msg: "your password has been changed... plz login again....",
        success: true,
    })
}


module.exports = { changePasswordController, forgetPassworController, getOtpForgetPassword };

