const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    Roll_number: {
        type: String,
        required: [true, 'Roll number is required'],
        unique: true,
        trim: true
    },
    Student_name: {
        type: String,
        required: [true, 'Student name is required'],
        trim: true
    },
    Student_age: {
        type: Number,
        required: [true, 'Student age is required'],
        min: [1, 'Age must be at least 1'],
        max: [100, 'Age must be less than 100']
    },
    Semester: {
        type: String,
        required: [true, 'Semester is required'],
        trim: true
    },
    Department: {
        type: String,
        required: [true, 'Department is required'],
        trim: true
    },
    email: {
        type: String,
        trim: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    phone: {
        type: String,
        trim: true
    },
    address: {
        street: { type: String, trim: true },
        city: { type: String, trim: true },
        state: { type: String, trim: true },
        zipCode: { type: String, trim: true },
        country: { type: String, trim: true, default: 'Pakistan' }
    },
    guardianName: {
        type: String,
        trim: true
    },
    guardianPhone: {
        type: String,
        trim: true
    },
    guardianRelation: {
        type: String,
        trim: true
    },
    dateOfBirth: {
        type: Date
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other']
    },
    bloodGroup: {
        type: String,
        enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
    },
    admissionDate: {
        type: Date,
        default: Date.now
    },
    enrolledCourses: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course'
    }],
    CGPA: {
        type: Number,
        min: 0,
        max: 4,
        default: 0
    },
    totalCreditHours: {
        type: Number,
        default: 0
    },
    profileImage: {
        type: String,
        default: '/images/default-student.png'
    },
    isActive: {
        type: Boolean,
        default: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    academicYear: {
        type: String
    },
    nationality: {
        type: String,
        default: 'Pakistani'
    },
    emergencyContact: {
        name: String,
        phone: String,
        relation: String
    }
}, {
    timestamps: true
});

// Virtual for full address
studentSchema.virtual('fullAddress').get(function() {
    if (!this.address) return '';
    const { street, city, state, zipCode, country } = this.address;
    return [street, city, state, zipCode, country].filter(Boolean).join(', ');
});

// Ensure virtuals are included in JSON
studentSchema.set('toJSON', { virtuals: true });
studentSchema.set('toObject', { virtuals: true });

// Method to calculate age from date of birth
studentSchema.methods.calculateAge = function() {
    if (!this.dateOfBirth) return this.Student_age;
    const today = new Date();
    const birthDate = new Date(this.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};

// Static method to get students by department
studentSchema.statics.getStudentsByDepartment = async function(department) {
    return await this.find({ Department: department, isActive: true })
        .populate('enrolledCourses', 'courseCode courseName')
        .sort({ Student_name: 1 });
};

// Static method to get students by semester
studentSchema.statics.getStudentsBySemester = async function(semester) {
    return await this.find({ Semester: semester, isActive: true })
        .populate('enrolledCourses', 'courseCode courseName')
        .sort({ Student_name: 1 });
};

module.exports = mongoose.model('Student', studentSchema);
