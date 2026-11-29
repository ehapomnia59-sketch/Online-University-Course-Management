# Software Requirements Specification (SRS)
## Online University Course Management System
**Course:** Advanced Software Engineering

### 1. Introduction
**1.1 Purpose**
This document describes the requirements for the Online University Course Management System. 
The system aims to provide a centralized, secure, and user-friendly platform for students, instructors,
and administrators to manage courses, assignments, grading, and communication.

**1.2 Scope**
The system will include the following core modules:
- Student Registration & Profile Management
- Course Management
- Instructor Management
- Authentication & Authorization (RBAC, JWT)
- Assignment & Submission Management
- Grades & Evaluation System
- Real-Time Notifications
- RESTful API & Database Integration

### 2. Functional Requirements
**2.1 User Roles**
- **Student:** Can register, enroll in courses, submit assignments, view grades.
- **Instructor:** Can create/manage courses, create assignments, grade submissions.
- **Admin:** Can manage users, assign instructors to courses, oversee the system.

**2.2 Authentication**
- Users must log in with a valid email and password.
- Passwords must be securely hashed using BCrypt.
- Role-Based Access Control (RBAC) must restrict access based on the user's role.

**2.3 Course Management**
- Instructors can create and update course details.
- Students can enroll or drop courses during the registration period.

**2.4 Assignment Management**
- Instructors can upload assignment prompts and set deadlines.
- Students can upload files for submission before the deadline.
- The system must prevent submissions after the deadline.

**2.5 Grades**
- Instructors can input grades and feedback for submissions.
- Students can view their grades and transcripts.

### 3. Non-Functional Requirements
- **Security:** Use JWT for secure API authentication. Protection against SQL injection and XSS.
- **Performance:** API responses should be under 500ms under normal load.
- **Reliability:** System must have 99.9% uptime.
- **Maintainability:** Code must follow the Repository Design Pattern.
- **Usability:** The user interface must be intuitive and responsive across devices.

### 4. System Architecture
- **Layered Architecture:** Presentation Layer, Business Logic Layer, Data Access Layer.
- **Design Patterns:** Repository, Factory, Singleton, Observer.
