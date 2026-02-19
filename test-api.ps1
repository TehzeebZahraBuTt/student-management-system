# API Testing Script for Student Management System
# Run these commands in PowerShell after starting the server

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Student Management System - API Tests" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

$baseUrl = "http://localhost:3000"

# Test 1: Get All Students
Write-Host "1️⃣  Testing GET /api/students (Get All Students)" -ForegroundColor Yellow
try {
    $students = Invoke-RestMethod -Uri "$baseUrl/api/students" -Method GET -Headers @{"Accept"="application/json"}
    Write-Host "✅ Success! Found $($students.count) students" -ForegroundColor Green
    $students | ConvertTo-Json -Depth 3
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# Test 2: Create New Student
Write-Host "2️⃣  Testing POST /student (Create New Student)" -ForegroundColor Yellow
$newStudent = @{
    Roll_number = "bsf238283"
    Student_name = "John Doe"
    Student_age = 20
    Semester = "2nd"
    Department = "CS"
} | ConvertTo-Json

try {
    $created = Invoke-RestMethod -Uri "$baseUrl/student" -Method POST -Body $newStudent -ContentType "application/json" -Headers @{"Accept"="application/json"}
    Write-Host "✅ Success! Student created" -ForegroundColor Green
    $studentId = $created.data._id
    Write-Host "Student ID: $studentId" -ForegroundColor Cyan
    $created | ConvertTo-Json -Depth 3
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
}
Write-Host ""

# Wait for user to check the ID
Read-Host "Press Enter after you have noted the Student ID from above, or enter a specific ID to test"

# Ask for student ID
$testId = Read-Host "Enter Student ID to test (or press Enter to skip remaining tests)"

if ($testId) {
    # Test 3: Get Single Student
    Write-Host "3️⃣  Testing GET /student/{id} (Get Student by ID)" -ForegroundColor Yellow
    try {
        $student = Invoke-RestMethod -Uri "$baseUrl/student/$testId" -Method GET -Headers @{"Accept"="application/json"}
        Write-Host "✅ Success! Student found" -ForegroundColor Green
        $student | ConvertTo-Json -Depth 3
    } catch {
        Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
    }
    Write-Host ""

    # Test 4: Update Student
    Write-Host "4️⃣  Testing PUT /student/{id} (Update Student)" -ForegroundColor Yellow
    $updateStudent = @{
        Roll_number = "bsf238283"
        Student_name = "John Doe Updated"
        Student_age = 21
        Semester = "3rd"
        Department = "Computer Science"
    } | ConvertTo-Json

    try {
        $updated = Invoke-RestMethod -Uri "$baseUrl/student/$testId" -Method PUT -Body $updateStudent -ContentType "application/json" -Headers @{"Accept"="application/json"}
        Write-Host "✅ Success! Student updated" -ForegroundColor Green
        $updated | ConvertTo-Json -Depth 3
    } catch {
        Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
    }
    Write-Host ""

    # Test 5: Delete Student
    $confirm = Read-Host "Do you want to test DELETE operation? (yes/no)"
    if ($confirm -eq "yes") {
        Write-Host "5️⃣  Testing DELETE /student/{id} (Delete Student)" -ForegroundColor Yellow
        try {
            $deleted = Invoke-RestMethod -Uri "$baseUrl/student/$testId" -Method DELETE -Headers @{"Accept"="application/json"}
            Write-Host "✅ Success! Student deleted" -ForegroundColor Green
            $deleted | ConvertTo-Json -Depth 3
        } catch {
            Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
        }
    }
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Testing Complete!" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
