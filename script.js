const textElement = document.getElementById('typing');
const professions = [
    "TECNICO EN PROGRAMACION",
    "SOFTWARE DEVELOPER",
    "SOPORTE IT NIVEL 1 & 2",
    "LOW-CODE SPECIALIST"
];

let pIdx = 0, cIdx = 0, isDel = false;

function type() {
    const full = professions[pIdx];
    textElement.textContent = isDel ? full.substring(0, cIdx--) : full.substring(0, cIdx++);
    
    let speed = isDel ? 50 : 150;
    if (!isDel && cIdx === full.length) { isDel = true; speed = 2500; }
    else if (isDel && cIdx === 0) { isDel = false; pIdx = (pIdx + 1) % professions.length; speed = 500; }
    
    setTimeout(type, speed);
}

document.addEventListener('DOMContentLoaded', () => {
    type();
    
    // Smooth Scroll para navegación limpia
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const section = document.querySelector(this.getAttribute('href'));
            window.scrollTo({
                top: section.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
});