document.addEventListener('DOMContentLoaded', () => {
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightbox = document.getElementById('closeLightbox');

// Kategorie-Filter
filterButtons.forEach(button => {
button.addEventListener('click', () => {
filterButtons.forEach(btn => btn.classList.remove('active'));
button.classList.add('active');

const category = button.getAttribute('data-filter');

galleryItems.forEach(item => {
if (category === 'all' || item.getAttribute('data-category') === category) {
item.classList.remove('hidden');
} else {
item.classList.add('hidden');
}
});
});
});

// Bild-Vergrößerung (Lightbox)
galleryItems.forEach(item => {
item.addEventListener('click', () => {
const img = item.querySelector('img');
lightboxImg.src = img.src;
lightboxImg.alt = img.alt;
lightbox.classList.add('open');
});
});

closeLightbox.addEventListener('click', () => {
lightbox.classList.remove('open');
});

lightbox.addEventListener('click', (e) => {
if (e.target === lightbox) {
lightbox.classList.remove('open');
}
});
});