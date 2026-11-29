const express = require('express');
const router = express.Router();
const { createCourse, getCourses } = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/authMiddleware');

// الكورس ده يتعمل بس لو المستخدم دكتور أو أدمن
router.post('/', protect, authorize('instructor', 'admin'), createCourse);
router.get('/', getCourses);

module.exports = router;