const bloques = document.querySelectorAll('.left > div:not(.overlay)');
let current = 0;
const rightBloques = document.querySelectorAll('.right > div');
const leftSteps = [0, 5, 10, 15, 20, 30, 40, 45];

document.addEventListener('click', function() {
    if (current === bloques.length) {
    const leftLids = document.querySelectorAll('.overlay-left .lid');
    leftLids.forEach(function(lid) {
        lid.style.cssText = 'height: 50% !important; transition: none !important;';
    });
    current++;
    return;
}

    if (current > bloques.length) return;

    if (current > 0) {
        bloques[current - 1].classList.add('past');
    }
    
    const bloque = bloques[current];
    const images = bloque.querySelectorAll('img');
    const container = document.querySelector('.left');
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    
    images.forEach(function(img, index) {
        const left = Math.random() * (containerWidth - 350);
        const top = Math.random() * (containerHeight - 400);
        const rotation = (Math.random() * 30) - 15;
        
        setTimeout(function() {
            img.style.position = 'absolute';
            img.style.left = left + 'px';
            img.style.top = top + 'px';
            img.style.transform = 'rotate(' + rotation + 'deg)';
            img.style.display = 'block';
        }, index * 3000);
    });

    if (rightBloques[current]) {
        rightBloques[current].classList.add('active');
    }

    const leftLids = document.querySelectorAll('.overlay-left .lid');
    leftLids.forEach(function(lid) {
        lid.style.height = leftSteps[current] + '%';
    });

    current++;
});