const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

export const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior() });
};

export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
};
