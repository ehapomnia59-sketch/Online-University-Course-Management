🎓 Final Project Presentation
Online University Course Management System (UCMS)
Slide 1: Title Slide
Project Name: Online University Course Management System

Course: Advanced Software Engineering

Team Members: Marwan Amir, Yusef Saber, Ahmed Mohamed, Omnia Ehap, Sahar Ehab.

Institution: CHI (Cairo Higher Institute for Engineering, Computer Science and Management).

Slide 2: Problem Statement (المشكلة)
Traditional university course management relies on manual processes.

Challenges:

Inefficient course registration and assignment distribution.

Lack of a centralized platform for submitting assignments.

Difficulty in tracking grades and providing feedback.

High risk of data loss with paper-based submissions.

Slide 3: Proposed Solution (الحل)
A Full-Stack Web Application that digitizes the academic workflow.

Key Features:

Secure Role-Based Access Control (Students & Instructors).

Digital Assignment Management (Upload/Download files).

Automated grading interface for instructors.

Modern, responsive UI with CHI branding.

Slide 4: Technologies Used (التقنيات)
Frontend: HTML5, CSS3, JavaScript, Bootstrap 5.

Backend: Node.js, Express.js.

Database: MongoDB Atlas (NoSQL) + Mongoose.

Security: JWT (JSON Web Tokens), BCrypt.

DevOps: Git, GitHub, GitHub Actions (CI/CD).

Slide 5: System Architecture (البنية التحتية)
Layered Architecture:

Presentation Layer: Frontend (HTML/CSS/JS).
Business Logic Layer: Express Controllers & Middleware.
Data Access Layer: Mongoose Models.
Design Patterns Used:

MVC (Model-View-Controller) for code separation.

Middleware Pattern for Authentication.

Repository Pattern for database abstraction.

Slide 6: Database Design (قاعدة البيانات)
Collections:

Users: (id, name, email, password, role).

Courses: (id, title, description, instructor).

Assignments: (id, course, title, deadline, fileUrl).

Submissions: (id, assignment, student, fileUrl, grade).

Slide 7: Key Functionality Demo (شرح الوظائف)
As an Instructor:

Create courses & assignments.

Upload assignment files (PDFs).

View student submissions and assign grades.

As a Student:

View assignments and download files.

Upload solutions.

View grades and submission status.

Slide 8: Security & Testing (الأمان والاختبار)
Security:

Passwords hashed using BCrypt.

Protected routes using JWT.

File uploads secured via Multer.

Testing:

API tested via Postman.

Automated CI/CD pipeline using GitHub Actions (Code compiles successfully).

Slide 9: Challenges & Future Work (التحديات والعمل المستقبلي)
Challenges Faced:

Handling file uploads securely.

Implementing JWT authentication and role authorization.

Future Enhancements:

Real-time notifications (Socket.io).

Email integration (Nodemailer).

Admin Dashboard for system monitoring.

Slide 10: Q&A
Thank you for listening!

Any Questions?