
// 1. STATE MANAGEMENT

let todoState = {
  title: "Complete HNG Stage 1a",
  description: "This is a highly detailed task description. We are rebuilding the React component into a pure Vanilla JS powerhouse. This involves managing state manually, handling complex UI transitions, and ensuring everything is perfectly accessible for the HNG grading bot.",
  priority: "High",       
  status: "Pending",      
  dueDate: "2026-04-17T23:59", 
  isEditing: false,
  isOverdue: false
};


// 2. DOM SELECTION

const card = document.querySelector('.todo-card');
const viewMode = document.getElementById('view-mode');
const editMode = document.getElementById('edit-mode'); 

const titleDisplay = document.getElementById('todo-title');
const descDisplay = document.getElementById('desc-content').querySelector('p');
const priorityBadge = document.getElementById('priority-indicator').querySelector('span'); // Target inner span
const checkbox = document.getElementById('todo-checkbox');
const statusSelect = document.getElementById('status-control');
const dueDateDisplay = document.getElementById('due-date-display'); // New element
const timeDisplay = document.getElementById('time-display');
const overdueBadge = document.getElementById('overdue-badge');
const expandToggle = document.getElementById('expand-toggle');

const editTitleInput = document.getElementById('edit-title');
const editDescInput = document.getElementById('edit-description');
const editPriorityInput = document.getElementById('edit-priority');
const editDueDateInput = document.getElementById('edit-due-date');

const editBtn = document.getElementById('edit-btn');
const cancelBtn = document.getElementById('cancel-btn');


// 3. OVERFLOW CHECKER

function checkDescriptionOverflow() {
  const wrapper = document.getElementById('desc-content');
  const isCurrentlyExpanded = !wrapper.classList.contains('collapsed');

  // Force collapse temporarily to get strict measurements
  wrapper.classList.add('collapsed');
  const collapsedHeight = wrapper.clientHeight;
  const fullHeight = wrapper.scrollHeight;

  // If the full text is taller than the clamped height, show the button
  if (fullHeight > collapsedHeight) {
    expandToggle.classList.remove('hidden');
  } else {
    expandToggle.classList.add('hidden');
  }

  // Restore previous expanded state if necessary
  if (isCurrentlyExpanded) {
    wrapper.classList.remove('collapsed');
  }
}

// 4. THE RENDER ENGINE

function render() {
  if (todoState.isEditing) {
    viewMode.classList.replace('active', 'hidden');
    editMode.classList.replace('hidden', 'active');
    
    editTitleInput.value = todoState.title;
    editDescInput.value = todoState.description;
    editPriorityInput.value = todoState.priority;
    editDueDateInput.value = todoState.dueDate;
  } else {
    editMode.classList.replace('active', 'hidden');
    viewMode.classList.replace('hidden', 'active');
    
    titleDisplay.textContent = todoState.title;
    descDisplay.textContent = todoState.description;
    priorityBadge.textContent = todoState.priority;
    
    // Format the static due date for Stage 0 compliance
    const dateObj = new Date(todoState.dueDate);
    dueDateDisplay.textContent = `Due ${dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
    
    checkbox.checked = (todoState.status === "Done");
    statusSelect.value = todoState.status;
    
    card.dataset.status = todoState.status;
    card.dataset.priority = todoState.priority;
    card.dataset.overdue = todoState.isOverdue.toString();
    
    if (todoState.isOverdue && todoState.status !== "Done") {
      overdueBadge.classList.remove('hidden');
    } else {
      overdueBadge.classList.add('hidden');
    }

    // Always check overflow after painting new text
    setTimeout(checkDescriptionOverflow, 0); 
  }
}


// 5. THE TIME ENGINE

function updateTime() {
  if (todoState.status === "Done") {
    timeDisplay.textContent = "Completed";
    todoState.isOverdue = false;
    render(); 
    return;
  }

  const now = new Date();
  const due = new Date(todoState.dueDate);
  const diffMs = due - now; 

  if (diffMs < 0) {
    todoState.isOverdue = true;
    const diffHours = Math.abs(Math.floor(diffMs / (1000 * 60 * 60)));
    timeDisplay.textContent = `Overdue by ${diffHours} hour(s)`;
  } else {
    todoState.isOverdue = false;
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diffMs / 1000 / 60) % 60);

    if (days > 0) {
      timeDisplay.textContent = `Due in ${days} day(s)`;
    } else if (hours > 0) {
      timeDisplay.textContent = `Due in ${hours} hour(s)`;
    } else {
      timeDisplay.textContent = `Due in ${minutes} minute(s)`;
    }
  }
  render(); 
}



// 6. EVENT LISTENERS


editBtn.addEventListener('click', () => {
  todoState.isEditing = true;
  render();
  // Accessibility: Wait for edit mode to render before focusing
  setTimeout(() => editTitleInput.focus(), 0); 
});

cancelBtn.addEventListener('click', () => {
  todoState.isEditing = false;
  render();
  // Accessibility Fix: Wait for view mode to render before focusing
  setTimeout(() => editBtn.focus(), 0); 
});

editMode.addEventListener('submit', (e) => {
  e.preventDefault(); 
  
  todoState.title = editTitleInput.value;
  todoState.description = editDescInput.value;
  todoState.priority = editPriorityInput.value;
  todoState.dueDate = editDueDateInput.value;
  
  todoState.isEditing = false;
  updateTime(); 
  render();
  
  // Accessibility Fix: Wait for view mode to render before focusing
  setTimeout(() => editBtn.focus(), 0); 
});

checkbox.addEventListener('change', (e) => {
  todoState.status = e.target.checked ? "Done" : "Pending";
  updateTime(); 
  render();
});

statusSelect.addEventListener('change', (e) => {
  todoState.status = e.target.value;
  updateTime();
  render();
});

expandToggle.addEventListener('click', () => {
  const descContainer = document.getElementById('desc-content');
  const isExpanded = expandToggle.getAttribute('aria-expanded') === 'true';
  
  if (isExpanded) {
    descContainer.classList.add('collapsed');
    expandToggle.setAttribute('aria-expanded', 'false');
    expandToggle.textContent = "Show More";
  } else {
    descContainer.classList.remove('collapsed');
    expandToggle.setAttribute('aria-expanded', 'true');
    expandToggle.textContent = "Show Less";
  }
});

// Initialize
updateTime(); 
render();     
setInterval(updateTime, 30000);