const API_URL = 'http://localhost:3000/api';

window.onload = function() {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (token && role) {
        document.getElementById('auth-section').classList.add('hidden');
        document.getElementById('dashboard-section').classList.remove('hidden');
        document.getElementById('logout-btn').classList.remove('hidden');
        document.getElementById('welcome-msg').innerText = `Welcome, ${role.charAt(0).toUpperCase() + role.slice(1)}!`;
        if (role === 'instructor') {
            document.getElementById('instructor-panel').classList.remove('hidden');
        }
        loadCourses();
    }
};

function toggleForm() {
    document.getElementById('login-form').classList.toggle('hidden');
    document.getElementById('register-form').classList.toggle('hidden');
    document.getElementById('auth-title').innerText = document.getElementById('login-form').classList.contains('hidden') ? 'Register' : 'Login';
}

async function register() {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const role = document.getElementById('reg-role').value;

    const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
    });
    if (response.ok) {
        alert('Registration successful! Please login.');
        toggleForm();
    } else {
        const data = await response.json();
        alert(data.message);
    }
}

async function login() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    const data = await response.json();

    if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);

        document.getElementById('auth-section').classList.add('hidden');
        document.getElementById('dashboard-section').classList.remove('hidden');
        document.getElementById('logout-btn').classList.remove('hidden');

        document.getElementById('welcome-msg').innerText = `Welcome, ${data.role.charAt(0).toUpperCase() + data.role.slice(1)}!`;

        if (data.role === 'instructor') {
            document.getElementById('instructor-panel').classList.remove('hidden');
        }
        loadCourses();
    } else {
        alert(data.message);
    }
}

function logout() {
    localStorage.clear();
    location.reload();
}

async function loadCourses() {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const container = document.getElementById('courses-container');
    container.innerHTML = '';

    const response = await fetch(`${API_URL}/courses`, { headers: { 'Authorization': `Bearer ${token}` } });
    const courses = await response.json();

    for (let course of courses) {
        const assignRes = await fetch(`${API_URL}/assignments/course/${course._id}`, { headers: { 'Authorization': `Bearer ${token}` } });
        const assignments = await assignRes.json();

        let assignmentsHTML = '';
        for (let a of assignments) {
            assignmentsHTML += `<li class="list-group-item d-flex flex-column">`;
            assignmentsHTML += `<div class="d-flex justify-content-between align-items-center mb-2">
                                    <span><strong>${a.title}</strong> (Due: ${new Date(a.deadline).toLocaleDateString()})</span>`;

            if (role === 'instructor') {
                let fileBtn = '';
                if (a.fileUrl) {
                    fileBtn = `<a href="${a.fileUrl}" target="_blank" class="btn btn-sm btn-info text-white">👁️ View File</a>`;
                }

                assignmentsHTML += `<div class="d-flex gap-2">
                    ${fileBtn}
                    <button class="btn btn-sm btn-outline-secondary" onclick="viewSubmissions('${a._id}')">View Submissions</button>
                    <button class="btn btn-sm btn-warning" onclick="editAssignment('${a._id}', '${a.title}')">✏️ Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteAssignment('${a._id}')">🗑️ Delete</button>
                </div>`;
            } else if (role === 'student') {
                let studentFileBtn = '';
                if (a.fileUrl) {
                    studentFileBtn = `<a href="${a.fileUrl}" target="_blank" class="btn btn-sm btn-info text-white me-2">👁️ View Assignment File</a>`;
                }

                // هنا التعديل: لو الطالب رفع قبل كده، منعرضش فورم الرفع ومنعرضش حالة الرفع
                if (a.mySubmission) {
                    assignmentsHTML += `<div class="d-flex gap-2 align-items-center mt-2">
                        ${studentFileBtn}
                        <a href="${a.mySubmission.fileUrl}" target="_blank" class="btn btn-sm btn-success">👁️ View My Submission</a>
                        <span class="badge bg-secondary p-2">✅ Uploaded (Grade: ${a.mySubmission.grade || 'Pending'})</span>
                    </div>`;
                } else {
                    assignmentsHTML += `<div class="d-flex gap-2 mt-2">
                        ${studentFileBtn}
                        <input type="file" id="file-${a._id}" class="form-control form-control-sm" style="width: 200px;">
                        <button class="btn btn-sm btn-primary" onclick="submitAssignment('${a._id}')">Upload</button>
                    </div>`;
                }
            }
            assignmentsHTML += `</div>`;
            assignmentsHTML += `</li>`;
        }

        container.innerHTML += `
            <div class="card mb-4">
                <div class="card-body">
                    <h5 class="card-title">${course.title}</h5>
                    <p class="card-text text-muted">${course.description}</p>
                    <ul class="list-group list-group-flush mt-3">
                        ${assignmentsHTML || '<li class="list-group-item text-muted">No assignments.</li>'}
                    </ul>
                </div>
            </div>`;
    }
}

async function createAssignment() {
    const token = localStorage.getItem('token');
    const title = document.getElementById('assign-title').value;
    const deadline = document.getElementById('assign-deadline').value;
    const fileInput = document.getElementById('assign-file');

    const coursesRes = await fetch(`${API_URL}/courses`, { headers: { 'Authorization': `Bearer ${token}` } });
    const courses = await coursesRes.json();
    if (courses.length === 0) return alert("No courses available.");

    const formData = new FormData();
    formData.append('courseId', courses[0]._id);
    formData.append('title', title);
    formData.append('description', 'New Assignment');
    formData.append('deadline', deadline);

    if (fileInput.files.length > 0) {
        formData.append('file', fileInput.files[0]);
    }

    try {
        const response = await fetch(`${API_URL}/assignments`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` },
            body: formData
        });

        if (response.ok) {
            alert('Assignment Created!');
            document.getElementById('assign-title').value = '';
            document.getElementById('assign-file').value = '';
            loadCourses();
        } else {
            const data = await response.json();
            alert('❌ Error: ' + data.message);
        }
    } catch (error) {
        alert('❌ Error creating assignment: ' + error.message);
    }
}

async function submitAssignment(assignmentId) {
    event.preventDefault();
    const token = localStorage.getItem('token');
    const fileInput = document.getElementById(`file-${assignmentId}`);
    if (fileInput.files.length === 0) return alert('Please select a file first.');

    const formData = new FormData();
    formData.append('assignmentId', assignmentId);
    formData.append('file', fileInput.files[0]);

    try {
        const response = await fetch(`${API_URL}/assignments/submit`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` },
            body: formData
        });

        const data = await response.json();
        if (response.ok) {
            alert('✅ File uploaded successfully!');
            loadCourses(); // تحديث الصفحة عشان الزرار يتغير
        } else {
            alert('❌ Error: ' + data.message);
        }
    } catch (error) {
        alert('❌ Error uploading file: ' + error.message);
    }
}

async function viewSubmissions(assignmentId) {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/assignments/submissions/${assignmentId}`, { headers: { 'Authorization': `Bearer ${token}` } });
    const submissions = await response.json();

    if (submissions.length === 0) {
        return alert('ℹ️ No submissions yet for this assignment.');
    }

    let html = '<h6 class="mt-3 text-primary">Student Submissions:</h6><ul class="list-group">';
    submissions.forEach(s => {
        html += `
            <li class="list-group-item d-flex justify-content-between align-items-center mb-2">
                <div>
                    <strong>${s.student ? s.student.name : 'Unknown Student'}</strong> <br>
                    <a href="${s.fileUrl}" target="_blank" class="btn btn-sm btn-info text-white mt-1">👁️ View File</a>
                </div>
                <div class="d-flex gap-2 align-items-center">
                    <input type="number" id="grade-${s._id}" class="form-control form-control-sm" placeholder="Grade" style="width: 80px;" value="${s.grade || ''}">
                    <button class="btn btn-sm btn-success" onclick="gradeSubmission('${s._id}')">Save</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteSubmission('${s._id}')">🗑️ Delete</button>
                </div>
            </li>`;
    });
    html += '</ul>';

    const modalHtml = `
        <div class="modal fade show d-block" tabindex="-1" style="background: rgba(0,0,0,0.5);">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Submissions for Assignment</h5>
                        <button type="button" class="btn-close" onclick="this.closest('.modal').remove()"></button>
                    </div>
                    <div class="modal-body">${html}</div>
                </div>
            </div>
        </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

async function gradeSubmission(submissionId) {
    const token = localStorage.getItem('token');
    const grade = document.getElementById(`grade-${submissionId}`).value;

    const response = await fetch(`${API_URL}/assignments/grade/${submissionId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ grade: Number(grade) })
    });

    if (response.ok) {
        alert('Grade saved successfully!');
    }
}

async function deleteSubmission(submissionId) {
    const token = localStorage.getItem('token');
    if (!confirm('Are you sure you want to delete this submission?')) return;

    const response = await fetch(`${API_URL}/assignments/submission/${submissionId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });

    if (response.ok) {
        alert('✅ Submission deleted successfully');
        document.querySelector('.modal').remove();
        loadCourses();
    } else {
        const data = await response.json();
        alert('❌ Error: ' + data.message);
    }
}

async function editAssignment(assignmentId, currentTitle) {
    const newTitle = prompt("Enter new assignment title:", currentTitle);
    if (newTitle === null || newTitle === "") return;

    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/assignments/${assignmentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ title: newTitle, description: 'Updated description', deadline: new Date() })
    });

    if (response.ok) {
        alert('✅ Assignment updated successfully!');
        loadCourses();
    } else {
        alert('❌ Error updating assignment');
    }
}

async function deleteAssignment(assignmentId) {
    if (!confirm('Are you sure you want to delete this assignment and all its submissions?')) return;

    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/assignments/${assignmentId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });

    if (response.ok) {
        alert('✅ Assignment deleted successfully!');
        loadCourses();
    } else {
        alert('❌ Error deleting assignment');
    }
}