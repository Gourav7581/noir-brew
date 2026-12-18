import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createFooterAnimations(footer) {
  const media = gsap.matchMedia();
  const context = gsap.context(() => {
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { ease: 'power3.out', duration: 1.5 },
        scrollTrigger: { trigger: '.footer-brand', start: 'top 90%', toggleActions: 'play none none none' },
      })
        .from('.footer-glow', { opacity: 0, duration: 2 }, 0)
        .from('.footer-wordmark', { y: 30, opacity: 0 }, .15)
        .from('.footer-tagline', { opacity: 0 }, .5);

      // Each column waits until it is in view on a stacked mobile layout.
      gsap.utils.toArray('.footer-column').forEach((column, index) => {
        const columns = window.innerWidth > 1000 ? 4 : window.innerWidth > 640 ? 2 : 1;
        gsap.from(column, {
          y: 18, opacity: 0, duration: 1.2, delay: (index % columns) * .12, ease: 'power3.out',
          scrollTrigger: { trigger: column, start: 'top 92%', toggleActions: 'play none none none' },
        });
      });
      gsap.from('.footer-bottom', {
        opacity: 0, duration: 1.4, delay: .25, ease: 'power2.out',
        scrollTrigger: { trigger: '.footer-bottom', start: 'top 98%', toggleActions: 'play none none none' },
      });
    });
    media.add('(min-width: 641px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.footer-ring-drift', { y: 10, rotationY: -1 }, {
        y: -12, rotationY: 1, ease: 'none',
        scrollTrigger: { trigger: footer, start: 'top bottom', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true },
      });
    });
  }, footer);
  return () => { media.revert(); context.revert(); };
}
