// Dashboard functionality with real API integration
document.addEventListener('DOMContentLoaded', function() {
  // Check authentication
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  
  if (!token || !user) {
    // Not logged in, redirect to login
    window.location.href = 'login.html';
    return;
  }
  
  // Display user info
  const userData = JSON.parse(user);
  const userEmailElement = document.getElementById('userEmail');
  if (userEmailElement) {
    userEmailElement.textContent = userData.email;
  }
  
  // Set up event listeners
  const thoughtForm = document.getElementById('thoughtForm');
  const logoutBtn = document.getElementById('logoutBtn');
  
  if (thoughtForm) {
    thoughtForm.addEventListener('submit', handleAddThought);
  }
  
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }
  
  // Load thoughts on page load
  loadThoughts();
});

async function handleAddThought(event) {
  event.preventDefault();
  
  const thoughtText = document.getElementById('thoughtText').value;
  
  if (!thoughtText.trim()) {
    showMessage('Please enter a thought', 'error');
    return;
  }
  
  try {
    const response = await window.api.post('/thoughts', { text: thoughtText.trim() });
    
    // Add to display
    addThoughtToDisplay(response.thought);
    
    // Clear form
    document.getElementById('thoughtText').value = '';
    showMessage('Thought saved successfully!', 'success');
  } catch (error) {
    showMessage('Failed to save thought: ' + error.message, 'error');
  }
}

function addThoughtToDisplay(thought) {
  const container = document.getElementById('thoughtsContainer');
  
  const thoughtCard = document.createElement('div');
  thoughtCard.className = 'thought-card';
  thoughtCard.innerHTML = `
    <div class="thought-text">${escapeHtml(thought.text)}</div>
    <div class="thought-meta">
      <span class="thought-date">${new Date(thought.created_at).toLocaleString()}</span>
    </div>
  `;
  
  // Add to top of container
  container.insertBefore(thoughtCard, container.firstChild);
}

async function loadThoughts() {
  try {
    const response = await window.api.get('/thoughts');
    const thoughts = response.thoughts || [];
    
    const container = document.getElementById('thoughtsContainer');
    container.innerHTML = '';
    
    if (thoughts.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: #6b7280; padding: 20px;">No thoughts yet. Add your first thought above!</p>';
      return;
    }
    
    thoughts.forEach(thought => {
      addThoughtToDisplay(thought);
    });
    
  } catch (error) {
    console.error('Failed to load thoughts:', error);
    if (error.message.includes('token') || error.message.includes('Authentication')) {
      // Token expired or invalid, redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = 'login.html';
    } else {
      showMessage('Failed to load thoughts: ' + error.message, 'error');
    }
  }
}

function handleLogout(event) {
  event.preventDefault();
  
  // Clear local storage
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  
  // Redirect to login
  window.location.href = 'login.html';
}

function showMessage(message, type) {
  // Remove existing messages
  const existingMessages = document.querySelectorAll('.message');
  existingMessages.forEach(msg => msg.remove());
  
  // Create new message
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  messageDiv.textContent = message;
  
  // Insert at the top of main content
  const main = document.querySelector('main');
  if (main) {
    main.insertBefore(messageDiv, main.firstChild);
  }
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    messageDiv.remove();
  }, 5000);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}