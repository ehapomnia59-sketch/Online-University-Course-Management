const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // بيجبر الكود يستخدم DNS بتاع جوجل عشان يحل مشكلة الشبكة

require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const app = express();
const cors = require('cors');

// Middleware
app.use(cors());
app.use(express.json());

// Route أساسي
app.get('/', (req, res) => {
    res.send('Online University Course Management System API is running...');
});

// تشغيل الداتابيز والسيرفر
connectDB();
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});