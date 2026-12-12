const amqp = require('amqplib');
const mail = require('nodemailer');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });


const transport = mail.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
    }
});


const sendAccountServiceMail = async (subject, user) => {
    try {
        const sendAccountMail = {
            from: process.env.MAIL_USER,
            to: user,
            sub: subject,
            html: `
         
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Account Recovered Successfully</title>
</head>

<body style="margin:0; padding:0; background-color:#f4f6f9;
             font-family:Arial, Helvetica, sans-serif;">

    <table width="100%" cellpadding="0" cellspacing="0"
           style="background-color:#f4f6f9; padding:30px 10px;">

        <tr>
            <td align="center">

                <table width="600" cellpadding="0" cellspacing="0"
                       style="max-width:600px; background:#ffffff;
                              border-radius:10px; overflow:hidden;">

                    <!-- Header -->
                    <tr>
                        <td align="center"
                            style="background:#16a34a; padding:30px;
                                   color:#ffffff;">

                            <h1 style="margin:0; font-size:26px;">
                                Account Recovered!
                            </h1>

                            <p style="margin:10px 0 0; font-size:14px;">
                                Your account has been successfully restored.
                            </p>

                        </td>
                    </tr>

                    <!-- Content -->
                    <tr>
                        <td style="padding:35px 30px; color:#333333;">

                            <h2 style="font-size:20px;">
                                Hello ${user},
                            </h2>

                            <p style="font-size:15px; line-height:1.7;">
                                We are pleased to inform you that your
                                account with TaskFlow has been
                                successfully recovered.
                            </p>

                            <p style="font-size:15px; line-height:1.7;">
                                Your account has been restored, and you
                                can now access your account and use the
                                available services as usual.
                            </p>

                            <!-- Success Message -->
                            <table width="100%" cellpadding="0" cellspacing="0"
                                   style="background:#ecfdf5;
                                          border:1px solid #a7f3d0;
                                          border-radius:6px;
                                          margin:25px 0;">

                                <tr>
                                    <td style="padding:18px; color:#065f46;">

                                        <strong>
                                            ✓ Account Recovery Successful
                                        </strong>

                                        <p style="margin:8px 0 0;
                                                  font-size:14px;">
                                            Your account is active and
                                            successfully restored.
                                        </p>

                                    </td>
                                </tr>

                            </table>

                            <p style="font-size:15px; line-height:1.7;">
                                You can now log in using your registered
                                email address and password.
                            </p>

                            <p style="font-size:15px; line-height:1.7;">
                                If you did not request this account
                                recovery, please contact our support
                                team immediately to secure your account.
                            </p>

                            <p style="font-size:15px; line-height:1.7;">
                                Thank you for choosing TaskFlow.
                                We are happy to have you back!
                            </p>

                            <p style="font-size:15px; line-height:1.7;">
                                Best Regards,<br>
                                <strong>TaskFlow Team</strong>
                            </p>

                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td align="center"
                            style="background:#f8fafc; padding:20px;
                                   color:#64748b; font-size:12px;">

                            <p style="margin:5px;">
                                © 2026 TaskFlow. All rights reserved.
                            </p>

                            <p style="margin:5px;">
                                This is an automated notification email.
                                Please do not reply.
                            </p>

                            <p style="margin:5px;">
                                Need help? Contact:
                                ${process.env.MAIL_USER}
                            </p>

                        </td>
                    </tr>

                </table>

            </td>
        </tr>

    </table>

</body>
</html>



            `,
        };
        await transport.sendMail(sendAccountMail);
    } catch (error) {
        console.error(error);
    }
}

const AccountServiceConsumer = async () => {
    try {
        const connection = await amqp.connect(process.env.AMQP_CONNECT);
        const channel = await connection.createChannel();
        const exhchange = 'accountExchange';
        const queue = 'RecoveryAccountQ';
        const exchangeType = 'topic';

        await channel.assertExchange(exhchange, exchangeType, { durable: true });
        await channel.assertQueue(queue, { durable: true });
        await channel.bindQueue(queue, exhchange, "Recovery.*");

        await channel.consume(queue, (message) => {
            if (message != null) {
                try {
                    const data = JSON.parse(message.content);
                    const subject = data.subject;
                    const email = data.email;
                    sendAccountServiceMail(subject, email);
                } catch (error) {
                    console.error(error);
                }
            }
        })

    } catch (error) {
        console.error(error);
    }
}

AccountServiceConsumer();