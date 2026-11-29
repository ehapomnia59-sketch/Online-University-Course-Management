const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token;

    // بيتأكد إن الهيدر فيه توكن
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // بياخد التوكن من الهيدر (بيشيل كلمة Bearer والمسافة)
            token = req.headers.authorization.split(' ')[1];

            // بيفك التوكن ويشوف بياناته
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // بيحط بيانات المستخدم في الـ req عشان نستخدمها بعدين
            req.user = decoded;
            next(); // بيسمح للطلب يكمل
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

// دالة عشان تمنع حد يدخل إلا لو هو أدمن أو دكتور
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: `User role ${req.user.role} is not authorized to access this route` });
        }
        next();
    };
};

module.exports = { protect, authorize };