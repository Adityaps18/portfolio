(() => {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScrollY = window.scrollY;
  let scheduled = false;

  const updateNavbar = () => {
    const currentScrollY = window.scrollY;
    const menuOpen = document.querySelector('.nav-links.active');

    if (currentScrollY < 80 || menuOpen) {
      navbar.classList.remove('navbar-hidden');
    } else if (currentScrollY > lastScrollY + 6) {
      navbar.classList.add('navbar-hidden');
    } else if (currentScrollY < lastScrollY - 6) {
      navbar.classList.remove('navbar-hidden');
    }

    lastScrollY = currentScrollY;
    scheduled = false;
  };

  window.addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateNavbar);
  }, { passive: true });
})();