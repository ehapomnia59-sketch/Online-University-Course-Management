const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
    createAssignment,
    getAssignmentsByCourse,
    submitAssignment,
    getSubmissions,
    gradeSubmission,
    deleteSubmission,
    updateAssignment,
    deleteAssignment
} = require('../controllers/assignmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

// إعدادات رفع الملفات
const storage = multer.diskStorage({
    destination: function(req, file, cb) { cb(null, 'uploads/'); },
    filename: function(req, file, cb) { cb(null, Date.now() + path.extname(file.originalname)); }
});
const upload = multer({ storage: storage });

// Routes
// ضفنا upload.single('file') للدكتور عشان يرفع ورقة الأسئلة
router.post('/', protect, authorize('instructor', 'admin'), upload.single('file'), createAssignment);

router.get('/course/:courseId', protect, getAssignmentsByCourse);
router.post('/submit', protect, authorize('student'), upload.single('file'), submitAssignment);
router.get('/submissions/:assignmentId', protect, authorize('instructor', 'admin'), getSubmissions);
router.put('/grade/:id', protect, authorize('instructor', 'admin'), gradeSubmission);
router.delete('/submission/:id', protect, authorize('instructor', 'admin'), deleteSubmission);

// راوتس تعديل وحذف الأسايمنت نفسه
router.put('/:id', protect, authorize('instructor', 'admin'), updateAssignment);
router.delete('/:id', protect, authorize('instructor', 'admin'), deleteAssignment);

module.exports = router;