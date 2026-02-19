const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// Web Routes (for EJS views)
router.get('/students', studentController.getAllStudents);
router.get('/students/new', studentController.renderCreateForm);
router.get('/students/view/:id', studentController.renderViewPage);
router.get('/students/edit/:id', studentController.renderEditForm);
router.post('/students/create', studentController.createStudent);
router.put('/students/:id', studentController.updateStudent);
router.delete('/students/:id', studentController.deleteStudent);

// API Routes
// GET all students - https://domain.com/students
router.get('/api/students', studentController.getAllStudents);

// POST create student - https://domain.com/student
router.post('/student', studentController.createStudent);

// GET single student by ID - https://domain.com/student/:id
router.get('/student/:id', studentController.getStudentById);

// PUT update student by ID - https://domain.com/student/:id
router.put('/student/:id', studentController.updateStudent);

// DELETE student by ID - https://domain.com/student/:id
router.delete('/student/:id', studentController.deleteStudent);

module.exports = router;
