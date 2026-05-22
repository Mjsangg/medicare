// public/js/navbar-template.js
// This renders the navbar into any page that includes it

function renderNavbar(activePage) {
  const pages = [
    { name: 'Home', href: '/pages/home.html', key: 'home' },
    { name: 'Register Patient', href: '/pages/register.html', key: 'register' },
    { name: 'Records', href: '/pages/records.html', key: 'records' },
    { name: 'Discharge', href: '/pages/discharge.html', key: 'discharge' },
    { name: 'About', href: '/pages/about.html', key: 'about' },
  ];

  const linksHTML = pages.map(p => `
    <li><a href="${p.href}" class="${activePage === p.key ? 'active' : ''}">${p.name}</a></li>
  `).join('');

  const navHTML = `
    <nav class="navbar">
      <div class="logo">Medi<span>Care</span></div>
      <ul class="nav-links" id="navLinks">
        ${linksHTML}
        <li><a href="#" onclick="logout()" style="color:#ffcdd2;">Logout</a></li>
      </ul>
      <div class="hamburger" onclick="toggleMenu()">
        <span></span><span></span><span></span>
      </div>
    </nav>
  `;

  document.body.insertAdjacentHTML('afterbegin', navHTML);
}