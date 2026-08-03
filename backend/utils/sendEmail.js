const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
    connectionTimeout: 10000, // 10 sec
    greetingTimeout: 10000,
    socketTimeout: 10000,
});

transporter.verify((err, success) => {
    if (err) {
        console.error("SMTP Verify Error:", err);
    } else {
        console.log("SMTP Ready");
    }
});
// const sendEmail = async ({ to, subject, html }) => {
//     await transporter.sendMail({
//         from: process.env.EMAIL_USER,
//         to,
//         subject,
//         html,
//     });
// };


const sendEmail = async ({ to, subject, html }) => {
    try {
        console.log("Sending email...");

        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject,
            html,
        });

        console.log("Email sent:", info.messageId);

    } catch (error) {
        console.error("Nodemailer Error:");
        console.error(error);
        throw error;
    }
};

module.exports = sendEmail;