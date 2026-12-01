# Security Analysis & Vulnerability Review
## Online University Course Management System (UCMS)

This document outlines the security measures implemented in the system to protect user data and prevent unauthorized access.

### 1. Authentication & Authorization
- **JWT (JSON Web Tokens):** Used for stateless authentication. Upon successful login, the server generates a JWT that expires in 1 day. The client must send this token in the `Authorization` header for protected routes.
- **Role-Based Access Control (RBAC):** Middleware (`authorize()`) is used to restrict access based on user roles:
  - Only `instructor` and `admin` can create courses and assignments.
  - Only `student` can submit assignments.
  - Only `instructor` can view submissions and assign grades.

### 2. Password Security
- **BCrypt Hashing:** Passwords are never stored in plain text. They are hashed using `bcryptjs` with a salt round of 10 before being saved to the database. This protects against rainbow table attacks.
- **Comparison:** During login, the provided password is compared with the hashed password using `bcrypt.compare()`.

### 3. Data Protection
- **Environment Variables (.env):** Sensitive data such as the MongoDB URI and JWT Secret Key are stored in a `.env` file, which is ignored by Git (`.gitignore`) to prevent leaking credentials to the public repository.
- **Mongoose ODM:** Using Mongoose helps prevent NoSQL Injection attacks by sanitizing queries and ensuring data types match the Schema.

### 4. File Upload Security
- **Multer Middleware:** Handles file uploads securely. Files are renamed using `Date.now() + original extension` to prevent file overwrite attacks.
- **Static Folder:** Uploaded files are served statically from the `uploads/` directory, separate from the source code.

### 5. API Security (CORS)
- **CORS (Cross-Origin Resource Sharing):** Configured using the `cors` package to allow the frontend application to communicate with the backend API safely, preventing unauthorized external domains from making requests.