const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const { isAuthenticated, isTeacherOrAdmin, isAdmin } = require('../middleware/auth');
const { courseValidation, handleValidationErrors } = require('../utils/validation');

// All course routes require authentication
router.use(isAuthenticated);

// View all courses
router.get('/', courseController.getAllCourses);

// Create course (admin/teacher only)
router.get('/new', isTeacherOrAdmin, courseController.renderCreateCoursePage);
router.post('/create', isTeacherOrAdmin, courseValidation, handleValidationErrors, courseController.createCourse);

// View course details
router.get('/view/:id', courseController.renderViewCoursePage);

// Edit course (admin/teacher only)
router.get('/edit/:id', isTeacherOrAdmin, courseController.renderEditCoursePage);
router.put('/:id', isTeacherOrAdmin, courseController.updateCourse);

// Delete course (admin only)
router.delete('/:id', isAdmin, courseController.deleteCourse);

// Enroll students (admin/teacher only)
router.get('/enroll/:id', isTeacherOrAdmin, courseController.renderEnrollStudentsPage);
router.post('/enroll/:id', isTeacherOrAdmin, courseController.enrollStudents);

// Unenroll student (admin/teacher only)
router.delete('/:courseId/unenroll/:studentId', isTeacherOrAdmin, courseController.unenrollStudent);

// API: Get courses by department
router.get('/api/department/:department', courseController.getCoursesByDepartment);

module.exports = router;
