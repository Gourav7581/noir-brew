import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createSignatureAnimations(section) {
  const media = gsap.matchMedia();
  const context = gsap.context(() => {
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { duration: 1, ease: 'power3.out' },
        scrollTrigger: { trigger: '.signature-header', start: 'top 88%', once: true },
      })
        .from('.signature-eyebrow', { opacity: 0, y: 20 })
        .from('.signature-heading-line', { opacity: 0, yPercent: 105, stagger: 0.13 }, 0.15)
        .from('.signature-description', { opacity: 0, y: 20 }, 0.45);

      // A trigger per card keeps lower rows hidden until they enter on mobile.
      gsap.utils.toArray('.coffee-card-reveal').forEach((card, index) => {
        gsap.from(card, {
          opacity: 0, y: 35, duration: 1.1, ease: 'power3.out',
          delay: (index % (window.innerWidth > 1100 ? 3 : window.innerWidth > 640 ? 2 : 1)) * 0.13,
          scrollTrigger: { trigger: card, start: 'top 92%', once: true },
        });
      });
    });

    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const cleanups = gsap.utils.toArray('.coffee-card-reveal').map(wrapper => {
        const card = wrapper.querySelector('.signature-card');
        const visual = card.querySelector('.card-visual');
        const glow = card.querySelector('.card-glow');
        const smooth = { duration: 0.65, ease: 'power3.out' };
        const rotateX = gsap.quickTo(card, 'rotationX', smooth);
        const rotateY = gsap.quickTo(card, 'rotationY', smooth);
        const lift = gsap.quickTo(card, 'y', smooth);
        const visualX = gsap.quickTo(visual, 'x', smooth);
        const visualY = gsap.quickTo(visual, 'y', smooth);
        const glowTo = gsap.quickTo(glow, 'opacity', smooth);
        const move = event => {
          if (event.pointerType === 'touch') return;
          // Measure the stationary wrapper, not the tilted card, to avoid jitter.
          const bounds = wrapper.getBoundingClientRect();
          const x = gsap.utils.clamp(-1, 1, (event.clientX - bounds.left) / bounds.width * 2 - 1);
          const y = gsap.utils.clamp(-1, 1, (event.clientY - bounds.top) / bounds.height * 2 - 1);
          rotateX(-y * 4); rotateY(x * 5); lift(-5);
          visualX(-x * 6); visualY(-y * 5); glowTo(0.26);
        };
        const reset = () => {
          rotateX(0); rotateY(0); lift(0); visualX(0); visualY(0); glowTo(0.16);
        };
        wrapper.addEventListener('pointermove', move);
        wrapper.addEventListener('pointerleave', reset);
        wrapper.addEventListener('pointercancel', reset);
        return () => {
          wrapper.removeEventListener('pointermove', move);
          wrapper.removeEventListener('pointerleave', reset);
          wrapper.removeEventListener('pointercancel', reset);
        };
      });
      return () => cleanups.forEach(cleanup => cleanup());
    });
  }, section);
  // Opening a tasting note changes the positions of cards in later rows.
  let refreshFrame;
  const observer = new ResizeObserver(() => {
    cancelAnimationFrame(refreshFrame);
    refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
  });
  observer.observe(section);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(refreshFrame);
    media.revert();
    context.revert();
  };
}
