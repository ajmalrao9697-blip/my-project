// Authentication module
const users = [
    { username: "admin", password: "admin123" },
    { username: "user", password: "user123" }
];

document.getElementById('loginBtn').addEventListener('click', function() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorElement = document.getElementById('loginError');

    // Validate credentials
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        // Successful login
        document.getElementById('loginSection').classList.add('hidden');
        document.getElementById('appSection').classList.remove('hidden');
        document.getElementById('userGreeting').textContent = `Welcome, ${username}!`;
    } else {
        errorElement.textContent = 'Invalid username or password';
    }
});

document.getElementById('logoutBtn').addEventListener('click', function() {
    // Reset form and hide app section
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('loginError').textContent = '';
    
    document.getElementById('appSection').classList.add('hidden');
    document.getElementById('loginSection').classList.remove('hidden');
});