const Course = require('../models/Course');
const Student = require('../models/Student');
const User = require('../models/User');
const { getCurrentAcademicYear } = require('../utils/helpers');

// Get all courses
const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find({ isActive: true })
            .populate('instructor', 'fullName email')
            .populate('enrolledStudents', 'Roll_number Student_name')
            .sort({ courseName: 1 });
        
        // Check if request wants JSON (API endpoint)
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
            return res.status(200).json({
                success: true,
                statusCode: 200,
                count: courses.length,
                data: courses
            });
        }
        
        res.render('courses/index', {
            title: 'Course Management',
            courses
        });
    } catch (error) {
        console.error('Error fetching courses:', error);
        req.flash('error', 'Error loading courses');
        res.redirect('/dashboard');
    }
};

// Render create course page
const renderCreateCoursePage = (req, res) => {
    res.render('courses/create', {
        title: 'Create New Course',
        academicYear: getCurrentAcademicYear()
    });
};

// Create new course
const createCourse = async (req, res) => {
    try {
        const { 
            courseCode, 
            courseName, 
            description, 
            creditHours, 
            department, 
            semester,
            instructorName,
            maxCapacity,
            academicYear,
            prerequisites,
            syllabus
        } = req.body;
        
        // Check if course code already exists
        const existingCourse = await Course.findOne({ courseCode });
        if (existingCourse) {
            req.flash('error', 'Course code already exists');
            return res.redirect('/courses/new');
        }
        
        const newCourse = new Course({
            courseCode,
            courseName,
            description,
            creditHours,
            department,
            semester,
            instructorName,
            maxCapacity: maxCapacity || 50,
            academicYear: academicYear || getCurrentAcademicYear(),
            prerequisites: prerequisites ? prerequisites.split(',').map(p => p.trim()) : [],
            syllabus
        });
        
        await newCourse.save();
        
        req.flash('success', 'Course created successfully!');
        res.redirect('/courses');
        
    } catch (error) {
        console.error('Error creating course:', error);
        req.flash('error', 'Error creating course');
        res.redirect('/courses/new');
    }
};

// Render view course page
const renderViewCoursePage = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id)
            .populate('instructor', 'fullName email phone')
            .populate('enrolledStudents', 'Roll_number Student_name email Semester Department');
        
        if (!course) {
            req.flash('error', 'Course not found');
            return res.redirect('/courses');
        }
        
        res.render('courses/view', {
            title: course.courseName,
            course
        });
    } catch (error) {
        console.error('Error fetching course:', error);
        req.flash('error', 'Error loading course');
        res.redirect('/courses');
    }
};

// Render edit course page
const renderEditCoursePage = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        
        if (!course) {
            req.flash('error', 'Course not found');
            return res.redirect('/courses');
        }
        
        res.render('courses/edit', {
            title: 'Edit Course',
            course
        });
    } catch (error) {
        console.error('Error fetching course for edit:', error);
        req.flash('error', 'Error loading course');
        res.redirect('/courses');
    }
};

// Update course
const updateCourse = async (req, res) => {
    try {
        const { 
            courseCode, 
            courseName, 
            description, 
            creditHours, 
            department, 
            semester,
            instructorName,
            maxCapacity,
            academicYear,
            prerequisites,
            syllabus,
            isActive
        } = req.body;
        
        const course = await Course.findById(req.params.id);
        
        if (!course) {
            req.flash('error', 'Course not found');
            return res.redirect('/courses');
        }
        
        // Check if course code is being changed and if it already exists
        if (courseCode !== course.courseCode) {
            const existingCourse = await Course.findOne({ 
                courseCode, 
                _id: { $ne: req.params.id } 
            });
            if (existingCourse) {
                req.flash('error', 'Course code already exists');
                return res.redirect(`/courses/edit/${req.params.id}`);
            }
        }
        
        course.courseCode = courseCode;
        course.courseName = courseName;
        course.description = description;
        course.creditHours = creditHours;
        course.department = department;
        course.semester = semester;
        course.instructorName = instructorName;
        course.maxCapacity = maxCapacity;
        course.academicYear = academicYear;
        course.prerequisites = prerequisites ? prerequisites.split(',').map(p => p.trim()) : [];
        course.syllabus = syllabus;
        course.isActive = isActive === 'true';
        
        await course.save();
        
        req.flash('success', 'Course updated successfully!');
        res.redirect('/courses');
        
    } catch (error) {
        console.error('Error updating course:', error);
        req.flash('error', 'Error updating course');
        res.redirect(`/courses/edit/${req.params.id}`);
    }
};

// Delete course
const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        
        if (!course) {
            req.flash('error', 'Course not found');
            return res.redirect('/courses');
        }
        
        req.flash('success', 'Course deleted successfully!');
        res.redirect('/courses');
        
    } catch (error) {
        console.error('Error deleting course:', error);
        req.flash('error', 'Error deleting course');
        res.redirect('/courses');
    }
};

// Render enroll students page
const renderEnrollStudentsPage = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id)
            .populate('enrolledStudents', 'Roll_number Student_name');
        
        if (!course) {
            req.flash('error', 'Course not found');
            return res.redirect('/courses');
        }
        
        // Get all students not enrolled in this course
        const enrolledIds = course.enrolledStudents.map(s => s._id);
        const availableStudents = await Student.find({
            _id: { $nin: enrolledIds },
            isActive: true,
            Department: course.department,
            Semester: course.semester
        }).select('Roll_number Student_name Semester Department');
        
        res.render('courses/enroll', {
            title: `Enroll Students - ${course.courseName}`,
            course,
            availableStudents
        });
    } catch (error) {
        console.error('Error rendering enroll page:', error);
        req.flash('error', 'Error loading enrollment page');
        res.redirect('/courses');
    }
};

// Enroll students in course
const enrollStudents = async (req, res) => {
    try {
        const courseId = req.params.id;
        const { studentIds } = req.body;
        
        const course = await Course.findById(courseId);
        
        if (!course) {
            req.flash('error', 'Course not found');
            return res.redirect('/courses');
        }
        
        // Convert studentIds to array if it's a single value
        const studentsToEnroll = Array.isArray(studentIds) ? studentIds : [studentIds];
        
        let enrolledCount = 0;
        const errors = [];
        
        for (const studentId of studentsToEnroll) {
            try {
                // Check if course is full
                if (course.isFull) {
                    errors.push('Course is full');
                    break;
                }
                
                // Check if student is already enrolled
                if (course.enrolledStudents.includes(studentId)) {
                    continue;
                }
                
                // Enroll student in course
                course.enrolledStudents.push(studentId);
                
                // Update student's enrolled courses
                const student = await Student.findById(studentId);
                if (student && !student.enrolledCourses.includes(courseId)) {
                    student.enrolledCourses.push(courseId);
                    await student.save();
                }
                
                enrolledCount++;
            } catch (error) {
                console.error(`Error enrolling student ${studentId}:`, error);
                errors.push(error.message);
            }
        }
        
        await course.save();
        
        if (enrolledCount > 0) {
            req.flash('success', `${enrolledCount} student(s) enrolled successfully!`);
        }
        
        if (errors.length > 0) {
            req.flash('warning', `Some enrollments failed: ${errors.join(', ')}`);
        }
        
        res.redirect(`/courses/view/${courseId}`);
        
    } catch (error) {
        console.error('Error enrolling students:', error);
        req.flash('error', 'Error enrolling students');
        res.redirect('/courses');
    }
};

// Unenroll student from course
const unenrollStudent = async (req, res) => {
    try {
        const { courseId, studentId } = req.params;
        
        const course = await Course.findById(courseId);
        
        if (!course) {
            req.flash('error', 'Course not found');
            return res.redirect('/courses');
        }
        
        // Remove student from course
        course.enrolledStudents = course.enrolledStudents.filter(
            id => id.toString() !== studentId.toString()
        );
        await course.save();
        
        // Remove course from student's enrolled courses
        const student = await Student.findById(studentId);
        if (student) {
            student.enrolledCourses = student.enrolledCourses.filter(
                id => id.toString() !== courseId.toString()
            );
            await student.save();
        }
        
        req.flash('success', 'Student unenrolled successfully!');
        res.redirect(`/courses/view/${courseId}`);
        
    } catch (error) {
        console.error('Error unenrolling student:', error);
        req.flash('error', 'Error unenrolling student');
        res.redirect('/courses');
    }
};

// Get courses by department (API)
const getCoursesByDepartment = async (req, res) => {
    try {
        const { department } = req.params;
        
        const courses = await Course.getCoursesByDepartment(department);
        
        res.status(200).json({
            success: true,
            statusCode: 200,
            count: courses.length,
            data: courses
        });
    } catch (error) {
        console.error('Error fetching courses by department:', error);
        res.status(500).json({
            success: false,
            statusCode: 500,
            message: 'Error fetching courses',
            error: error.message
        });
    }
};

module.exports = {
    getAllCourses,
    renderCreateCoursePage,
    createCourse,
    renderViewCoursePage,
    renderEditCoursePage,
    updateCourse,
    deleteCourse,
    renderEnrollStudentsPage,
    enrollStudents,
    unenrollStudent,
    getCoursesByDepartment
};
