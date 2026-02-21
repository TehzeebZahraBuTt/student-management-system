# 🎓 Advanced Student Management System - Setup Guide

## Overview
This is a comprehensive Student Management System built with Node.js, Express, MongoDB, and EJS. It includes authentication, attendance tracking, course management, and role-based access control.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation Steps

1. **Install Dependencies**
   ```powershell
   npm install
   ```

2. **Configure Environment Variables**
   Create a `.env` file in the root directory:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/student_management_db
   SESSION_SECRET=your-secret-key-here-change-this
   NODE_ENV=development
   ```

3. **Start MongoDB**
   - If using local MongoDB:
     ```powershell
     mongod
     ```
   - Or use MongoDB Atlas connection string in `.env`

4. **Run the Application**
   ```powershell
   npm start
   ```
   
   Or for development with auto-reload:
   ```powershell
   npm run dev
   ```

5. **Access the Application**
   Open your browser and navigate to: `http://localhost:3000`

## 📋 Features

### 1. Authentication & Authorization
- **User Registration**: Sign up with role selection (Admin, Teacher, Student)
- **Login System**: Secure login with username/email and password
- **Session Management**: Persistent sessions using MongoDB store
- **Role-Based Access**: Different permissions for Admin, Teacher, and Student
- **Profile Management**: Update profile and change password

### 2. Student Management
- **CRUD Operations**: Create, Read, Update, Delete student records
- **Enhanced Fields**: Email, phone, address, guardian info, CGPA, etc.
- **Course Enrollment**: Track enrolled courses for each student
- **Student Search**: Filter and search functionality
- **Detailed Profiles**: Comprehensive student information display

### 3. Course Management
- **Course Creation**: Add courses with details (code, name, credits, etc.)
- **Student Enrollment**: Enroll/unenroll students in courses
- **Capacity Management**: Track available seats and max capacity
- **Course Schedule**: Define class timings and locations
- **Prerequisites**: Set course prerequisites

### 4. Attendance System
- **Mark Attendance**: Record attendance for courses (Present, Absent, Late, Excused)
- **Date-wise Tracking**: Track attendance by date
- **Attendance Records**: View and filter attendance history
- **Statistics**: Calculate attendance percentages
- **Reports**: Generate detailed attendance reports per student
- **Bulk Actions**: Mark all students present/absent at once

### 5. Dashboard System
- **Admin Dashboard**: 
  - System-wide statistics
  - User management overview
  - Recent student activities
  - Quick actions

- **Teacher Dashboard**:
  - Assigned courses
  - Student lists per course
  - Today's attendance summary
  - Quick access to mark attendance

- **Student Dashboard**:
  - Enrolled courses
  - Personal information
  - Attendance statistics per course
  - CGPA and credit hours

## 🎯 User Roles & Permissions

### Admin
- Full system access
- Manage all students, courses, and users
- View all reports and statistics
- Create and delete any record

### Teacher
- Manage courses
- Mark attendance for their courses
- View student information
- Enroll/unenroll students in courses
- Generate reports

### Student
- View personal dashboard
- Check enrolled courses
- View attendance records
- Update personal profile
- View course details

## 📊 Database Models

### User Model
- Username, Email, Password (hashed with bcrypt)
- Role (admin/teacher/student)
- Full name, phone, address
- Profile image
- Last login tracking

### Student Model
- Roll number, name, age, semester, department
- Contact: email, phone, address
- Guardian information
- Academic: CGPA, enrolled courses, credit hours
- Personal: DOB, gender, blood group

### Course Model
- Course code, name, description
- Credit hours, department, semester
- Instructor, academic year
- Enrolled students (array)
- Max capacity, prerequisites

### Attendance Model
- Student and course references
- Date and status (present/absent/late/excused)
- Marked by (teacher/admin reference)
- Remarks
- Semester and academic year

## 🔐 Security Features
- **Password Hashing**: Bcrypt for secure password storage
- **Session Security**: HTTP-only cookies
- **Input Validation**: Express-validator for all forms
- **Authentication Middleware**: Protected routes
- **Role-based Authorization**: Middleware checks for permissions
- **CSRF Protection**: Session-based security

## 🛠️ Tech Stack
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose ODM
- **View Engine**: EJS (Embedded JavaScript)
- **Session**: Express-session with MongoDB store
- **Validation**: Express-validator
- **Authentication**: Bcrypt for password hashing
- **Styling**: Custom CSS with responsive design

## 📱 API Endpoints

### Authentication
- `GET /auth/login` - Login page
- `POST /auth/login` - Login action
- `GET /auth/signup` - Signup page
- `POST /auth/signup` - Register user
- `GET /auth/logout` - Logout
- `GET /auth/profile` - User profile

### Students
- `GET /students` - List all students
- `GET /students/new` - Create student form
- `POST /students/create` - Create student
- `GET /students/view/:id` - View student details
- `GET /students/edit/:id` - Edit student form
- `PUT /students/:id` - Update student
- `DELETE /students/:id` - Delete student

### Courses
- `GET /courses` - List all courses
- `GET /courses/new` - Create course form
- `POST /courses/create` - Create course
- `GET /courses/view/:id` - View course details
- `GET /courses/edit/:id` - Edit course form
- `PUT /courses/:id` - Update course
- `DELETE /courses/:id` - Delete course
- `GET /courses/enroll/:id` - Enroll students page
- `POST /courses/enroll/:id` - Enroll students

### Attendance
- `GET /attendance` - Attendance main page
- `GET /attendance/mark/:courseId` - Mark attendance page
- `POST /attendance/mark/:courseId` - Save attendance
- `GET /attendance/view` - View attendance records
- `GET /attendance/report/:studentId` - Student attendance report
- `GET /attendance/statistics/:studentId` - Get statistics (API)

## 🎨 UI/UX Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern Interface**: Gradient backgrounds, card layouts
- **Intuitive Navigation**: Clear menu structure
- **Flash Messages**: Success/error notifications
- **Form Validation**: Client and server-side validation
- **Interactive Components**: Dropdowns, modals, tooltips
- **Print-friendly**: Attendance reports can be printed

## 🧪 Default Test Data

After setup, create your first admin user:
1. Go to `http://localhost:3000/auth/signup`
2. Fill in the form with role "admin"
3. Login with your credentials
4. Start adding students and courses!

## 📝 Important Notes

1. **First User**: The first user should be created as an admin to access all features
2. **MongoDB**: Ensure MongoDB is running before starting the application
3. **Session Secret**: Change the SESSION_SECRET in production
4. **Port**: Default port is 3000, can be changed in `.env`
5. **Student-User Link**: When creating a student, optionally create a user account for them

## 🔄 Development Workflow

1. **Adding Features**: Add new models in `/models`, controllers in `/controllers`, routes in `/routes`
2. **Views**: Create EJS templates in `/views` folder
3. **Styles**: Update CSS in `/public/css/style.css`
4. **Middleware**: Add custom middleware in `/middleware`

## 🐛 Troubleshooting

### MongoDB Connection Error
- Check if MongoDB is running
- Verify MONGODB_URI in `.env` file
- Check firewall settings

### Port Already in Use
- Change PORT in `.env` file
- Or stop the process using port 3000

### Session Issues
- Clear browser cookies
- Check MongoDB connection for session store
- Verify SESSION_SECRET is set

## 📞 Support
For issues or questions about this project, refer to the documentation or check the code comments.

---

## 🎓 Academic Project Info
**Course**: Web Technologies  
**Semester**: 6th Semester BSCS  
**Tech Stack**: MERN (MongoDB, Express, EJS, Node.js)  
**Features**: Advanced with Authentication & Attendance Tracking

---

**Happy Coding! 🚀**
