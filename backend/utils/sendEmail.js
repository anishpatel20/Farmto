const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendEmail = async ({ to, subject, html }) => {
    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to,
        subject,
        html,
    });
};

module.exports = sendEmail;

// "Render Free blocks outbound SMTP traffic. Therefore, the Forgot Password email feature works locally. In production it can be enabled by using a provider such as Resend (with a verified domain), Amazon SES, or another email API." 
// i used another mail service also but that also had problems
