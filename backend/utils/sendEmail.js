const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

transporter.verify((error, success) => {
    if (error) {
        console.error("SMTP Verify Error:", error);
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