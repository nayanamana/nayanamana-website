/**
 * Interactive Lightbox for Ph.D. Convocation photography gallery.
 * Supports click, Escape, ArrowLeft, and ArrowRight keyboard navigation.
 */

document.addEventListener('DOMContentLoaded', () => {
  const items = Array.from(document.querySelectorAll('[data-gallery-item]'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const btnClose = document.getElementById('lightbox-close');
  const btnPrev = document.getElementById('lightbox-prev');
  const btnNext = document.getElementById('lightbox-next');

  if (!items.length || !lightbox || !lightboxImg) return;

  let currentIndex = 0;

  const renderSlide = (index) => {
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    const src = item.getAttribute('data-src') || item.querySelector('img')?.src || '';
    const caption = item.getAttribute('data-caption') || item.querySelector('img')?.alt || '';
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${items.length}`;
  };

  const openLightbox = (index) => {
    renderSlide(index);
    lightbox.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  };

  const closeLightbox = () => {
    lightbox.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  };

  items.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  btnClose?.addEventListener('click', closeLightbox);
  btnPrev?.addEventListener('click', () => renderSlide(currentIndex - 1));
  btnNext?.addEventListener('click', () => renderSlide(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
  });
});