const Student = require('../models/Student');

// Get all students (API + Web View)
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        
        // Check if request wants JSON (API endpoint)
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
            return res.status(200).json({
                success: true,
                statusCode: 200,
                count: students.length,
                data: students
            });
        }
        
        // Otherwise, render web view
        res.render('index', { students });
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({
            success: false,
            statusCode: 500,
            message: 'Error fetching students',
            error: error.message
        });
    }
};

// Get single student by ID (API)
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        
        if (!student) {
            return res.status(404).json({
                success: false,
                statusCode: 404,
                message: 'Student not found'
            });
        }
        
        res.status(200).json({
            success: true,
            statusCode: 200,
            data: student
        });
    } catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({
            success: false,
            statusCode: 500,
            message: 'Error fetching student',
            error: error.message
        });
    }
};

// Create new student (API + Web)
const createStudent = async (req, res) => {
    try {
        const { Roll_number, Student_name, Student_age, Semester, Department } = req.body;
        
        // Validation
        if (!Roll_number || !Student_name || !Student_age || !Semester || !Department) {
            return res.status(400).json({
                success: false,
                statusCode: 400,
                message: 'All fields are required'
            });
        }
        
        const newStudent = new Student({
            Roll_number,
            Student_name,
            Student_age,
            Semester,
            Department
        });
        
        const savedStudent = await newStudent.save();
        
        // Check if request wants JSON (API endpoint)
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
            return res.status(201).json({
                success: true,
                statusCode: 201,
                message: 'Student created successfully',
                data: savedStudent
            });
        }
        
        // Otherwise, redirect to students list
        res.redirect('/students');
    } catch (error) {
        console.error('Error creating student:', error);
        
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                statusCode: 400,
                message: 'Roll number already exists'
            });
        }
        
        res.status(500).json({
            success: false,
            statusCode: 500,
            message: 'Error creating student',
            error: error.message
        });
    }
};

// Update student by ID
const updateStudent = async (req, res) => {
    try {
        const { Roll_number, Student_name, Student_age, Semester, Department } = req.body;
        
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            {
                Roll_number,
                Student_name,
                Student_age,
                Semester,
                Department
            },
            { new: true, runValidators: true }
        );
        
        if (!updatedStudent) {
            return res.status(404).json({
                success: false,
                statusCode: 404,
                message: 'Student not found'
            });
        }
        
        // Check if request wants JSON (API endpoint)
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
            return res.status(200).json({
                success: true,
                statusCode: 200,
                message: 'Student updated successfully',
                data: updatedStudent
            });
        }
        
        // Otherwise, redirect to students list
        res.redirect('/students');
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(500).json({
            success: false,
            statusCode: 500,
            message: 'Error updating student',
            error: error.message
        });
    }
};

// Delete student by ID
const deleteStudent = async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        
        if (!deletedStudent) {
            return res.status(404).json({
                success: false,
                statusCode: 404,
                message: 'Student not found'
            });
        }
        
        // Check if request wants JSON (API endpoint)
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
            return res.status(200).json({
                success: true,
                statusCode: 200,
                message: 'Student deleted successfully',
                data: deletedStudent
            });
        }
        
        // Otherwise, redirect to students list
        res.redirect('/students');
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({
            success: false,
            statusCode: 500,
            message: 'Error deleting student',
            error: error.message
        });
    }
};

// Render create form
const renderCreateForm = (req, res) => {
    res.render('create');
};

// Render edit form
const renderEditForm = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        
        if (!student) {
            return res.status(404).send('Student not found');
        }
        
        res.render('edit', { student });
    } catch (error) {
        console.error('Error fetching student for edit:', error);
        res.status(500).send('Error fetching student');
    }
};

// Render view page
const renderViewPage = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        
        if (!student) {
            return res.status(404).send('Student not found');
        }
        
        res.render('view', { student });
    } catch (error) {
        console.error('Error fetching student for view:', error);
        res.status(500).send('Error fetching student');
    }
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
    renderCreateForm,
    renderEditForm,
    renderViewPage
};
