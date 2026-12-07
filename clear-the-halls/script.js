// Fade items in when they scroll into view, and out when they leave
const items = document.querySelectorAll('.intro, .aside, .arch, .tags, main > section, main > h2, .cards article, .photo, .banner');

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watcher = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('show', entry.isIntersecting));
  }, { threshold: 0, rootMargin: '-60px 0px -60px 0px' });

  items.forEach(item => {
    // A wrapper does the fading, so hover transforms still work
    const box = document.createElement('div');
    box.className = 'fade';
    if (item.matches('.cards article')) box.classList.add('card-box');
    if (item.matches('.tags')) box.classList.add('wide');
    item.before(box);
    box.append(item);
    watcher.observe(box);
  });
}
