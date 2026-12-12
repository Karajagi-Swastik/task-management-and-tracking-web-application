const mail = require('../util/mail');
const OTP = require('../models/OTP');
const DeletedAccount = require('../models/Deleted Accounts');
const User = require('../models/user')
const DeactivateAccount = require('../models/Deactive Account')
const amqp = require('amqplib');



const accountServices = async (email, subject, routeKey) => {
    try {
        const connection = await amqp.connect(process.env.AMQP_CONNECT);
        const channel = await connection.createChannel();
        const exchange = "accountExchange";
        const exchangeType = 'topic';

        const message = {email,subject};
        await channel.assertExchange(exchange, exchangeType, { durable: true });
        await channel.publish(exchange, routeKey, Buffer.from(JSON.stringify(message)), { persistent: true });

        setTimeout(() => {
            connection.close();
        }, 1500);


    } catch (error) {
        console.error(error);
    }
}

const accountGateway = async (req, res) => {
    const { email, action } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    mail.sendOTPMail(email, otp, action);
    await OTP.create({ email, otp, action });
    res.status(200).json({
        msg: "otp mail is sent to your mail address...."
    });
}


const deleteAccount = async (req, res) => {
    const { email, otp } = req.body;
    const isPresent = await OTP.findOne({ email, otp });

    if (!isPresent) {
        return res.status(500).json({
            msg: 'something is wrong....'
        });
    }
    const user = await User.findOne({ email });
    console.log(user);
    
    if (!user) {
        return res.status(404).json({
            msg: "user not found...",
            success: false,
        })
    }
    console.log(user);
    const DeletedUser = await DeletedAccount.create({
        userName: user.userName,
        email: user.email,
        Utype: user.Utype,
        isVerified: user.isVerified,
        password: user.password
    });
    await user.deleteOne();
    const subject = "deletion of account";
    const routeKey = 'Deletion.account'
    await accountServices(email, subject, routeKey);
    return res.status(500).json({
        msg: "account is deleted....",
        data: DeletedUser,
    })
}

const deactiveAccount = async (req, res) => {
    try {
        const { email, otp } = req.body;
        if (!email || !otp) {
            res.status(400).json({
                msg: "email and otp required",
                success: false,
            });
        }
        const isValidOTP = await OTP.findOne({ email, otp });
        if (!isValidOTP) {
            res.status(400).json({
                msg: "something went wrong....",
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                msg: "user not found...",
                success: false,
            })
        }

        const deactivedUser = await DeactivateAccount.create({
            email: user.email,
            userName: user.userName,
            Utype: user.Utype,
            password: user.password,
            isVerified: user.isVerified
        });

        await user.deleteOne();
        const subject = "deactivation of account";
        const routeKey = 'Deactivate.account'
        await accountServices(email, subject, routeKey);
        return res.status(200).json({
            msg: "your account is deactived.....",
            data: deactivedUser,
            success: true
        });
    } catch (error) {
        console.log(error)
    }
}


const updateAccountInfo = async (req, res) => {
    const { email, userName, otp } = req.body;
    const isPresent = await User.findOne({ email });
    console.log("\t record:" + isPresent);
    const rOtp = await OTP.findOne({ email, otp });


    if (!isPresent || !rOtp) {
        return res.status(500).json({
            msg: "user not present or otp is not present "
        });
    }

    const data = await User.findOneAndUpdate({ email }, { email, userName }, { returnDocument: 'after' });
    const subject = "updation of account";
    const routeKey = 'Update.account'
    await accountServices(email, subject, routeKey);
    res.status(201).json({
        msg: "your account data has been updated...",
        oldInfo: isPresent,
        newInfo: data
    });
}

const recoverAccount = async (req, res) => {
    const { email, otp } = req.body;
    const isOtpPresent = await OTP.findOne({ email, otp });
    const isAcPresent = await DeactivateAccount.findOne({ email });
    if (!isAcPresent || !isOtpPresent) {
        return res.status(500).json({
            msg: "something went wrong...",
        });
    }

    const user = await User.create({
        userName: isAcPresent.userName,
        email: isAcPresent.email,
        Utype: isAcPresent.Utype,
        isVerified: isAcPresent.isVerified,
        password: isAcPresent.password
    });
    await isAcPresent.deleteOne();
    const subject = "deactivation of account";
    const routeKey = 'Recovery.account'
    await accountServices(email, subject, routeKey);

    return res.status(201).json({
        msg: 'your account is back....',
        data: user,
    });

}

module.exports = { deleteAccount, deactiveAccount, updateAccountInfo, recoverAccount, accountGateway }


