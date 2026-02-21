const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { isAuthenticated, isTeacherOrAdmin } = require('../middleware/auth');

// All student routes require authentication
router.use(isAuthenticated);

// Web Routes (for EJS views)
router.get('/', studentController.getAllStudents);
router.get('/new', isTeacherOrAdmin, studentController.renderCreateForm);
router.get('/view/:id', studentController.renderViewPage);
router.get('/edit/:id', isTeacherOrAdmin, studentController.renderEditForm);
router.post('/create', isTeacherOrAdmin, studentController.createStudent);
router.put('/:id', isTeacherOrAdmin, studentController.updateStudent);
router.delete('/:id', isTeacherOrAdmin, studentController.deleteStudent);

// API Routes
// GET all students - https://domain.com/api/students
router.get('/api/students', studentController.getAllStudents);

// POST create student - https://domain.com/student
router.post('/student', isTeacherOrAdmin, studentController.createStudent);

// GET single student by ID - https://domain.com/student/:id
router.get('/student/:id', studentController.getStudentById);

// PUT update student by ID - https://domain.com/student/:id
router.put('/student/:id', isTeacherOrAdmin, studentController.updateStudent);

// DELETE student by ID - https://domain.com/student/:id
router.delete('/student/:id', isTeacherOrAdmin, studentController.deleteStudent);

module.exports = router;
