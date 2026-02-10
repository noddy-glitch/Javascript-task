let users = {}; 
let loggedInUser = null;

function toggleForm() {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const formTitle = document.getElementById('form-title');
  const error = document.getElementById('error');
  error.textContent = '';

  if (loginForm.style.display === 'none') {
    loginForm.style.display = 'block';
    signupForm.style.display = 'none';
    formTitle.textContent = 'Login';
  } else {
    loginForm.style.display = 'none';
    signupForm.style.display = 'block';
    formTitle.textContent = 'Sign Up';
  }
}

function signUp() {
  const username = document.getElementById('signup-username').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value.trim();
  const error = document.getElementById('error');

  if (!username || !email || !password) {
    error.textContent = 'Please fill all fields';
    return;
  }

  if (users[username]) {
    error.textContent = 'Username already exists!';
    return;
  }

  users[username] = { email, password };
  error.textContent = '';
  alert('Sign-up successful! You can now log in.');
  toggleForm();
}

function login() {
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value.trim();
  const error = document.getElementById('error');

  const user = users[username];
  if (!user || user.password !== password) {
    error.textContent = 'Invalid username or password';
    return;
  }

  loggedInUser = username;
  showDashboard();
}

function showDashboard() {
  document.getElementById('auth-container').style.display = 'none';
  document.getElementById('dashboard').style.display = 'block';
}

function logout() {
  loggedInUser = null;
  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('auth-container').style.display = 'block';
  document.getElementById('login-username').value = '';
  document.getElementById('login-password').value = '';
  document.getElementById('error').textContent = '';
}

