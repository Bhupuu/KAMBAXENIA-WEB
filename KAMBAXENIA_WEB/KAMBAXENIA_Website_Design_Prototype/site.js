const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.primary-nav');

if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('is-open', !open);
    menuButton.querySelector('.sr-only').textContent = open ? 'Open menu' : 'Close menu';
  });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
      menuButton.querySelector('.sr-only').textContent = 'Open menu';
    }
  });
}

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#form-success').textContent = 'Thanks. This prototype does not send enquiries yet; connect the approved form service before launch.';
    form.reset();
  });
}
