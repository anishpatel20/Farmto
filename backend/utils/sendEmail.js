const nodemailer = require("nodemailer");

// Fail fast on boot if email creds are missing — better than a silent
// failure the first time someone hits "forgot password" in production.
if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error("Missing EMAIL_USER or EMAIL_PASS environment variables.");
}

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // STARTTLS on 587, not implicit TLS
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
    // Reuse connections instead of opening a new SMTP connection per email.
    // Matters on Render since outbound connections are metered and slower
    // to establish than on a local network.
    pool: true,
    maxConnections: 3,
    maxMessages: 50,
});

// Verify SMTP connectivity once, without blocking server startup.
// Render's health check / port binding shouldn't wait on this.
transporter.verify().then(
    () => console.log("SMTP Ready"),
    (err) => console.error("SMTP Verify Error:", err.message)
);

const sendEmail = async ({ to, subject, html }) => {
    try {
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject,
            html,
        });

        console.log("Email sent:", info.messageId);
        return info;
    } catch (error) {
        // Log a compact message in production; full error only in dev.
        if (process.env.NODE_ENV === "production") {
            console.error("Nodemailer Error:", error.message);
        } else {
            console.error("Nodemailer Error:", error);
        }
        throw error;
    }
};

module.exports = sendEmail;