const Attendance = require('../models/Attendance');
const Student = require('../models/Student');
const Course = require('../models/Course');
const { formatDate, getCurrentAcademicYear } = require('../utils/helpers');

// Render attendance page
const renderAttendancePage = async (req, res) => {
    try {
        const courses = await Course.find({ isActive: true })
            .populate('instructor', 'fullName')
            .populate('enrolledStudents', 'Roll_number Student_name');
        
        res.render('attendance/index', {
            title: 'Attendance Management',
            courses
        });
    } catch (error) {
        console.error('Error rendering attendance page:', error);
        req.flash('error', 'Error loading attendance page');
        res.redirect('/dashboard');
    }
};

// Render mark attendance page
const renderMarkAttendancePage = async (req, res) => {
    try {
        const { courseId } = req.params;
        
        const course = await Course.findById(courseId)
            .populate('enrolledStudents', 'Roll_number Student_name Semester Department');
        
        if (!course) {
            req.flash('error', 'Course not found');
            return res.redirect('/attendance');
        }
        
        // Check if user is authorized (teacher or admin)
        const userRole = req.session.userRole;
        if (userRole !== 'admin' && userRole !== 'teacher') {
            req.flash('error', 'Unauthorized access');
            return res.redirect('/dashboard');
        }
        
        res.render('attendance/mark', {
            title: `Mark Attendance - ${course.courseName}`,
            course,
            students: course.enrolledStudents,
            date: new Date().toISOString().split('T')[0]
        });
    } catch (error) {
        console.error('Error rendering mark attendance page:', error);
        req.flash('error', 'Error loading mark attendance page');
        res.redirect('/attendance');
    }
};

// Mark attendance for students
const markAttendance = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { date, attendance, remarks } = req.body;
        
        const course = await Course.findById(courseId);
        if (!course) {
            req.flash('error', 'Course not found');
            return res.redirect('/attendance');
        }
        
        const markedBy = req.session.userId;
        const academicYear = getCurrentAcademicYear();
        
        // Array to store results
        const results = {
            success: [],
            failed: []
        };
        
        // Process attendance for each student
        for (const [studentId, status] of Object.entries(attendance)) {
            try {
                const student = await Student.findById(studentId);
                if (!student) {
                    results.failed.push({ studentId, reason: 'Student not found' });
                    continue;
                }
                
                // Check if attendance already exists for this date
                const existingAttendance = await Attendance.findOne({
                    student: studentId,
                    course: courseId,
                    date: new Date(date)
                });
                
                if (existingAttendance) {
                    // Update existing attendance
                    existingAttendance.status = status;
                    existingAttendance.markedBy = markedBy;
                    existingAttendance.remarks = remarks || '';
                    await existingAttendance.save();
                } else {
                    // Create new attendance record
                    const newAttendance = new Attendance({
                        student: studentId,
                        course: courseId,
                        date: new Date(date),
                        status: status,
                        markedBy: markedBy,
                        remarks: remarks || '',
                        semester: student.Semester,
                        academicYear: academicYear
                    });
                    await newAttendance.save();
                }
                
                results.success.push(studentId);
            } catch (error) {
                console.error(`Error marking attendance for student ${studentId}:`, error);
                results.failed.push({ studentId, reason: error.message });
            }
        }
        
        if (results.failed.length > 0) {
            req.flash('warning', `Attendance marked for ${results.success.length} students. ${results.failed.length} failed.`);
        } else {
            req.flash('success', `Attendance marked successfully for ${results.success.length} students!`);
        }
        
        res.redirect('/attendance');
        
    } catch (error) {
        console.error('Error marking attendance:', error);
        req.flash('error', 'Error marking attendance');
        res.redirect('/attendance');
    }
};

// View attendance records
const viewAttendanceRecords = async (req, res) => {
    try {
        const { courseId, studentId, startDate, endDate } = req.query;
        
        const filter = {};
        
        if (courseId) filter.course = courseId;
        if (studentId) filter.student = studentId;
        if (startDate || endDate) {
            filter.date = {};
            if (startDate) filter.date.$gte = new Date(startDate);
            if (endDate) filter.date.$lte = new Date(endDate);
        }
        
        const attendanceRecords = await Attendance.find(filter)
            .populate('student', 'Roll_number Student_name Semester Department')
            .populate('course', 'courseCode courseName')
            .populate('markedBy', 'fullName')
            .sort({ date: -1 })
            .limit(100);
        
        const courses = await Course.find({ isActive: true }).select('courseName courseCode');
        const students = await Student.find({ isActive: true }).select('Student_name Roll_number');
        
        res.render('attendance/view', {
            title: 'Attendance Records',
            attendanceRecords,
            courses,
            students,
            filters: { courseId, studentId, startDate, endDate }
        });
        
    } catch (error) {
        console.error('Error viewing attendance records:', error);
        req.flash('error', 'Error loading attendance records');
        res.redirect('/attendance');
    }
};

// Get attendance statistics
const getAttendanceStatistics = async (req, res) => {
    try {
        const { studentId, courseId } = req.params;
        
        if (!studentId) {
            return res.status(400).json({
                success: false,
                message: 'Student ID is required',
                statusCode: 400
            });
        }
        
        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found',
                statusCode: 404
            });
        }
        
        if (courseId) {
            // Get statistics for a specific course
            const percentage = await Attendance.calculateAttendancePercentage(studentId, courseId);
            const totalClasses = await Attendance.countDocuments({ student: studentId, course: courseId });
            const presentClasses = await Attendance.countDocuments({ 
                student: studentId, 
                course: courseId, 
                status: { $in: ['present', 'late'] }
            });
            const absentClasses = await Attendance.countDocuments({ 
                student: studentId, 
                course: courseId, 
                status: 'absent'
            });
            
            return res.status(200).json({
                success: true,
                statusCode: 200,
                data: {
                    student: student,
                    courseId: courseId,
                    totalClasses,
                    presentClasses,
                    absentClasses,
                    attendancePercentage: percentage
                }
            });
        } else {
            // Get overall statistics
            const totalClasses = await Attendance.countDocuments({ student: studentId });
            const presentClasses = await Attendance.countDocuments({ 
                student: studentId, 
                status: { $in: ['present', 'late'] }
            });
            const absentClasses = await Attendance.countDocuments({ 
                student: studentId, 
                status: 'absent'
            });
            const percentage = totalClasses > 0 ? ((presentClasses / totalClasses) * 100).toFixed(2) : 0;
            
            return res.status(200).json({
                success: true,
                statusCode: 200,
                data: {
                    student: student,
                    totalClasses,
                    presentClasses,
                    absentClasses,
                    attendancePercentage: percentage
                }
            });
        }
        
    } catch (error) {
        console.error('Error getting attendance statistics:', error);
        res.status(500).json({
            success: false,
            statusCode: 500,
            message: 'Error getting attendance statistics',
            error: error.message
        });
    }
};

// Render attendance report page
const renderAttendanceReport = async (req, res) => {
    try {
        const { studentId } = req.params;
        
        const student = await Student.findById(studentId)
            .populate('enrolledCourses', 'courseCode courseName creditHours');
        
        if (!student) {
            req.flash('error', 'Student not found');
            return res.redirect('/attendance');
        }
        
        // Get attendance statistics for each course
        const courseStats = [];
        
        for (const course of student.enrolledCourses) {
            const totalClasses = await Attendance.countDocuments({ 
                student: studentId, 
                course: course._id 
            });
            const presentClasses = await Attendance.countDocuments({ 
                student: studentId, 
                course: course._id, 
                status: { $in: ['present', 'late'] }
            });
            const absentClasses = await Attendance.countDocuments({ 
                student: studentId, 
                course: course._id, 
                status: 'absent'
            });
            const lateClasses = await Attendance.countDocuments({ 
                student: studentId, 
                course: course._id, 
                status: 'late'
            });
            
            const percentage = totalClasses > 0 ? ((presentClasses / totalClasses) * 100).toFixed(2) : 0;
            
            courseStats.push({
                course: course,
                totalClasses,
                presentClasses,
                absentClasses,
                lateClasses,
                percentage
            });
        }
        
        res.render('attendance/report', {
            title: `Attendance Report - ${student.Student_name}`,
            student,
            courseStats
        });
        
    } catch (error) {
        console.error('Error rendering attendance report:', error);
        req.flash('error', 'Error loading attendance report');
        res.redirect('/attendance');
    }
};

module.exports = {
    renderAttendancePage,
    renderMarkAttendancePage,
    markAttendance,
    viewAttendanceRecords,
    getAttendanceStatistics,
    renderAttendanceReport
};
