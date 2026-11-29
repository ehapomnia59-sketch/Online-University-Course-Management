const express = require('express');
const router = express.Router();
const { createCourse, getCourses } = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('instructor', 'admin'), createCourse);
router.get('/', getCourses);

module.exports = router;