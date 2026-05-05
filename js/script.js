const twilight = document.querySelector('.twilight');
const sunsetshimmer = document.querySelector('.sunsetshimmer');

const jump = () => {
    twilight.classList.add('jump');

    setTimeout(() => {
        twilight.classList.remove('jump');
    }, 500);
}

const loop = setInterval(() => {
    const sunsetshimmerPosition = sunsetshimmer.offsetLeft;
    const twilightPosition = +window.getComputedStyle(twilight).bottom.replace('px', '');

    if (sunsetshimmerPosition <= 210 && sunsetshimmerPosition > 0 && twilightPosition < 80) {



        // Para a animação do cano
        sunsetshimmer.style.animation = 'none';
        sunsetshimmer.style.left = `${sunsetshimmerPosition}px`;

        // Para a animação do twilight
        twilight.style.animation = 'none';
        twilight.style.bottom = `${twilightPosition}px`;

        // Muda a imagem para Game Over
        twilight.src = './img/twilightgameover1.png';
        twilight.style.width = '67px';
        twilight.style.marginLeft = '50px';

        clearInterval(loop);
    }
}, 10);

document.addEventListener('keydown', jump);