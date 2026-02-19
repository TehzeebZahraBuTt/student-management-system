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
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);
