import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createVisitUsAnimations(section) {
  const media = gsap.matchMedia();
  const context = gsap.context(() => {
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { duration: 1.3, ease: 'power3.out' },
        scrollTrigger: { trigger: '.visit-content', start: 'top 85%', once: true },
      })
        .from('.visit-glow', { opacity: 0, duration: 2 }, 0)
        .from('.visit-eyebrow', { opacity: 0, y: 20 }, .1)
        .from('.visit-heading-line', { opacity: 0, yPercent: 105, stagger: .18, duration: 1.5 }, .25)
        .from('.visit-description', { opacity: 0, y: 20 }, .65)
        .from('.visit-detail', { opacity: 0, y: 15, stagger: .12 }, .85)
        .from('.visit-cta-reveal', { opacity: 0, y: 14 }, 1.1)
        .from('.visit-signoff', { opacity: 0 }, 1.25)
        .from('.visit-bean-position', { opacity: 0, duration: 2 }, .3);
    });

    media.add('(min-width: 641px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1, invalidateOnRefresh: true },
      })
        .fromTo('.visit-heading-drift', { y: 8 }, { y: -10 }, 0)
        .fromTo('.visit-glow-drift', { y: 12 }, { y: -12 }, 0)
        .fromTo('.visit-bean-drift', {
          y: index => index % 2 ? 12 : 20, rotation: -2,
        }, { y: index => index % 2 ? -15 : -23, rotation: 2 }, 0);
    });

    media.add('(min-width: 641px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const layer = section.querySelector('.visit-mouse-layer');
      const options = { duration: 1.2, ease: 'power3.out' };
      const xTo = gsap.quickTo(layer, 'x', options);
      const yTo = gsap.quickTo(layer, 'y', options);
      const rotateX = gsap.quickTo(layer, 'rotationX', options);
      const rotateY = gsap.quickTo(layer, 'rotationY', options);
      const move = event => {
        if (event.pointerType === 'touch') return;
        const bounds = section.getBoundingClientRect();
        const x = gsap.utils.clamp(-1, 1, (event.clientX - bounds.left) / bounds.width * 2 - 1);
        const y = gsap.utils.clamp(-1, 1, (event.clientY - bounds.top) / bounds.height * 2 - 1);
        xTo(x * 5); yTo(y * 4); rotateX(-y * .5); rotateY(x * .6);
      };
      const reset = () => { xTo(0); yTo(0); rotateX(0); rotateY(0); };
      section.addEventListener('pointermove', move);
      section.addEventListener('pointerleave', reset);
      section.addEventListener('pointercancel', reset);
      return () => {
        section.removeEventListener('pointermove', move);
        section.removeEventListener('pointerleave', reset);
        section.removeEventListener('pointercancel', reset);
      };
    });
  }, section);
  return () => { media.revert(); context.revert(); };
}
