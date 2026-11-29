const API_URL = 'http://localhost:3000/api';

function toggleForm() {
    const login = document.getElementById('login-section');
    const register = document.getElementById('register-section');
    login.style.display = login.style.display === 'none' ? 'block' : 'none';
    register.style.display = register.style.display === 'none' ? 'block' : 'none';
}

async function register() {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const role = document.getElementById('reg-role').value;

    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, role })
        });
        const data = await response.json();
        if (response.ok) {
            alert('Registration successful! Please login.');
            toggleForm();
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert('Error connecting to server');
    }
}

async function login() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();

        if (response.ok) {
            localStorage.setItem('token', data.token); // حفظ التوكن
            document.getElementById('login-section').style.display = 'none';
            document.getElementById('courses-section').style.display = 'block';
            loadCourses(); // تحميل الكورسات
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert('Error connecting to server');
    }
}

function logout() {
    localStorage.removeItem('token');
    location.reload(); // إعادة تحميل الصفحة
}

async function loadCourses() {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const response = await fetch(`${API_URL}/courses`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const courses = await response.json();

        const list = document.getElementById('courses-list');
        list.innerHTML = '';
        courses.forEach(course => {
            list.innerHTML += `
                <div style="border: 1px solid #ccc; padding: 10px; margin: 10px 0; border-radius: 5px; text-align: left;">
                    <h3>${course.title}</h3>
                    <p>${course.description}</p>
                    <p><strong>Credits:</strong> ${course.credits}</p>
                </div>
            `;
        });
    } catch (error) {
        alert('Error loading courses');
    }
}