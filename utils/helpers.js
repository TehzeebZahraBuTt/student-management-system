const moment = require('moment');

// Format date utility
const formatDate = (date, format = 'MMMM DD, YYYY') => {
    return moment(date).format(format);
};

// Format date for input fields
const formatDateForInput = (date) => {
    return moment(date).format('YYYY-MM-DD');
};

// Get current academic year
const getCurrentAcademicYear = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    
    // Academic year starts in September (month 8)
    if (month >= 8) {
        return `${year}-${year + 1}`;
    } else {
        return `${year - 1}-${year}`;
    }
};

// Calculate percentage
const calculatePercentage = (part, total) => {
    if (total === 0) return 0;
    return ((part / total) * 100).toFixed(2);
};

// Generate random password
const generateRandomPassword = (length = 8) => {
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < length; i++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return password;
};

// Pagination helper
const paginate = (page = 1, limit = 10) => {
    const skip = (page - 1) * limit;
    return { skip, limit: parseInt(limit) };
};

// Get pagination info
const getPaginationInfo = (totalItems, page = 1, limit = 10) => {
    const totalPages = Math.ceil(totalItems / limit);
    const currentPage = parseInt(page);
    const hasNextPage = currentPage < totalPages;
    const hasPrevPage = currentPage > 1;
    
    return {
        totalItems,
        totalPages,
        currentPage,
        limit: parseInt(limit),
        hasNextPage,
        hasPrevPage,
        nextPage: hasNextPage ? currentPage + 1 : null,
        prevPage: hasPrevPage ? currentPage - 1 : null
    };
};

// Get semester options
const getSemesterOptions = () => {
    return [
        '1st Semester',
        '2nd Semester',
        '3rd Semester',
        '4th Semester',
        '5th Semester',
        '6th Semester',
        '7th Semester',
        '8th Semester'
    ];
};

// Get department options
const getDepartmentOptions = () => {
    return [
        'Computer Science',
        'Software Engineering',
        'Information Technology',
        'Electrical Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Business Administration',
        'Mathematics',
        'Physics',
        'Chemistry'
    ];
};

// Calculate CGPA
const calculateCGPA = (grades) => {
    if (!grades || grades.length === 0) return 0;
    
    const gradePoints = {
        'A+': 4.0, 'A': 4.0, 'A-': 3.7,
        'B+': 3.3, 'B': 3.0, 'B-': 2.7,
        'C+': 2.3, 'C': 2.0, 'C-': 1.7,
        'D': 1.0, 'F': 0.0
    };
    
    let totalPoints = 0;
    let totalCredits = 0;
    
    grades.forEach(grade => {
        const points = gradePoints[grade.letterGrade] || 0;
        totalPoints += points * grade.creditHours;
        totalCredits += grade.creditHours;
    });
    
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 0;
};

// Get day name from date
const getDayName = (date) => {
    return moment(date).format('dddd');
};

// Check if date is today
const isToday = (date) => {
    return moment(date).isSame(moment(), 'day');
};

// Get date range for current week
const getCurrentWeekRange = () => {
    const startOfWeek = moment().startOf('week');
    const endOfWeek = moment().endOf('week');
    return { startOfWeek: startOfWeek.toDate(), endOfWeek: endOfWeek.toDate() };
};

// Get date range for current month
const getCurrentMonthRange = () => {
    const startOfMonth = moment().startOf('month');
    const endOfMonth = moment().endOf('month');
    return { startOfMonth: startOfMonth.toDate(), endOfMonth: endOfMonth.toDate() };
};

// Sanitize string for search
const sanitizeSearchString = (str) => {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

// Generate unique username from name
const generateUsername = (fullName) => {
    const cleaned = fullName.toLowerCase().replace(/\s+/g, '');
    const random = Math.floor(Math.random() * 1000);
    return `${cleaned}${random}`;
};

module.exports = {
    formatDate,
    formatDateForInput,
    getCurrentAcademicYear,
    calculatePercentage,
    generateRandomPassword,
    paginate,
    getPaginationInfo,
    getSemesterOptions,
    getDepartmentOptions,
    calculateCGPA,
    getDayName,
    isToday,
    getCurrentWeekRange,
    getCurrentMonthRange,
    sanitizeSearchString,
    generateUsername
};
