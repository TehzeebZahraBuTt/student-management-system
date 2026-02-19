# 📚 Student Management System

A complete full-stack Student Management System built with Node.js, Express, MongoDB, and EJS with full CRUD operations and RESTful API endpoints.

## 🚀 Features

- ✅ Complete CRUD Operations (Create, Read, Update, Delete)
- ✅ RESTful API Endpoints
- ✅ Web Interface with EJS Templates
- ✅ MongoDB Database Integration
- ✅ JSON Response Format with Status Codes
- ✅ Responsive Design
- ✅ Input Validation
- ✅ Error Handling

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn package manager

## 🛠️ Installation

1. **Navigate to the project directory:**
   ```bash
   cd pms-2
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Edit the `.env` file and update MongoDB connection string if needed:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/student_management_db
   ```

4. **Make sure MongoDB is running:**
   ```bash
   # For Windows (if installed as service)
   net start MongoDB
   
   # Or run mongod manually
   mongod
   ```

5. **Start the server:**
   ```bash
   # Production mode
   npm start
   
   # Development mode (with auto-restart)
   npm run dev
   ```

6. **Open your browser:**
   ```
   http://localhost:3000
   ```

## 🌐 API Endpoints

### 1. Get All Students
**Endpoint:** `GET /students` or `GET /api/students`

**Description:** Returns all students from the database

**Response:**
```json
{
  "success": true,
  "statusCode": 200,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "Roll_number": "bsf238283",
      "Student_name": "John Doe",
      "Student_age": 20,
      "Semester": "2nd",
      "Department": "CS",
      "createdAt": "2026-02-19T10:30:00.000Z",
      "updatedAt": "2026-02-19T10:30:00.000Z"
    }
  ]
}
```

---

### 2. Create New Student
**Endpoint:** `POST /student`

**Description:** Creates a new student record

**Request Headers:**
```
Content-Type: application/json
Accept: application/json
```

**Request Body:**
```json
{
  "Roll_number": "bsf238283",
  "Student_name": "John Doe",
  "Student_age": 20,
  "Semester": "2nd",
  "Department": "CS"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Student created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "Roll_number": "bsf238283",
    "Student_name": "John Doe",
    "Student_age": 20,
    "Semester": "2nd",
    "Department": "CS",
    "createdAt": "2026-02-19T10:30:00.000Z",
    "updatedAt": "2026-02-19T10:30:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "statusCode": 400,
  "message": "All fields are required"
}
```

---

### 3. Get Student by ID
**Endpoint:** `GET /student/:id`

**Description:** Returns a specific student by ID

**Example:** `GET /student/507f1f77bcf86cd799439011`

**Success Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "Roll_number": "bsf238283",
    "Student_name": "John Doe",
    "Student_age": 20,
    "Semester": "2nd",
    "Department": "CS",
    "createdAt": "2026-02-19T10:30:00.000Z",
    "updatedAt": "2026-02-19T10:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Student not found"
}
```

---

### 4. Update Student
**Endpoint:** `PUT /student/:id`

**Description:** Updates an existing student record

**Request Headers:**
```
Content-Type: application/json
Accept: application/json
```

**Request Body:**
```json
{
  "Roll_number": "bsf238283",
  "Student_name": "John Doe Updated",
  "Student_age": 21,
  "Semester": "3rd",
  "Department": "CS"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Student updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "Roll_number": "bsf238283",
    "Student_name": "John Doe Updated",
    "Student_age": 21,
    "Semester": "3rd",
    "Department": "CS",
    "createdAt": "2026-02-19T10:30:00.000Z",
    "updatedAt": "2026-02-19T11:00:00.000Z"
  }
}
```

---

### 5. Delete Student
**Endpoint:** `DELETE /student/:id`

**Description:** Deletes a student record

**Request Headers:**
```
Accept: application/json
```

**Success Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Student deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "Roll_number": "bsf238283",
    "Student_name": "John Doe",
    "Student_age": 20,
    "Semester": "2nd",
    "Department": "CS"
  }
}
```

---

## 🧪 Testing API Endpoints

### Using cURL:

**1. Get All Students:**
```bash
curl -X GET http://localhost:3000/api/students -H "Accept: application/json"
```

**2. Create Student:**
```bash
curl -X POST http://localhost:3000/student \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d "{\"Roll_number\":\"bsf238283\",\"Student_name\":\"John Doe\",\"Student_age\":20,\"Semester\":\"2nd\",\"Department\":\"CS\"}"
```

**3. Get Single Student:**
```bash
curl -X GET http://localhost:3000/student/{id} -H "Accept: application/json"
```

**4. Update Student:**
```bash
curl -X PUT http://localhost:3000/student/{id} \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d "{\"Roll_number\":\"bsf238283\",\"Student_name\":\"John Updated\",\"Student_age\":21,\"Semester\":\"3rd\",\"Department\":\"CS\"}"
```

**5. Delete Student:**
```bash
curl -X DELETE http://localhost:3000/student/{id} -H "Accept: application/json"
```

### Using PowerShell:

**1. Get All Students:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/students" -Method GET -Headers @{"Accept"="application/json"}
```

**2. Create Student:**
```powershell
$body = @{
    Roll_number = "bsf238283"
    Student_name = "John Doe"
    Student_age = 20
    Semester = "2nd"
    Department = "CS"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/student" -Method POST -Body $body -ContentType "application/json" -Headers @{"Accept"="application/json"}
```

**3. Get Single Student:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/student/{id}" -Method GET -Headers @{"Accept"="application/json"}
```

**4. Update Student:**
```powershell
$body = @{
    Roll_number = "bsf238283"
    Student_name = "John Updated"
    Student_age = 21
    Semester = "3rd"
    Department = "CS"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/student/{id}" -Method PUT -Body $body -ContentType "application/json" -Headers @{"Accept"="application/json"}
```

**5. Delete Student:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/student/{id}" -Method DELETE -Headers @{"Accept"="application/json"}
```

## 📁 Project Structure

```
pms-2/
├── controllers/
│   └── studentController.js    # Business logic for CRUD operations
├── models/
│   └── Student.js              # MongoDB schema for Student
├── routes/
│   └── studentRoutes.js        # API and web routes
├── views/
│   ├── index.ejs               # List all students
│   ├── create.ejs              # Create new student form
│   └── edit.ejs                # Edit student form
├── public/
│   └── css/
│       └── style.css           # Styling
├── .env                        # Environment variables
├── .gitignore                  # Git ignore file
├── package.json                # Dependencies
├── server.js                   # Main server file
└── README.md                   # Documentation
```

## 💾 Database Schema

```javascript
{
  Roll_number: String (required, unique),
  Student_name: String (required),
  Student_age: Number (required, min: 1, max: 100),
  Semester: String (required),
  Department: String (required),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## 🎨 Web Interface

The application provides a beautiful web interface to:
- View all students in a table format
- Add new students using a form
- Edit existing student information
- Delete students with confirmation

Access the web interface at: `http://localhost:3000/students`

## ⚠️ Error Handling

All API endpoints return appropriate HTTP status codes:

- **200** - Success (GET, PUT, DELETE)
- **201** - Created (POST)
- **400** - Bad Request (Validation errors)
- **404** - Not Found (Resource doesn't exist)
- **500** - Internal Server Error

## 🔧 Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Template Engine:** EJS (Embedded JavaScript)
- **Styling:** Custom CSS
- **Other:** dotenv, body-parser, method-override

## 📝 Notes

- All API responses are in JSON format
- Status codes are included in all responses
- The web interface uses form submissions for CRUD operations
- API endpoints require appropriate headers (`Accept: application/json`) for JSON responses
- Roll numbers must be unique

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📄 License

ISC

---

**Created with ❤️ for Web Technology Course**
