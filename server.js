//server.js
//const express = require('express');

import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import bodyParser from 'body-parser';

import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const app = express();
//const PORT = 5000;

const PORT = process.env.PORT || 3000;
const DB_HOST = process.env.DB_HOST;
const DB_USER = process.env.DB_USER;
const DB_PASS = process.env.DB_PASS;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

app.post('/send-email', async (req, res) => {
  //const { name, email, message } = req.body;
  const { token, name, email, message } = req.body;
  const secretKey = '6LfMm50rAAAAAB1tUGArAcPNH4GRoBJCkZvoRFvu';

  try {
    
    const captchaRes = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `secret=${secretKey}&response=${token}`,
      }
    );

    const captchaData = await captchaRes.json();
    console.log("reCAPTCHA verification:", captchaData);

    if (!captchaData.success || captchaData.score < 0.5) {
      return res.status(400).json({ error: "Failed reCAPTCHA verification" });
    }
    
    const transporter = nodemailer.createTransport({
      service: 'gmail', // or use SMTP
      
      //host: DB_HOST, //process.env.SMTP_HOST,
      //port: 587,
      //secure: false,

      auth: {
        //user: 'your-email@gmail.com',
        //pass: 'your-app-password', // use App Password, not your actual Gmail password
        user: DB_USER,
        pass: DB_PASS, 
      },
    });

    await transporter.sendMail({
      from: email,
      to: 'rathod_dhara@yahoo.co.in',
      subject: `Contact Form Message from ${name}`,
      //text: message,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    });

    //res.status(200).json({ success: true, message: 'Email sent successfully!' });
    res.json({ success: true, message: "Form submitted and email sent" });

  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, message: 'Failed to send email' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
