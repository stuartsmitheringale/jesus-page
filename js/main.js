// Load shared header, navigation, and footer
async function loadIncludes() {
  try {
    const [headerRes, navRes, footerRes] = await Promise.all([
      fetch('/partials/header.html'),
      fetch('/partials/nav.html'),
      fetch('/partials/footer.html')
    ]);

    const headerHTML = await headerRes.text();
    const navHTML = await navRes.text();
    const footerHTML = await footerRes.text();

    const headerSlot = document.getElementById('header-slot');
    const footerSlot = document.getElementById('footer-slot');

    if (headerSlot) {
      headerSlot.innerHTML = headerHTML;
      const navPlaceholder = document.getElementById('nav-placeholder');
      if (navPlaceholder) navPlaceholder.innerHTML = navHTML;
    }

    if (footerSlot) footerSlot.innerHTML = footerHTML;

    // Highlight current page in nav
    const path = window.location.pathname;
    document.querySelectorAll('.main-nav a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === path || (path === '/' && href === '/') || (path.endsWith(href) && href !== '/')) {
        link.setAttribute('aria-current', 'page');
      }
    });

    // Mobile menu toggle
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.main-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open);
      });
    }

    // Submenu toggle on mobile (and click on desktop if preferred)
    document.querySelectorAll('.has-submenu > a').forEach(link => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 720) {
          e.preventDefault();
          link.parentElement.classList.toggle('open');
        }
      });
    });
  } catch (err) {
    console.error('Failed to load shared includes:', err);
  }
}

document.addEventListener('DOMContentLoaded', loadIncludes);
