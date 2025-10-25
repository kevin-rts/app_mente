// Dashboard functionality for testing
document.addEventListener('DOMContentLoaded', function() {
  // Check if we're on dashboard page
  const thoughtForm = document.getElementById('thoughtForm');
  const logoutBtn = document.getElementById('logoutBtn');
  
  if (thoughtForm) {
    thoughtForm.addEventListener('submit', handleAddThought);
  }
  
  if (logoutBtn) {
    logoutBtn.addEventListener('submit', handleLogout);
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
    // For now, just add to local display
    addThoughtToDisplay({
      id: Date.now(),
      text: thoughtText,
      created_at: new Date().toISOString()
    });
    
    // Clear form
    document.getElementById('thoughtText').value = '';
    showMessage('Thought saved! (Backend integration coming in Phase 1.3)', 'success');
  } catch (error) {
    showMessage('Failed to save thought: ' + error.message, 'error');
  }
}

function addThoughtToDisplay(thought) {
  const container = document.getElementById('thoughtsContainer');
  
  const thoughtCard = document.createElement('div');
  thoughtCard.className = 'thought-card';
  thoughtCard.innerHTML = `
    <div class="thought-text">${thought.text}</div>
    <div class="thought-meta">
      <span class="thought-date">${new Date(thought.created_at).toLocaleString()}</span>
    </div>
  `;
  
  // Add to top of container
  container.insertBefore(thoughtCard, container.firstChild);
}

async function loadThoughts() {
  try {
    // For now, show sample thoughts
    const sampleThoughts = [
      {
        id: 1,
        text: "Welcome to App Mente! This is a sample thought. The backend integration will be added in Phase 1.3.",
        created_at: new Date().toISOString()
      }
    ];
    
    const container = document.getElementById('thoughtsContainer');
    container.innerHTML = '';
    
    sampleThoughts.forEach(thought => {
      addThoughtToDisplay(thought);
    });
    
  } catch (error) {
    console.error('Failed to load thoughts:', error);
    showMessage('Failed to load thoughts', 'error');
  }
}

function handleLogout(event) {
  event.preventDefault();
  showMessage('Logout functionality will be implemented in Phase 1.3', 'success');
  // For now, just show message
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
  main.insertBefore(messageDiv, main.firstChild);
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    messageDiv.remove();
  }, 5000);
}
