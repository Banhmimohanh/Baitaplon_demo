const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (Element.prototype.animate && !reducedMotion.matches)
  document.documentElement.classList.add('intro');
