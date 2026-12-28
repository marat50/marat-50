(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const hero = document.querySelector('.hero');
  if (hero) {
    for (let index = 0; index < 36; index += 1) {
      const dust = document.createElement('i');
      dust.className = 'spark';
      dust.setAttribute('aria-hidden', 'true');
      dust.style.left = `${5 + Math.random() * 90}%`;
      dust.style.top = `${6 + Math.random() * 88}%`;
      dust.style.animationDelay = `${-Math.random() * 7}s`;
      dust.style.animationDuration = `${5 + Math.random() * 5}s`;
      hero.appendChild(dust);
    }
  }

  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('motion-in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('main section:not(.hero)').forEach((section) => {
    Array.from(section.children).forEach((child, index) => {
      if (child.tagName === 'IFRAME') return;
      child.classList.add('motion-item');
      child.style.setProperty('--stagger', `${Math.min(index * 120, 480)}ms`);
      observer.observe(child);
    });
  });
  document.documentElement.classList.add('motion-ready');
})();
