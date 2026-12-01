# Test Plan & Test Cases
## Online University Course Management System (UCMS)

This document outlines the testing strategy and test cases used to verify the functionality and reliability of the UCMS application.

### 1. Testing Strategy
- **Unit Testing:** Testing individual functions (e.g., Password hashing, JWT generation).
- **Integration Testing:** Testing API endpoints using **Postman** to ensure Frontend and Backend communicate correctly.
- **Manual UI Testing:** Testing the user interface (Login, Upload, Grade) on Chrome and Edge browsers.

### 2. Test Cases Execution Table

| Test ID | Module | Test Scenario | Steps to Reproduce | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC-01 | Auth | Register a new Student | 1. Go to Register page.<br>2. Enter Name, Email, Password.<br>3. Select Role: Student.<br>4. Click Register. | User is created in DB. Success message appears. | As Expected | **Pass** ✅ |
| TC-02 | Auth | Login with valid credentials | 1. Enter valid email & password.<br>2. Click Login. | User is redirected to Dashboard. JWT Token is saved. | As Expected | **Pass** ✅ |
| TC-03 | Auth | Login with invalid credentials | 1. Enter wrong password.<br>2. Click Login. | Error message: "Invalid credentials". | As Expected | **Pass** ✅ |
| TC-04 | Course | Instructor creates a Course | 1. Login as Instructor.<br>2. Send POST request to `/api/courses` with title, desc, credits. | Course is saved in DB (201 Created). | As Expected | **Pass** ✅ |
| TC-05 | Assignment | Instructor creates Assignment with File | 1. Login as Instructor.<br>2. Fill title, deadline, upload PDF.<br>3. Click Create. | Assignment is created with `fileUrl` saved. | As Expected | **Pass** ✅ |
| TC-06 | Assignment | Student views Assignment | 1. Login as Student.<br>2. View courses. | Assignment title, deadline, and "View File" button appear. | As Expected | **Pass** ✅ |
| TC-07 | Submission | Student uploads submission | 1. Login as Student.<br>2. Select file and click Upload. | File is saved in `/uploads`. UI changes to "Uploaded ✅". | As Expected | **Pass** ✅ |
| TC-08 | Submission | Duplicate Submission | 1. Try to submit the same assignment twice. | Error: "You already submitted this assignment". | As Expected | **Pass** ✅ |
| TC-09 | Grading | Instructor grades submission | 1. Login as Instructor.<br>2. Click "View Submissions".<br>3. Enter Grade (e.g., 95) and Save. | Grade is saved in DB. Student can view it. | As Expected | **Pass** ✅ |
| TC-10 | Security | Access protected route without token | 1. Open Postman.<br>2. Send GET request to `/api/protected` without Header. | Error 401: "Not authorized, no token". | As Expected | **Pass** ✅ |