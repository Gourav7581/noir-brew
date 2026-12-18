import { gsap } from 'gsap';

export function createHeroAnimations(root) {
  const media = gsap.matchMedia();
  const context = gsap.context(() => {
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(root);
      const hero = select('.hero')[0];
      gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.2 } })
        .from('.site-header', { opacity: 0, y: -8 })
        .from('.eyebrow', { opacity: 0, y: 16 }, 0.25)
        .from('.heading-line', { yPercent: 110, stagger: 0.15, duration: 1.45 }, 0.4)
        .from('.hero-description', { opacity: 0, y: 18 }, 0.95)
        .from('.cta-reveal', { opacity: 0, y: 16 }, 1.1)
        .from('.video-entrance', { scale: 0.92, opacity: 0, duration: 2 }, 0.55)
        .from('.hero-bottom, .visual-caption', { opacity: 0 }, 1.4);

      // Story owns scroll transforms; Hero owns entrance and pointer motion.

      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const target = select('.video-follow')[0];
      const xTo = gsap.quickTo(target, 'x', { duration: 1.1, ease: 'power3.out' });
      const yTo = gsap.quickTo(target, 'y', { duration: 1.1, ease: 'power3.out' });
      const rotateTo = gsap.quickTo(target, 'rotation', { duration: 1.3, ease: 'power3.out' });
      const move = event => {
        const bounds = hero.getBoundingClientRect();
        const x = gsap.utils.clamp(-1, 1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
        const y = gsap.utils.clamp(-1, 1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
        xTo(x * 9); yTo(y * 7); rotateTo(x * 0.65);
      };
      const reset = () => { xTo(0); yTo(0); rotateTo(0); };
      hero.addEventListener('pointermove', move);
      hero.addEventListener('pointerleave', reset);
      return () => {
        hero.removeEventListener('pointermove', move);
        hero.removeEventListener('pointerleave', reset);
      };
    });
  }, root);
  return () => { media.revert(); context.revert(); };
}
