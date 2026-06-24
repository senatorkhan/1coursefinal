const background = document.querySelector('.background-light')
const moon = document.querySelector('.fs-banana');

moon.addEventListener('click', () => {
  background.classList.toggle('background-light-animate');
  moon.classList.toggle('fs-banana-animate');
})