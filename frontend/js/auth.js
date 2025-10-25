// Basic authentication handling for testing
document.addEventListener('DOMContentLoaded', function() {
  // Check if we're on login or register page
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
  
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }
});

async function handleLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  try {
    // For now, just show a success message
    showMessage('Login functionality will be implemented in Phase 1.3', 'success');
    console.log('Login attempt:', { email, password });
  } catch (error) {
    showMessage('Login failed: ' + error.message, 'error');
  }
}

async function handleRegister(event) {
  event.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  
  if (password !== confirmPassword) {
    showMessage('Passwords do not match', 'error');
    return;
  }
  
  try {
    // For now, just show a success message
    showMessage('Registration functionality will be implemented in Phase 1.3', 'success');
    console.log('Registration attempt:', { email, password });
  } catch (error) {
    showMessage('Registration failed: ' + error.message, 'error');
  }
}

function showMessage(message, type) {
  // Remove existing messages
  const existingMessages = document.querySelectorAll('.message');
  existingMessages.forEach(msg => msg.remove());
  
  // Create new message
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  messageDiv.textContent = message;
  
  // Insert at the top of the form
  const form = document.querySelector('form');
  form.parentNode.insertBefore(messageDiv, form);
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    messageDiv.remove();
  }, 5000);
}
