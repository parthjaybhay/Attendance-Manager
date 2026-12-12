const TARGET_PERCENTAGE = 75;
let subjects = JSON.parse(localStorage.getItem('attendanceData')) || [];

const form = document.getElementById('subject-form');
const subjectsList = document.getElementById('subjects-list');
const overallEl = document.getElementById('overall-percentage');

// Save to browser localStorage and re-render UI
function saveAndRender() {
  localStorage.setItem('attendanceData', JSON.stringify(subjects));
  renderSubjects();
}

// Calculate Bunk / Recovery Advice
function getAttendanceAdvice(attended, total) {
  if (total === 0) return 'No classes held yet.';

  const currentPct = (attended / total) * 100;

  if (currentPct >= TARGET_PERCENTAGE) {
    // Formula: floor((attended / 0.75) - total)
    const canMiss = Math.floor(attended / (TARGET_PERCENTAGE / 100) - total);
    if (canMiss === 0) {
      return 'On the edge! Attend the next class to stay safe.';
    }
    return `Safe! You can miss ${canMiss} ${canMiss === 1 ? 'class' : 'classes'}.`;
  } else {
    // Formula: ceil((0.75 * total - attended) / 0.25)
    const needToAttend = Math.ceil(
      ((TARGET_PERCENTAGE / 100) * total - attended) / (1 - TARGET_PERCENTAGE / 100)
    );
    return `Shortage! Attend next ${needToAttend} ${needToAttend === 1 ? 'class' : 'classes'} to hit 75%.`;
  }
}

// Render all subject cards
function renderSubjects() {
  subjectsList.innerHTML = '';
  let totalAttendedAll = 0;
  let totalClassesAll = 0;

  subjects.forEach((sub, index) => {
    totalAttendedAll += sub.attended;
    totalClassesAll += sub.total;

    const pct = sub.total === 0 ? 0 : ((sub.attended / sub.total) * 100).toFixed(1);
    let statusClass = 'safe';
    if (sub.total > 0) {
      if (pct < 70) statusClass = 'danger';
      else if (pct < 75) statusClass = 'warning';
    }

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div>
        <div class="card-header">
          <h3>${sub.name}</h3>
          <button class="delete-btn" onclick="deleteSubject(${index})" title="Delete Subject">✖</button>
        </div>
        <div class="stats">
          <span>Attended: <strong>${sub.attended} / ${sub.total}</strong></span>
          <span class="percentage">${pct}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill ${statusClass}" style="width: ${Math.min(pct, 100)}%"></div>
        </div>
        <p class="advice">${getAttendanceAdvice(sub.attended, sub.total)}</p>
      </div>
      <div class="actions">
        <button class="btn-attend" onclick="markAttendance(${index}, true)">+ Attended</button>
        <button class="btn-miss" onclick="markAttendance(${index}, false)">+ Missed</button>
      </div>
    `;
    subjectsList.appendChild(card);
  });

  // Update overall header percentage
  const overallPct =
    totalClassesAll === 0 ? 0 : ((totalAttendedAll / totalClassesAll) * 100).toFixed(1);
  overallEl.textContent = `${overallPct}%`;
}

// Handle adding a new subject
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('subject-name').value.trim();
  const attended = parseInt(document.getElementById('initial-attended').value) || 0;
  const total = parseInt(document.getElementById('initial-total').value) || 0;

  if (attended > total) {
    alert('Attended classes cannot be greater than total classes!');
    return;
  }

  subjects.push({ name, attended, total });
  form.reset();
  saveAndRender();
});

// Mark class as attended or missed
window.markAttendance = function (index, isPresent) {
  subjects[index].total += 1;
  if (isPresent) {
    subjects[index].attended += 1;
  }
  saveAndRender();
};

// Delete a subject
window.deleteSubject = function (index) {
  if (confirm(`Remove "${subjects[index].name}"?`)) {
    subjects.splice(index, 1);
    saveAndRender();
  }
};

// Initial load
renderSubjects();