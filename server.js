const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const app = express();
const cors = require('cors');

// Middleware
app.use(cors());
app.use(express.json());

// عشان نخلي الملفات المرفوعة متاحة للعرض
app.use('/uploads', express.static('uploads'));

// استدعاء الميدل وير
const { protect } = require('./middleware/authMiddleware');

// Routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Route أساسي
app.get('/', (req, res) => {
    res.send('Online University Course Management System API is running...');
});

// Route محمي (مش أي حد يقدر يدخله)
app.get('/api/protected', protect, (req, res) => {
    res.json({ message: 'You accessed a protected route!', user: req.user });
});

// Course Routes
const courseRoutes = require('./routes/courseRoutes');
app.use('/api/courses', courseRoutes);

// Assignment Routes
const assignmentRoutes = require('./routes/assignmentRoutes');
app.use('/api/assignments', assignmentRoutes);

// تشغيل الداتابيز والسيرفر
connectDB();
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});