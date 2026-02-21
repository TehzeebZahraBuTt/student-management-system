const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { isAuthenticated, isTeacherOrAdmin } = require('../middleware/auth');

// All attendance routes require authentication
router.use(isAuthenticated);

// View attendance page
router.get('/', attendanceController.renderAttendancePage);

// Mark attendance (teacher/admin only)
router.get('/mark/:courseId', isTeacherOrAdmin, attendanceController.renderMarkAttendancePage);
router.post('/mark/:courseId', isTeacherOrAdmin, attendanceController.markAttendance);

// View attendance records
router.get('/view', attendanceController.viewAttendanceRecords);

// Get attendance statistics (API)
router.get('/statistics/:studentId', attendanceController.getAttendanceStatistics);
router.get('/statistics/:studentId/:courseId', attendanceController.getAttendanceStatistics);

// View attendance report
router.get('/report/:studentId', attendanceController.renderAttendanceReport);

module.exports = router;
