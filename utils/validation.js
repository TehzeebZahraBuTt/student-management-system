const { body, validationResult } = require('express-validator');

// Validation rules for user registration
const registerValidation = [
    body('username')
        .trim()
        .isLength({ min: 3 })
        .withMessage('Username must be at least 3 characters long')
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username can only contain letters, numbers, and underscores'),
    
    body('email')
        .trim()
        .isEmail()
        .withMessage('Please enter a valid email address')
        .normalizeEmail(),
    
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),
    
    body('confirmPassword')
        .custom((value, { req }) => value === req.body.password)
        .withMessage('Passwords do not match'),
    
    body('fullName')
        .trim()
        .notEmpty()
        .withMessage('Full name is required')
        .isLength({ min: 2 })
        .withMessage('Full name must be at least 2 characters long'),
    
    body('role')
        .isIn(['admin', 'teacher', 'student'])
        .withMessage('Invalid role specified')
];

// Validation rules for user login
const loginValidation = [
    body('username')
        .trim()
        .notEmpty()
        .withMessage('Username is required'),
    
    body('password')
        .notEmpty()
        .withMessage('Password is required')
];

// Validation rules for student creation
const studentValidation = [
    body('Roll_number')
        .trim()
        .notEmpty()
        .withMessage('Roll number is required'),
    
    body('Student_name')
        .trim()
        .notEmpty()
        .withMessage('Student name is required')
        .isLength({ min: 2 })
        .withMessage('Student name must be at least 2 characters long'),
    
    body('Student_age')
        .isInt({ min: 1, max: 100 })
        .withMessage('Age must be between 1 and 100'),
    
    body('Semester')
        .trim()
        .notEmpty()
        .withMessage('Semester is required'),
    
    body('Department')
        .trim()
        .notEmpty()
        .withMessage('Department is required'),
    
    body('email')
        .optional({ checkFalsy: true })
        .isEmail()
        .withMessage('Please enter a valid email address')
        .normalizeEmail(),
    
    body('phone')
        .optional({ checkFalsy: true })
        .matches(/^[\d\s+()-]+$/)
        .withMessage('Please enter a valid phone number')
];

// Validation rules for course creation
const courseValidation = [
    body('courseCode')
        .trim()
        .notEmpty()
        .withMessage('Course code is required')
        .isLength({ min: 2, max: 10 })
        .withMessage('Course code must be between 2 and 10 characters'),
    
    body('courseName')
        .trim()
        .notEmpty()
        .withMessage('Course name is required')
        .isLength({ min: 3 })
        .withMessage('Course name must be at least 3 characters long'),
    
    body('creditHours')
        .isInt({ min: 1, max: 6 })
        .withMessage('Credit hours must be between 1 and 6'),
    
    body('department')
        .trim()
        .notEmpty()
        .withMessage('Department is required'),
    
    body('semester')
        .trim()
        .notEmpty()
        .withMessage('Semester is required'),
    
    body('academicYear')
        .trim()
        .notEmpty()
        .withMessage('Academic year is required')
];

// Validation rules for attendance
const attendanceValidation = [
    body('student')
        .notEmpty()
        .withMessage('Student is required')
        .isMongoId()
        .withMessage('Invalid student ID'),
    
    body('course')
        .notEmpty()
        .withMessage('Course is required')
        .isMongoId()
        .withMessage('Invalid course ID'),
    
    body('date')
        .notEmpty()
        .withMessage('Date is required')
        .isISO8601()
        .withMessage('Invalid date format'),
    
    body('status')
        .isIn(['present', 'absent', 'late', 'excused'])
        .withMessage('Invalid attendance status')
];

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
        const errorMessages = errors.array().map(err => err.msg);
        
        // For API requests
        if (req.path.startsWith('/api/') || req.headers.accept?.includes('application/json')) {
            return res.status(400).json({
                success: false,
                statusCode: 400,
                message: 'Validation failed',
                errors: errorMessages
            });
        }
        
        // For web requests
        req.flash('error', errorMessages.join(', '));
        return res.redirect('back');
    }
    
    next();
};

module.exports = {
    registerValidation,
    loginValidation,
    studentValidation,
    courseValidation,
    attendanceValidation,
    handleValidationErrors
};
