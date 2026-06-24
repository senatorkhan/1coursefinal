(function () {
  initStars();
  initNavDrawer();
  initSmoothScroll();
})();

function initStars() {
  document.querySelectorAll('[data-stars]').forEach(function (container) {
    var count = parseInt(container.dataset.stars, 10) || 30;
    for (var i = 0; i < count; i++) {
      var star = document.createElement('div');
      star.className = 'star';
      var size = Math.random() * 2 + 0.5;
      star.style.cssText =
        'width:' + size + 'px;height:' + size + 'px;' +
        'top:' + (Math.random() * 100) + '%;' +
        'left:' + (Math.random() * 100) + '%;' +
        'animation-delay:' + (Math.random() * 4) + 's;' +
        'animation-duration:' + (2 + Math.random() * 3) + 's';
      container.appendChild(star);
    }
  });
}

function initNavDrawer() {
  var drawer = document.getElementById('navDrawer');
  if (!drawer) return;

  var openBtn = document.querySelector('[data-nav-open]');
  var closeBtns = drawer.querySelectorAll('[data-nav-close]');
  var links = drawer.querySelectorAll('.nav-drawer__link');

  if (openBtn) {
    openBtn.addEventListener('click', function () {
      drawer.classList.add('nav-drawer--open');
      document.body.style.overflow = 'hidden';
    });
  }

  closeBtns.forEach(function (btn) {
    btn.addEventListener('click', closeNav);
  });

  links.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  function closeNav() {
    drawer.classList.remove('nav-drawer--open');
    document.body.style.overflow = '';
  }
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function openBookingModal() {
  var drawer = document.getElementById('navDrawer');
  if (drawer && drawer.classList.contains('nav-drawer--open')) {
    drawer.classList.remove('nav-drawer--open');
    document.body.style.overflow = '';
  }
  var hero = document.getElementById('hero');
  if (hero) {
    openSectionModal(hero, 'booking');
  }
}
