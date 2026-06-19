var earthAngle = -60;

function rotateEarth(direction) {
    var earth = document.querySelector('.earth-img');
    if (!earth) return;
    earthAngle += direction === 'next' ? 30 : -30;
    earth.style.transform = 'rotate(' + earthAngle + 'deg)';
}
