// Authentication Middleware
const isAuthenticated = (req, res, next) => {
    if (req.session && req.session.userId) {
        return next();
    }
    
    // Check if it's an API request
    if (req.path.startsWith('/api/')) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required',
            statusCode: 401
        });
    }
    
    req.flash('error', 'Please login to access this page');
    res.redirect('/auth/login');
};

// Check if user is admin
const isAdmin = (req, res, next) => {
    if (req.session && req.session.userRole === 'admin') {
        return next();
    }
    
    if (req.path.startsWith('/api/')) {
        return res.status(403).json({
            success: false,
            message: 'Admin access required',
            statusCode: 403
        });
    }
    
    req.flash('error', 'Admin access required');
    res.redirect('/dashboard');
};

// Check if user is teacher or admin
const isTeacherOrAdmin = (req, res, next) => {
    if (req.session && (req.session.userRole === 'teacher' || req.session.userRole === 'admin')) {
        return next();
    }
    
    if (req.path.startsWith('/api/')) {
        return res.status(403).json({
            success: false,
            message: 'Teacher or Admin access required',
            statusCode: 403
        });
    }
    
    req.flash('error', 'Teacher or Admin access required');
    res.redirect('/dashboard');
};

// Check if user is student
const isStudent = (req, res, next) => {
    if (req.session && req.session.userRole === 'student') {
        return next();
    }
    
    if (req.path.startsWith('/api/')) {
        return res.status(403).json({
            success: false,
            message: 'Student access required',
            statusCode: 403
        });
    }
    
    req.flash('error', 'Student access required');
    res.redirect('/dashboard');
};

// Check if user is already logged in (for login/signup pages)
const isNotAuthenticated = (req, res, next) => {
    if (req.session && req.session.userId) {
        return res.redirect('/dashboard');
    }
    next();
};

// Middleware to set user data in locals for views
const setUserLocals = async (req, res, next) => {
    if (req.session && req.session.userId) {
        try {
            const User = require('../models/User');
            const user = await User.findById(req.session.userId).select('-password');
            res.locals.currentUser = user;
            res.locals.isAuthenticated = true;
            res.locals.userRole = req.session.userRole;
        } catch (error) {
            console.error('Error setting user locals:', error);
            res.locals.currentUser = null;
            res.locals.isAuthenticated = false;
            res.locals.userRole = null;
        }
    } else {
        res.locals.currentUser = null;
        res.locals.isAuthenticated = false;
        res.locals.userRole = null;
    }
    
    // Set flash messages
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.warning = req.flash('warning');
    res.locals.info = req.flash('info');
    
    next();
};

module.exports = {
    isAuthenticated,
    isAdmin,
    isTeacherOrAdmin,
    isStudent,
    isNotAuthenticated,
    setUserLocals
};
