document.addEventListener('DOMContentLoaded', () => {
    const pillow = document.querySelector('.ps-img-2');
    const video = document.querySelector('footer video');
    
    let isDragging = false;
    let startX, startY;

    pillow.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', drag);
    window.addEventListener('mouseup', stopDrag);
    pillow.addEventListener('touchstart', startDrag, { passive: false });
    window.addEventListener('touchmove', drag, { passive: false });
    window.addEventListener('touchend', stopDrag);

    function startDrag(e) {
        isDragging = true;
        pillow.classList.add('is-dragging');
        const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
        const rect = pillow.getBoundingClientRect();
        startX = clientX - rect.left;
        startY = clientY - rect.top;
        e.preventDefault();
    }

    function drag(e) {
        if (!isDragging) return;
        const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
        pillow.style.position = 'fixed';
        pillow.style.left = (clientX - startX) + 'px';
        pillow.style.top = (clientY - startY) + 'px';
        pillow.style.bottom = 'auto';
        pillow.style.right = 'auto';
    }

    function stopDrag(e) {
        if (!isDragging) return;
        isDragging = false;
        pillow.classList.remove('is-dragging');
        const clientX = e.type.includes('touch') ? e.changedTouches[0].clientX : e.clientX;
        const clientY = e.type.includes('touch') ? e.changedTouches[0].clientY : e.clientY;
        const videoRect = video.getBoundingClientRect();
        const videoCenter = videoRect.left + (videoRect.width / 2);
        const dropZoneLeft = videoCenter - 100;
        const dropZoneRight = videoCenter + 100;
        if (clientX >= dropZoneLeft && clientX <= dropZoneRight &&
            clientY >= videoRect.top && clientY <= videoRect.bottom) {
            video.muted = false; 
            video.play().catch(err => console.log("Нужен клик для звука", err));
        }
        pillow.style.position = '';
        pillow.style.left = '';
        pillow.style.top = '';
        pillow.style.bottom = '';
        pillow.style.right = '';
    }
});

const video = document.querySelector('footer video');

video.addEventListener('ended', () => {
    video.currentTime = 0; 
    video.pause();  
    console.log("Видео закончилось и вернулось в начало");
});