const amqp = require('amqplib')
const mail = require('nodemailer');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const transport = mail.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
});

const sendSecurityEmail = async (email, subject) => {
    try {
        const data = {
            from: process.env.MAIL_USER,
            to: email,
            sub: subject,
            html:
                `       
<!DOCTYPE html>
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

        .success {
            background: #f3f2eb;
            padding: 22px;
            text-align: center;
            border-radius: 8px;
            margin: 25px 0;
        }

        .success h1 {
            color: #526b50;
            margin: 0;
            font-size: 24px;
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
            Your TaskFlow account password has been
            successfully changed.
        </p>

        <div class="success">
            <h1>Password Updated!</h1>
            <p>Your account is now secured with your new password.</p>
        </div>

        <p>
            If you made this change, no further action is required.
            You can continue using your TaskFlow account with your
            new password.
        </p>

        <p>
            <strong>Didn't change your password?</strong><br>
            If you did not make this change, your account security
            may be at risk. Please reset your password immediately
            or contact our support team.
        </p>

        <div class="footer">
            Regards,<br>
            <strong>TaskFlow Team</strong><br><br>
            © 2026 TaskFlow. All rights reserved.
        </div>

    </div>

</body>
</html>
`
        }

        await transport.sendMail(data);

    } catch (error) {
        console.error(error);
    }
}

const securityServices = async () => {
    try {
        const connection = await amqp.connect(process.env.AMQP_CONNECT);
        const chennal = await connection.createChannel();
        const queue = 'security';
        await chennal.assertQueue(queue,{durable:true})
        await chennal.consume(queue, async (message) => {
            if (message != null) {
                try {
                    const { email, subject } = JSON.parse(message.content);
                    console.log(email, subject);
                    await sendSecurityEmail(email, subject);
                    chennal.ack(message);
                } catch (error) {
                    console.error(error);
                }
            }
        })
       
    } catch (error) {
        console.error(error);
    }
}

securityServices();

