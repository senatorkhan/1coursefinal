const hero = document.getElementById('hero');
const body = hero.querySelector('.character-body');

hero.addEventListener('click', () => {
  if (!body.classList.contains('jump-animation')) {
    body.classList.add('jump-animation');
    setTimeout(() => {
      body.classList.remove('jump-animation');
    }, 500);
  }
});