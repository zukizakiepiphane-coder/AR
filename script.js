// Ouvrir le cadeau
function openGift() {
    const mainPage = document.getElementById('mainPage');
    const giftPage = document.getElementById('giftPage');
    
    // Animation de sortie de la page principale
    mainPage.style.animation = 'slideOut 0.6s ease-in forwards';
    
    // Afficher la page cadeau
    setTimeout(() => {
        mainPage.classList.add('hidden');
        giftPage.classList.remove('hidden');
        playSound();
        startPoemScroll();
        startAutoCarousel();
        createFireworks();
    }, 300);
}

// Fermer le cadeau
function closeGift() {
    const mainPage = document.getElementById('mainPage');
    const giftPage = document.getElementById('giftPage');
    
    stopPoemScroll();
    stopAutoCarousel();
    
    giftPage.style.animation = 'slideOut 0.6s ease-in forwards';
    
    setTimeout(() => {
        giftPage.classList.add('hidden');
        mainPage.classList.remove('hidden');
        mainPage.style.animation = 'fadeIn 0.8s ease-in';
    }, 300);
}

// Variable pour suivre l'auto-scroll
let scrollInterval = null;

// Démarrer le défilement automatique du poème
function startPoemScroll() {
    const poemContainer = document.querySelector('.poem-container');
    let scrollDirection = 1; // 1 = vers le bas, -1 = vers le haut
    
    // Attendre un peu avant de commencer le scroll
    setTimeout(() => {
        scrollInterval = setInterval(() => {
            const maxScroll = poemContainer.scrollHeight - poemContainer.clientHeight;
            
            // Monter jusqu'en bas
            if (poemContainer.scrollTop >= maxScroll) {
                scrollDirection = -1;
            }
            // Redescendre jusqu'en haut
            else if (poemContainer.scrollTop <= 0) {
                scrollDirection = 1;
            }
            
            poemContainer.scrollTop += scrollDirection * 1; // Vitesse du scroll
        }, 30);
    }, 500);
}

// Arrêter le défilement
function stopPoemScroll() {
    if (scrollInterval) {
        clearInterval(scrollInterval);
        scrollInterval = null;
    }
}

// Jouer le son du fichier audio une seule fois
function playSound() {
    const audio = document.getElementById('giftSound');
    if (audio) {
        audio.currentTime = 0;
        audio.pause();
        setTimeout(() => {
            audio.play().catch(err => console.log('Erreur audio:', err));
        }, 50);
    }
}

// Variables pour le carrousel
let currentPhotoIndex = 0;
const photos = document.querySelectorAll('.circle-photo');

// Changer vers la photo suivante
function nextPhoto() {
    updatePhoto(1);
}

// Changer vers la photo précédente
function prevPhoto() {
    updatePhoto(-1);
}

// Mettre à jour la photo actuelle
function updatePhoto(direction) {
    photos[currentPhotoIndex].classList.remove('active');
    currentPhotoIndex = (currentPhotoIndex + direction + photos.length) % photos.length;
    photos[currentPhotoIndex].classList.add('active');
    
    createFireworks();
}

// Auto-carrousel
let autoCarouselInterval = null;

function startAutoCarousel() {
    autoCarouselInterval = setInterval(() => {
        nextPhoto();
    }, 4000);
}

function stopAutoCarousel() {
    if (autoCarouselInterval) {
        clearInterval(autoCarouselInterval);
        autoCarouselInterval = null;
    }
}

// Créer des feux d'artifice
function createFireworks() {
    const fireworksContainer = document.querySelector('.fireworks');
    
    for (let i = 0; i < 8; i++) {
        const angle = (i * 45) * (Math.PI / 180);
        const velocity = 8;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        createFireworkParticle(fireworksContainer, vx, vy);
    }
}

function createFireworkParticle(container, vx, vy) {
    const particle = document.createElement('div');
    particle.className = 'firework-particle';
    
    const colors = ['#ff6b6b', '#ffd93d', '#6bcf7f', '#4d96ff', '#d946ef', '#ff8e72'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.backgroundColor = color;
    particle.style.left = '50%';
    particle.style.top = '50%';
    particle.style.transform = 'translate(-50%, -50%)';
    
    container.appendChild(particle);
    
    let x = 0, y = 0;
    const gravity = 0.1;
    let velocityY = vy;
    
    const animate = () => {
        x += vx;
        velocityY += gravity;
        y += velocityY;
        
        particle.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
        particle.style.opacity = 1 - (Math.abs(y) / 200);
        
        if (Math.abs(y) < 200 && Math.abs(x) < 200) {
            requestAnimationFrame(animate);
        } else {
            particle.remove();
        }
    };
    
    animate();
}

// Ajouter des interactions tactiles pour les photos
document.addEventListener('DOMContentLoaded', () => {
    const photos = document.querySelectorAll('.photo');
    
    photos.forEach(photo => {
        photo.addEventListener('click', () => {
            // Animation de clic
            photo.style.animation = 'none';
            setTimeout(() => {
                photo.style.animation = 'photoClick 0.6s ease-out';
            }, 10);
            
            playSound();
        });
        
        // Touch pour mobile
        photo.addEventListener('touchstart', () => {
            photo.style.transform = 'scale(0.95)';
        });
        
        photo.addEventListener('touchend', () => {
            photo.style.transform = 'scale(1.1)';
        });
    });
    
    // Auto-scroll du poème au chargement
    const poemContainer = document.querySelector('.poem-container');
    let scrollDirection = 1;
    let scrollPosition = 0;
    
    // Optionnel: auto-scroll smooth au chargement de la page cadeau
    document.querySelectorAll('.poem p').forEach((p, index) => {
        p.style.animationDelay = (index * 0.1) + 's';
    });
});

// Ajouter une animation de clic aux photos
const style = document.createElement('style');
style.textContent = `
    @keyframes photoClick {
        0% {
            transform: scale(1.1) rotateZ(5deg);
        }
        50% {
            transform: scale(1.15) rotateZ(10deg);
        }
        100% {
            transform: scale(1.1) rotateZ(5deg);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-100%);
        }
    }
`;
document.head.appendChild(style);

// Gestion du clavier
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const giftPage = document.getElementById('giftPage');
        if (!giftPage.classList.contains('hidden')) {
            closeGift();
        }
    }
});
