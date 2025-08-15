const nodemailer = require("nodemailer");
const express = require("express");
require("dotenv").config();

const router = express.Router();

// Test route to verify SMTP configuration
router.get("/test-smtp", async (req, res) => {
  try {
    console.log("Testing SMTP connection...");
    await transporter.verify();
    console.log("SMTP connection successful");
    res.status(200).json({
      message: "SMTP connection successful",
      host: "smtp.gmail.com",
      user: process.env.mail,
    });
  } catch (error) {
    console.error("SMTP connection failed:", error);
    res.status(500).json({
      error: "SMTP connection failed",
      details: error.message,
    });
  }
});

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.mail,
    pass: process.env.password,
  },
});

router.post("/send-email", async (req, res) => {
  console.log("Email request received:", req.body);

  const { to, subject, text } = req.body;

  // Validate required fields
  if (!to || !subject || !text) {
    console.error("Missing required fields:", { to, subject, text });
    return res.status(400).json({
      error: "Missing required fields: to, subject, and text are required",
    });
  }

  // Validate email address
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(to)) {
    console.error("Invalid email address:", to);
    return res.status(400).json({
      error: "Invalid email address",
    });
  }

  const mailOptions = {
    from: `"Labs Course" <${process.env.mail}>`,
    to,
    subject,
    text,
  };

  console.log("Attempting to send email with options:", {
    from: mailOptions.from,
    to: mailOptions.to,
    subject: mailOptions.subject,
    textLength: text.length,
  });

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.messageId);
    res.status(200).json({
      message: "Email sent successfully!",
      messageId: info.messageId,
    });
  } catch (error) {
    console.error("Error sending email:", {
      message: error.message,
      code: error.code,
      command: error.command,
    });
    res.status(500).json({
      error: "Failed to send email",
      details: error.message,
    });
  }
});

module.exports = router;