
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('open');
}


async function checkSession() {
  try {
    const res = await fetch('/api/auth/check-session');
    const data = await res.json();
    if (!data.loggedIn) {
      window.location.href = '/pages/login.html';
    } else {
      const el = document.getElementById('nav-username');
      if (el) el.textContent = data.username;
    }
  } catch (e) {
    window.location.href = '/pages/login.html';
  }
}


function logout() {
  window.location.href = '/api/auth/logout';
}