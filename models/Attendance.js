const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: [true, 'Student reference is required']
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: [true, 'Course reference is required']
    },
    date: {
        type: Date,
        required: [true, 'Date is required'],
        default: Date.now
    },
    status: {
        type: String,
        enum: ['present', 'absent', 'late', 'excused'],
        required: [true, 'Attendance status is required'],
        default: 'absent'
    },
    markedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    remarks: {
        type: String,
        trim: true
    },
    semester: {
        type: String,
        required: true
    },
    academicYear: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

// Compound index to prevent duplicate attendance entries for same student, course, and date
attendanceSchema.index({ student: 1, course: 1, date: 1 }, { unique: true });

// Index for faster queries
attendanceSchema.index({ student: 1, date: -1 });
attendanceSchema.index({ course: 1, date: -1 });
attendanceSchema.index({ semester: 1, academicYear: 1 });

// Static method to calculate attendance percentage
attendanceSchema.statics.calculateAttendancePercentage = async function(studentId, courseId) {
    const totalClasses = await this.countDocuments({ 
        student: studentId, 
        course: courseId 
    });
    
    const presentClasses = await this.countDocuments({ 
        student: studentId, 
        course: courseId, 
        status: { $in: ['present', 'late'] }
    });
    
    if (totalClasses === 0) return 0;
    
    return ((presentClasses / totalClasses) * 100).toFixed(2);
};

// Static method to get attendance summary
attendanceSchema.statics.getAttendanceSummary = async function(studentId, startDate, endDate) {
    const pipeline = [
        {
            $match: {
                student: mongoose.Types.ObjectId(studentId),
                date: { $gte: startDate, $lte: endDate }
            }
        },
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        }
    ];
    
    return await this.aggregate(pipeline);
};

module.exports = mongoose.model('Attendance', attendanceSchema);
