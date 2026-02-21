const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    courseCode: {
        type: String,
        required: [true, 'Course code is required'],
        unique: true,
        trim: true,
        uppercase: true
    },
    courseName: {
        type: String,
        required: [true, 'Course name is required'],
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    creditHours: {
        type: Number,
        required: [true, 'Credit hours are required'],
        min: [1, 'Credit hours must be at least 1'],
        max: [6, 'Credit hours cannot exceed 6']
    },
    department: {
        type: String,
        required: [true, 'Department is required'],
        trim: true
    },
    semester: {
        type: String,
        required: [true, 'Semester is required'],
        trim: true
    },
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    instructorName: {
        type: String,
        trim: true
    },
    enrolledStudents: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student'
    }],
    schedule: [{
        day: {
            type: String,
            enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
        },
        startTime: String,
        endTime: String,
        room: String
    }],
    maxCapacity: {
        type: Number,
        default: 50,
        min: [1, 'Max capacity must be at least 1']
    },
    academicYear: {
        type: String,
        required: [true, 'Academic year is required']
    },
    isActive: {
        type: Boolean,
        default: true
    },
    prerequisites: [{
        type: String,
        trim: true
    }],
    syllabus: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

// Virtual for checking if course is full
courseSchema.virtual('isFull').get(function() {
    return this.enrolledStudents.length >= this.maxCapacity;
});

// Virtual for available seats
courseSchema.virtual('availableSeats').get(function() {
    return this.maxCapacity - this.enrolledStudents.length;
});

// Ensure virtuals are included in JSON
courseSchema.set('toJSON', { virtuals: true });
courseSchema.set('toObject', { virtuals: true });

// Method to enroll a student
courseSchema.methods.enrollStudent = async function(studentId) {
    if (this.isFull) {
        throw new Error('Course is full');
    }
    
    if (this.enrolledStudents.includes(studentId)) {
        throw new Error('Student already enrolled in this course');
    }
    
    this.enrolledStudents.push(studentId);
    return await this.save();
};

// Method to unenroll a student
courseSchema.methods.unenrollStudent = async function(studentId) {
    this.enrolledStudents = this.enrolledStudents.filter(
        id => id.toString() !== studentId.toString()
    );
    return await this.save();
};

// Static method to get courses by department
courseSchema.statics.getCoursesByDepartment = async function(department) {
    return await this.find({ department, isActive: true })
        .populate('instructor', 'fullName email')
        .populate('enrolledStudents', 'Student_name Roll_number');
};

module.exports = mongoose.model('Course', courseSchema);
