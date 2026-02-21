const User = require('../models/User');
const Student = require('../models/Student');
const { generateUsername } = require('../utils/helpers');

// Render login page
const renderLoginPage = (req, res) => {
    res.render('auth/login', { title: 'Login' });
};

// Render signup page
const renderSignupPage = (req, res) => {
    res.render('auth/signup', { title: 'Sign Up' });
};

// Handle user login
const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Find user by username or email
        const user = await User.findOne({
            $or: [
                { username: username },
                { email: username }
            ]
        });
        
        if (!user) {
            req.flash('error', 'Invalid username or password');
            return res.redirect('/auth/login');
        }
        
        // Check if user is active
        if (!user.isActive) {
            req.flash('error', 'Your account has been deactivated. Please contact admin.');
            return res.redirect('/auth/login');
        }
        
        // Verify password
        const isPasswordValid = await user.comparePassword(password);
        
        if (!isPasswordValid) {
            req.flash('error', 'Invalid username or password');
            return res.redirect('/auth/login');
        }
        
        // Update last login
        user.lastLogin = new Date();
        await user.save();
        
        // Create session
        req.session.userId = user._id;
        req.session.username = user.username;
        req.session.userRole = user.role;
        req.session.fullName = user.fullName;
        
        req.flash('success', `Welcome back, ${user.fullName}!`);
        res.redirect('/dashboard');
        
    } catch (error) {
        console.error('Login error:', error);
        req.flash('error', 'An error occurred during login. Please try again.');
        res.redirect('/auth/login');
    }
};

// Handle user registration
const signup = async (req, res) => {
    try {
        const { username, email, password, fullName, role, phone, address } = req.body;
        
        // Check if username already exists
        const existingUsername = await User.findOne({ username });
        if (existingUsername) {
            req.flash('error', 'Username already exists');
            return res.redirect('/auth/signup');
        }
        
        // Check if email already exists
        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            req.flash('error', 'Email already exists');
            return res.redirect('/auth/signup');
        }
        
        // Create new user
        const newUser = new User({
            username,
            email,
            password,
            fullName,
            role: role || 'student',
            phone,
            address
        });
        
        await newUser.save();
        
        req.flash('success', 'Registration successful! Please login.');
        res.redirect('/auth/login');
        
    } catch (error) {
        console.error('Signup error:', error);
        req.flash('error', 'An error occurred during registration. Please try again.');
        res.redirect('/auth/signup');
    }
};

// Handle user logout
const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Logout error:', err);
            req.flash('error', 'An error occurred during logout');
            return res.redirect('/dashboard');
        }
        
        res.redirect('/auth/login');
    });
};

// Render dashboard based on user role
const renderDashboard = async (req, res) => {
    try {
        const userId = req.session.userId;
        const userRole = req.session.userRole;
        
        const user = await User.findById(userId).select('-password');
        
        if (!user) {
            req.flash('error', 'User not found');
            return res.redirect('/auth/login');
        }
        
        // Render different dashboards based on role
        switch (userRole) {
            case 'admin':
                return await renderAdminDashboard(req, res, user);
            case 'teacher':
                return await renderTeacherDashboard(req, res, user);
            case 'student':
                return await renderStudentDashboard(req, res, user);
            default:
                req.flash('error', 'Invalid user role');
                return res.redirect('/auth/login');
        }
        
    } catch (error) {
        console.error('Dashboard error:', error);
        req.flash('error', 'An error occurred while loading dashboard');
        res.redirect('/auth/login');
    }
};

// Render admin dashboard
const renderAdminDashboard = async (req, res, user) => {
    try {
        const Student = require('../models/Student');
        const Course = require('../models/Course');
        const Attendance = require('../models/Attendance');
        
        const totalStudents = await Student.countDocuments({ isActive: true });
        const totalCourses = await Course.countDocuments({ isActive: true });
        const totalUsers = await User.countDocuments({ isActive: true });
        
        // Get recent students
        const recentStudents = await Student.find({ isActive: true })
            .sort({ createdAt: -1 })
            .limit(5);
        
        // Get user statistics by role
        const usersByRole = await User.aggregate([
            { $match: { isActive: true } },
            { $group: { _id: '$role', count: { $sum: 1 } } }
        ]);
        
        res.render('dashboard/admin', {
            title: 'Admin Dashboard',
            user,
            totalStudents,
            totalCourses,
            totalUsers,
            recentStudents,
            usersByRole
        });
        
    } catch (error) {
        console.error('Admin dashboard error:', error);
        throw error;
    }
};

// Render teacher dashboard
const renderTeacherDashboard = async (req, res, user) => {
    try {
        const Course = require('../models/Course');
        const Attendance = require('../models/Attendance');
        
        // Get courses taught by this teacher
        const courses = await Course.find({ instructor: user._id, isActive: true })
            .populate('enrolledStudents', 'Student_name Roll_number');
        
        // Get today's date
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        // Get today's attendance count
        const todayAttendance = await Attendance.countDocuments({
            markedBy: user._id,
            date: { $gte: today }
        });
        
        res.render('dashboard/teacher', {
            title: 'Teacher Dashboard',
            user,
            courses,
            todayAttendance
        });
        
    } catch (error) {
        console.error('Teacher dashboard error:', error);
        throw error;
    }
};

// Render student dashboard
const renderStudentDashboard = async (req, res, user) => {
    try {
        const Student = require('../models/Student');
        const Course = require('../models/Course');
        const Attendance = require('../models/Attendance');
        
        // Find student record linked to this user
        const student = await Student.findOne({ userId: user._id })
            .populate('enrolledCourses', 'courseCode courseName creditHours');
        
        if (!student) {
            return res.render('dashboard/student', {
                title: 'Student Dashboard',
                user,
                student: null,
                courses: [],
                attendanceStats: null,
                message: 'No student record found. Please contact admin.'
            });
        }
        
        // Get attendance statistics for each enrolled course
        const attendanceStats = [];
        for (const course of student.enrolledCourses) {
            const percentage = await Attendance.calculateAttendancePercentage(student._id, course._id);
            attendanceStats.push({
                course: course,
                percentage: percentage
            });
        }
        
        res.render('dashboard/student', {
            title: 'Student Dashboard',
            user,
            student,
            courses: student.enrolledCourses,
            attendanceStats
        });
        
    } catch (error) {
        console.error('Student dashboard error:', error);
        throw error;
    }
};

// Render profile page
const renderProfile = async (req, res) => {
    try {
        const userId = req.session.userId;
        const user = await User.findById(userId).select('-password');
        
        if (!user) {
            req.flash('error', 'User not found');
            return res.redirect('/dashboard');
        }
        
        res.render('auth/profile', {
            title: 'My Profile',
            user
        });
        
    } catch (error) {
        console.error('Profile error:', error);
        req.flash('error', 'An error occurred while loading profile');
        res.redirect('/dashboard');
    }
};

// Update profile
const updateProfile = async (req, res) => {
    try {
        const userId = req.session.userId;
        const { fullName, email, phone, address } = req.body;
        
        const user = await User.findById(userId);
        
        if (!user) {
            req.flash('error', 'User not found');
            return res.redirect('/dashboard');
        }
        
        // Check if email is being changed and if it's already taken
        if (email !== user.email) {
            const existingEmail = await User.findOne({ email, _id: { $ne: userId } });
            if (existingEmail) {
                req.flash('error', 'Email already exists');
                return res.redirect('/auth/profile');
            }
        }
        
        user.fullName = fullName;
        user.email = email;
        user.phone = phone;
        user.address = address;
        
        await user.save();
        
        req.flash('success', 'Profile updated successfully!');
        res.redirect('/auth/profile');
        
    } catch (error) {
        console.error('Update profile error:', error);
        req.flash('error', 'An error occurred while updating profile');
        res.redirect('/auth/profile');
    }
};

// Change password
const changePassword = async (req, res) => {
    try {
        const userId = req.session.userId;
        const { currentPassword, newPassword, confirmPassword } = req.body;
        
        if (newPassword !== confirmPassword) {
            req.flash('error', 'New passwords do not match');
            return res.redirect('/auth/profile');
        }
        
        const user = await User.findById(userId);
        
        if (!user) {
            req.flash('error', 'User not found');
            return res.redirect('/dashboard');
        }
        
        // Verify current password
        const isPasswordValid = await user.comparePassword(currentPassword);
        
        if (!isPasswordValid) {
            req.flash('error', 'Current password is incorrect');
            return res.redirect('/auth/profile');
        }
        
        user.password = newPassword;
        await user.save();
        
        req.flash('success', 'Password changed successfully!');
        res.redirect('/auth/profile');
        
    } catch (error) {
        console.error('Change password error:', error);
        req.flash('error', 'An error occurred while changing password');
        res.redirect('/auth/profile');
    }
};

module.exports = {
    renderLoginPage,
    renderSignupPage,
    login,
    signup,
    logout,
    renderDashboard,
    renderProfile,
    updateProfile,
    changePassword
};
