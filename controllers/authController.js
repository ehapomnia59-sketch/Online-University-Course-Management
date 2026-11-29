const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const register = async(req, res) => {
    try {
        const { name, email, password, role } = req.body;

        let user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: role || 'student'
        });

        res.status(201).json({ message: 'User registered successfully' });

    } catch (error) {
        console.log("Register Error:", error);
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

const login = async(req, res) => {
    try {
        console.log("Login started");

        const { email, password } = req.body;

        console.log("Searching for user...");

        const user = await User.findOne({ email });

        console.log("User found:", !!user);

        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user._id, role: user.role },
            process.env.JWT_SECRET, { expiresIn: '1d' }
        );

        console.log("Login successful");

        res.status(200).json({
            token,
            role: user.role
        });

    } catch (error) {
        console.log("Login Error:", error);

        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

module.exports = { register, login };