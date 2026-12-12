const amqp = require('amqplib');
const mail = require('nodemailer');

const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const transport = mail.createTransport({
  service: 'gmail',
  port: 587,
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  }
});



const sendTaskUpdate = async (user, sub, data) => {
  try {
    const sendTaskUpdateMail = {
      from: process.env.MAIL_USER,
      to: user,
      subject: sub,
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Task Notification</title>
</head>

<body style="margin:0; padding:0; background-color:#f4f6fa;
font-family:Arial,Helvetica,sans-serif; color:#263247;">

  <table width="100%" cellpadding="0" cellspacing="0"
    border="0" style="background:#f4f6fa; padding:35px 12px;">
    <tr>
      <td align="center">

        <table width="600" cellpadding="0" cellspacing="0"
          border="0" style="max-width:600px; width:100%;
          background:#ffffff; border-radius:12px; overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background:#263b80; padding:30px 35px;
              text-align:center; color:#ffffff;">
              <h1 style="margin:0; font-size:25px;
                letter-spacing:0.3px;">
                TaskFlow
              </h1>
              <p style="margin:8px 0 0; font-size:13px;
                color:#dce4ff;">
                Stay organized. Stay productive.
              </p>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding:35px;">

              <h2 style="margin:0 0 12px; font-size:22px;
                color:#263247;">
                Hello ${user}! 👋
              </h2>

              <p style="font-size:15px; line-height:1.7;
                color:#596579; margin:0 0 22px;">
                We wanted to keep you in the loop!
                There's been an update regarding a task
                in your Task Management System.
              </p>

              <!-- Action Badge -->
              <table cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="background:#e9efff; color:#344da3;
                    padding:9px 16px; border-radius:20px;
                    font-size:12px; font-weight:bold;">
                    ${sub} TASK
                  </td>
                </tr>
              </table>

              <h3 style="font-size:17px; color:#263247;
                margin:25px 0 15px;">
                Task Overview
              </h3>

              <!-- Task Details Card -->
              <table width="100%" cellpadding="0" cellspacing="0"
                border="0" style="background:#f8f9fc;
                border:1px solid #e8ebf2; border-radius:9px;">

                <tr>
                  <td style="padding:20px;">

                    <p style="margin:0 0 7px; font-size:12px;
                      color:#8993a5; font-weight:bold;">
                      TASK TITLE
                    </p>

                    <p style="margin:0 0 20px; font-size:17px;
                      font-weight:bold; color:#263247;">
                      ${data.title}
                    </p>

                    <p style="margin:0 0 7px; font-size:12px;
                      color:#8993a5; font-weight:bold;">
                      DESCRIPTION
                    </p>

                    <p style="margin:0 0 20px; font-size:14px;
                      line-height:1.7; color:#596579;">
                      ${data.description}
                    </p>

                    <table width="100%" cellpadding="0"
                      cellspacing="0" border="0">
                      <tr>
                        <td style="padding:13px;
                          background:#fff4e5;
                          border-radius:7px;">
                          <p style="margin:0 0 5px;
                            font-size:11px; color:#a36a20;
                            font-weight:bold;">
                            DEADLINE
                          </p>
                          <p style="margin:0; font-size:15px;
                            font-weight:bold; color:#8a5310;">
                            📅 ${data.deadline}
                          </p>
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>
              </table>

              <!-- Activity Information -->
              <h3 style="font-size:16px; color:#263247;
                margin:28px 0 14px;">
                Activity Information
              </h3>

              <table width="100%" cellpadding="0"
                cellspacing="0" border="0">

                <tr>
                  <td style="padding:10px 0; font-size:14px;
                    color:#8993a5;">
                    Performed By
                  </td>
                  <td align="right" style="padding:10px 0;
                    font-size:14px; color:#263247;
                    font-weight:bold;">
                    ${user}
                  </td>
                </tr>

                <tr>
                  <td style="padding:10px 0; font-size:14px;
                    color:#8993a5;">
                    Activity Date
                  </td>
                  <td align="right" style="padding:10px 0;
                    font-size:14px; color:#263247;
                    font-weight:bold;">
                    ${new Date().toLocaleString()}
                  </td>
                </tr>

              </table>

              <!-- Friendly Message -->
              <table width="100%" cellpadding="0" cellspacing="0"
                border="0" style="margin-top:25px;
                background:#eef5ff; border-radius:8px;">
                <tr>
                  <td style="padding:17px 20px;">
                    <p style="margin:0; font-size:14px;
                      line-height:1.7; color:#405477;">
                      <strong>A little reminder:</strong><br>
                      Staying updated helps everyone stay
                      on the same page. Please review the
                      information above and take action
                      if needed.
                    </p>
                  </td>
                </tr>
              </table>

              <p style="font-size:14px; line-height:1.7;
                color:#596579; margin:28px 0 5px;">
                Thanks for being part of the team!
              </p>

              <p style="font-size:14px; line-height:1.7;
                color:#263247; margin:0;">
                Warm regards,<br>
                <strong>TaskFlow Team</strong>
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f8f9fc;
              border-top:1px solid #edf0f5;
              padding:22px 30px; text-align:center;">

              <p style="font-size:12px; color:#8993a5;
                line-height:1.6; margin:0 0 8px;">
                This is an automated notification from
                your Task Management System.
              </p>

              <p style="font-size:12px; color:#a4adbb;
                margin:0;">
                © 2026 TaskFlow. All rights reserved.
              </p>

              <p style="font-size:11px; color:#a4adbb;
                margin:10px 0 0;">
                Please do not reply directly to this email.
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
    await transport.sendMail(sendTaskUpdateMail);
    console.log("mail is sented...");

  } catch (error) {
    console.error(error);
  }
}

const taskMsgComsumer = async () => {
  try {
    const connection = await amqp.connect(process.env.AMQP_CONNECT);
    const channel = await connection.createChannel();

    const queue = "TaskService";
    await channel.assertQueue(queue, { durable: true });
    channel.consume(queue, async (message) => {
      if (message != null) {
        try {
          const data = JSON.parse(message.content);
          const user = data.user;
          const sub = data.action;
          const infor = data.info;
          await sendTaskUpdate(user, sub, infor);
          console.log("mail exp is going...");
        } catch (error) {
          console.log(error);
        }


        channel.ack(message);
      }
    });

  } catch (error) {
    console.error(error);
  }
  setTimeout(() => {
    connection.close();
  }, 1500);
}

taskMsgComsumer();

