const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');

// 1. الدكتور بيعمل أسايمنت
const createAssignment = async(req, res) => {
    try {
        const { courseId, title, description, deadline } = req.body;
        const assignment = await Assignment.create({ course: courseId, title, description, deadline });
        res.status(201).json({ message: 'Assignment created successfully', assignment });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// 2. الطالب بيشوف الأسايمنتات بتاعة كورس
const getAssignmentsByCourse = async(req, res) => {
    try {
        const assignments = await Assignment.find({ course: req.params.courseId });
        res.status(200).json(assignments);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// 3. الطالب بيسلم الأسايمنت
const submitAssignment = async(req, res) => {
    try {
        const { assignmentId, fileUrl } = req.body;
        const studentId = req.user.id;

        // بنتأكد إنه مسلمش قبل كده
        const existing = await Submission.findOne({ assignment: assignmentId, student: studentId });
        if (existing) return res.status(400).json({ message: 'You already submitted this assignment' });

        const submission = await Submission.create({ assignment: assignmentId, student: studentId, fileUrl });
        res.status(201).json({ message: 'Assignment submitted successfully', submission });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// 4. الدكتور بيدي درجة للطالب
const gradeSubmission = async(req, res) => {
    try {
        const { grade } = req.body;
        const submission = await Submission.findByIdAndUpdate(req.params.id, { grade }, { new: true });
        if (!submission) return res.status(404).json({ message: 'Submission not found' });

        res.status(200).json({ message: 'Grade updated successfully', submission });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { createAssignment, getAssignmentsByCourse, submitAssignment, gradeSubmission };