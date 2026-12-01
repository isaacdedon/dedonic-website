// =============================================
// DEDONIC GADGETS — ABOUT PAGE JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  initStoryAnimation();
});

function initStoryAnimation() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.story-visual, .story-content, .team-card, .mv-card').forEach(el => {
    el.classList.add('fade-in-on-scroll');
    observer.observe(el);
  });
}
