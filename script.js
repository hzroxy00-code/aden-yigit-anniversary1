// Anniversary date: 9 Ocak 2026
const anniversaryDate = new Date('2026-01-09T00:00:00');
const messages = [
    "Her anım seninle daha güzel!",
    "Seni her gün daha çok seviyorum!",
    "Beraber olduğumuz her gün özel!",
    "Aşkımız her gün büyüyor!",
    "Seninle geçen her gün değerli!",
    "Birlikteyiz ve bu çok güzel!",
    "Her gün seninle daha mutluyum!",
    "Aşkımız zamanla daha da güçleniyor!",
    "Seninle her gün bayram!",
    "Birlikteyiz ve bu en büyük hediye!"
];

function updateCounter() {
    const now = new Date();
    const difference = now - anniversaryDate;
    
    // Calculate days, hours, minutes, seconds
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    // Update DOM
    document.getElementById('dayCounter').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
    
    // Update dynamic message based on days
    updateMessage(days);
    
    // Add special animations for milestones
    checkMilestones(days);
}

function updateMessage(days) {
    const messageElement = document.getElementById('dynamicMessage');
    let message = messages[days % messages.length];
    
    // Special messages for specific days
    if (days === 0) {
        message = "Bugün sevgili olduğumuz gün! 🎉";
    } else if (days === 1) {
        message = "İlk günümüz! 💕";
    } else if (days % 100 === 0 && days > 0) {
        message = `🎉 ${days}. günümüz! Özel bir gün! 🎉`;
    } else if (days % 365 === 0 && days > 0) {
        message = `🎊 ${days/365}. yılımız! Mutluluklar! 🎊`;
    }
    
    messageElement.textContent = message;
}

function checkMilestones(days) {
    // Add special effects for milestone days
    if (days % 100 === 0 && days > 0) {
        document.querySelector('.main-card').style.animation = 'pulse 1s ease-in-out 3';
        setTimeout(() => {
            document.querySelector('.main-card').style.animation = '';
        }, 3000);
    }
}

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = ['💕', '💖', '💗', '💝', '💘'][Math.floor(Math.random() * 5)];
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = window.innerHeight + 'px';
    heart.style.fontSize = Math.random() * 15 + 15 + 'px';
    heart.style.color = '#e91e63';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.animation = `floatUp ${Math.random() * 3 + 5}s ease-out forwards`;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 8000);
}

function addInteractiveEffects() {
    // Add click effect to counter
    const counter = document.querySelector('.counter-container');
    counter.addEventListener('click', function() {
        this.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
        
        // Create hearts on click
        for (let i = 0; i < 5; i++) {
            setTimeout(() => createFloatingHeart(), i * 100);
        }
    });
}

function initializePage() {
    updateCounter();
    addInteractiveEffects();
    
    // Update counter every second
    setInterval(updateCounter, 1000);
    
    // Create floating hearts periodically
    setInterval(createFloatingHeart, 5000);
    
    // Add some initial hearts
    for (let i = 0; i < 3; i++) {
        setTimeout(() => createFloatingHeart(), i * 1000);
    }
}

// Add CSS for milestone badge
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(-100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initializePage);

// Add parallax effect on mouse move
document.addEventListener('mousemove', (e) => {
    const hearts = document.querySelectorAll('.heart-bg');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    hearts.forEach((heart, index) => {
        const speed = (index + 1) * 5;
        const xOffset = (x - 0.5) * speed;
        const yOffset = (y - 0.5) * speed;
        
        heart.style.transform = `translate(${xOffset}px, ${yOffset}px) rotate(45deg)`;
    });
});

// Add celebration on special days
function checkSpecialDays() {
    const now = new Date();
    const days = Math.floor((now - anniversaryDate) / (1000 * 60 * 60 * 24));
    
    if (days % 50 === 0 && days > 0) {
        // Create celebration effect
        for (let i = 0; i < 20; i++) {
            setTimeout(() => createFloatingHeart(), i * 200);
        }
    }
}

// Check special days every minute
setInterval(checkSpecialDays, 60000);
