// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Simple Lightbox Gallery Logic
let currentImages = [];
let currentIndex = 0;
let currentFolder = '';

function openGallery(folder, count) {
    currentFolder = folder;
    currentImages = Array.from({length: count}, (_, i) => `Images/${folder}/${i + 1}.webp`);
    currentIndex = 0;
    updateLightbox();
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scroll
}

function closeGallery() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function changeImage(step) {
    currentIndex += step;
    if (currentIndex >= currentImages.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = currentImages.length - 1;
    updateLightbox();
}

function updateLightbox() {
    const img = document.getElementById('lightbox-img');
    img.src = currentImages[currentIndex];
}

// Close on background click
document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeGallery();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox').classList.contains('active')) return;
    
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowRight') changeImage(-1); // RTL adjustments
    if (e.key === 'ArrowLeft') changeImage(1);
});
