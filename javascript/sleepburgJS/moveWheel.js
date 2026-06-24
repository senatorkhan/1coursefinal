const button = document.querySelector('.button-2ss')
const wheel = document.querySelector('.round-wheel')
let currentRotation = 0;

button.addEventListener('click', () => {
  currentRotation += 1800 + Math.floor(Math.random() * 360)
  wheel.style.transform = `rotate(${currentRotation}deg)`;
})