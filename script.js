const form = document.getElementById('noticeForm');
const noticesContainer = document.getElementById('noticesContainer');
let notices = JSON.parse(localStorage.getItem('notices')) || [];

function getColor(username) {
  const colors = ['#2563eb', '#f97316', '#10b981', '#8b5cf6', '#dc2626', '#16a34a'];
  const index = username.charCodeAt(0) % colors.length;
  return colors[index];
}

function renderNotices() {
  noticesContainer.innerHTML = '';
  if (notices.length === 0) {
    noticesContainer.innerHTML = '<div class="no-notice">No notices yet.</div>';
    return;
  }

  notices.forEach((n, index) => {
    const div = document.createElement('div');
    div.className = 'notice';
    div.style.borderLeft = `6px solid ${getColor(n.username)}`;
    div.innerHTML = `
      <h3>${n.title}</h3>
      <p>${n.message}</p>
      <small>Posted by: <b>${n.username}</b> | ${n.date}</small>
      <button class="delete-btn" onclick="deleteNotice(${index})">Delete</button>
    `;
    noticesContainer.appendChild(div);
  });
}

function deleteNotice(index) {
  if (confirm('Do you want to delete this notice?')) {
    notices.splice(index, 1);
    localStorage.setItem('notices', JSON.stringify(notices));
    renderNotices();
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const title = document.getElementById('title').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!username || !title || !message) return;

  const newNotice = {
    username,
    title,
    message,
    date: new Date().toLocaleString()
  };

  notices.unshift(newNotice);
  localStorage.setItem('notices', JSON.stringify(notices));
  renderNotices();
  form.reset();
});

renderNotices();

