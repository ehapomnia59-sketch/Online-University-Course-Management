const Course = require('../models/Course');

// دالة إنشاء الكورس
const createCourse = async(req, res) => {
    try {
        const { title, description, credits } = req.body;
        const instructorId = req.user.id;

        const course = await Course.create({
            title,
            description,
            credits,
            instructor: instructorId
        });

        res.status(201).json({ message: 'Course created successfully', course });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// دالة عرض الكورسات (دي اللي كانت ناقصة)
const getCourses = async(req, res) => {
    try {
        const courses = await Course.find().populate('instructor', 'name email');
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// تصدير الدالتين
module.exports = { createCourse, getCourses };