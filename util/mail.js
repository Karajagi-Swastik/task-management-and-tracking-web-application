const mail = require('nodemailer');
const dotenv=require('dotenv');
dotenv.config();

const transport = mail.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
    }
});

const sendOTPMail = async (email, otp,action) => {
    try {

        const sendMail = {
            from: process.env.MAIL_USER,
            to: email,
            subject: action,
            html: `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <style>
        body {
            margin: 0;
            padding: 30px 15px;
            background-color: #f5f4ef;
            font-family: Arial, Helvetica, sans-serif;
        }

        .container {
            max-width: 450px;
            margin: auto;
            background: #ffffff;
            padding: 35px;
            border-radius: 10px;
            border: 1px solid #e8e6df;
            animation: fadeIn 0.8s ease;
        }

        h2 {
            color: #526b50;
            margin-bottom: 25px;
        }

        h3 {
            color: #343a32;
            font-size: 18px;
        }

        p {
            color: #77766f;
            font-size: 14px;
            line-height: 1.8;
        }

        .otp {
            background: #f3f2eb;
            padding: 22px;
            text-align: center;
            border-radius: 8px;
            margin: 25px 0;
            transition: background 0.3s ease;
        }

        .otp:hover {
            background: #e8ecdf;
        }

        .otp h1 {
            color: #526b50;
            letter-spacing: 10px;
            margin: 0;
            font-size: 30px;
        }

        .footer {
            margin-top: 25px;
            border-top: 1px solid #eeeeea;
            padding-top: 15px;
            font-size: 12px;
            color: #aaa99f;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(12px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @media(max-width: 480px) {
            .container {
                padding: 25px 20px;
            }
        }
    </style>
</head>

<body>

    <div class="container">

        <h2>TaskFlow</h2>

        <h3>Hello ${email},</h3>

        <p>
            We received a request to log in to your account.
            Please use the OTP below to complete your ${action}.
        </p>

        <div class="otp">
            <p>YOUR ${action} OTP</p>
            <h1>${otp}</h1>
        </div>

        <p>
            This OTP is valid for 5 minutes.
            Please do not share it with anyone.
        </p>

        <p>
            If you did not request this ${action},
            you can safely ignore this email.
        </p>

        <div class="footer">
            Regards,<br>
            <strong>TaskFlow Team</strong><br><br>
            © 2026 TaskFlow. All rights reserved.
        </div>

    </div>

</body>
</html>`
            ,
        };
        transport.sendMail(sendMail);
        console.log('this is otp sending mail and otp is ' + otp + 'for this mail' + email);
    } catch (error) {
        console.error(error);
    }
}


module.exports = { sendOTPMail }