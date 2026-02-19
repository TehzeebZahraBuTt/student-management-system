# 🚀 Quick Start Guide

Follow these simple steps to get the Student Management System up and running:

## Step 1: Install Dependencies
Open PowerShell in this directory and run:
```powershell
npm install
```

## Step 2: Start MongoDB
Make sure MongoDB is running on your system:
```powershell
# If MongoDB is installed as a service (Windows)
net start MongoDB

# Or run mongod manually
mongod
```

## Step 3: Start the Server
```powershell
npm start
```

You should see:
```
✅ MongoDB Connected Successfully
🚀 Server running on http://localhost:3000
```

## Step 4: Access the Application

### Web Interface:
Open your browser and go to:
```
http://localhost:3000
```

### Test API Endpoints:
Run the test script:
```powershell
.\test-api.ps1
```

Or manually test using PowerShell:
```powershell
# Get all students
Invoke-RestMethod http://localhost:3000/api/students -Headers @{"Accept"="application/json"}

# Create a student
$body = @{
    Roll_number = "bsf238283"
    Student_name = "John Doe"
    Student_age = 20
    Semester = "2nd"
    Department = "CS"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:3000/student -Method POST -Body $body -ContentType "application/json" -Headers @{"Accept"="application/json"}
```

## 🎯 What You Can Do:

1. **Web Interface** (http://localhost:3000):
   - View all students
   - Add new students using the form
   - Edit existing students
   - Delete students

2. **API Endpoints**:
   - `GET /api/students` - Get all students
   - `POST /student` - Create new student
   - `GET /student/:id` - Get specific student
   - `PUT /student/:id` - Update student
   - `DELETE /student/:id` - Delete student

## 🛠️ Troubleshooting:

**MongoDB Connection Error?**
- Make sure MongoDB is running
- Check the connection string in `.env` file

**Port Already in Use?**
- Change the PORT in `.env` file

**Module Not Found?**
- Run `npm install` again

## 📚 Need Help?
Check the detailed README.md file for complete documentation!
