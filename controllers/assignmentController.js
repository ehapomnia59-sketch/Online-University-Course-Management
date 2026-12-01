const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');

// 1. الدكتور بيعمل أسايمنت
const createAssignment = async(req, res) => {
    try {
        const { courseId, title, description, deadline } = req.body;

        let fileUrl = null;
        if (req.file) {
            fileUrl = `http://localhost:3000/uploads/${req.file.filename}`;
        }

        const assignment = await Assignment.create({
            course: courseId,
            title,
            description,
            deadline,
            fileUrl
        });

        res.status(201).json({ message: 'Assignment created successfully', assignment });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// 2. الطالب بيشوف الأسايمنتات (مع حالة تسليمه)
const getAssignmentsByCourse = async(req, res) => {
    try {
        const assignments = await Assignment.find({ course: req.params.courseId });

        // بنجيب تسليمات الطالب الحالي (لو هو طالب)
        let submissions = [];
        if (req.user.role === 'student') {
            submissions = await Submission.find({ student: req.user.id });
        }

        // بنربط كل أسايمنت بتسليمته (لو موجودة)
        const result = assignments.map(assignment => {
            const submission = submissions.find(s => s.assignment.toString() === assignment._id.toString());
            return {
                ...assignment._doc,
                mySubmission: submission ? submission : null
            };
        });

        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// 3. الطالب بيسلم الأسايمنت (مع رفع ملف)
const submitAssignment = async(req, res) => {
    try {
        const { assignmentId } = req.body;
        const studentId = req.user.id;

        const existing = await Submission.findOne({ assignment: assignmentId, student: studentId });
        if (existing) return res.status(400).json({ message: 'You already submitted this assignment' });

        if (!req.file) return res.status(400).json({ message: 'Please upload a file' });

        const fileUrl = `http://localhost:3000/uploads/${req.file.filename}`;
        const submission = await Submission.create({ assignment: assignmentId, student: studentId, fileUrl });

        res.status(201).json({ message: 'Assignment submitted successfully', submission });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// 4. الدكتور بيجيب تسليمات أسايمنت معين
const getSubmissions = async(req, res) => {
    try {
        const submissions = await Submission.find({ assignment: req.params.assignmentId })
            .populate('student', 'name email');
        res.status(200).json(submissions);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// 5. الدكتور بيدي درجة للطالب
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

// 6. الدكتور بيحذف تسليم
const deleteSubmission = async(req, res) => {
    try {
        const submission = await Submission.findByIdAndDelete(req.params.id);
        if (!submission) return res.status(404).json({ message: 'Submission not found' });
        res.status(200).json({ message: 'Submission deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// 7. الدكتور يعدل الأسايمنت
const updateAssignment = async(req, res) => {
    try {
        const { title, description, deadline } = req.body;
        const assignment = await Assignment.findByIdAndUpdate(
            req.params.id, { title, description, deadline }, { new: true }
        );
        if (!assignment) return res.status(404).json({ message: 'Assignment not found' });
        res.status(200).json({ message: 'Assignment updated successfully', assignment });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// 8. الدكتور يحذف الأسايمنت (وكل تسليماته)
const deleteAssignment = async(req, res) => {
    try {
        const assignment = await Assignment.findByIdAndDelete(req.params.id);
        if (!assignment) return res.status(404).json({ message: 'Assignment not found' });

        await Submission.deleteMany({ assignment: req.params.id });

        res.status(200).json({ message: 'Assignment and its submissions deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    createAssignment,
    getAssignmentsByCourse,
    submitAssignment,
    getSubmissions,
    gradeSubmission,
    deleteSubmission,
    updateAssignment,
    deleteAssignment
};