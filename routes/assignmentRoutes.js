const express = require('express');
const router = express.Router();
const { createAssignment, getAssignmentsByCourse, submitAssignment, gradeSubmission } = require('../controllers/assignmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

// 1. الدكتور بس اللي يقدر يعمل أسايمنت
router.post('/', protect, authorize('instructor', 'admin'), createAssignment);

// 2. الكل يقدر يشوف الأسايمنتات
router.get('/course/:courseId', protect, getAssignmentsByCourse);

// 3. الطالب بس اللي يقدر يسلم
router.post('/submit', protect, authorize('student'), submitAssignment);

// 4. الدكتور بس اللي يدخل الدرجة
router.put('/grade/:id', protect, authorize('instructor', 'admin'), gradeSubmission);

module.exports = router;