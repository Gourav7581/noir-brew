import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createThePerfectPourAnimations(section) {
  const media = gsap.matchMedia();

  const context = gsap.context(() => {
    media.add('(prefers-reduced-motion: no-preference)', () => {
      /*
       * Text entrance
       */
      gsap.timeline({
        defaults: {
          duration: 1.3,
          ease: 'power3.out',
        },
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          once: true,
        },
      })
        .from('.pour-eyebrow', {
          y: 20,
          opacity: 0,
        }, 0)
        .from('.pour-heading-line', {
          yPercent: 105,
          opacity: 0,
          stagger: 0.13,
        }, 0.15)
        .from('.pour-description', {
          y: 20,
          opacity: 0,
        }, 0.6)
        .from('.pour-actions', {
          y: 15,
          opacity: 0,
        }, 0.8)
        .from('.pour-signature', {
          opacity: 0,
        }, 1);

      /*
       * Full-screen film entrance
       */
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 90%',
          once: true,
        },
      })
        .from('.pour-frame', {
          opacity: 0,
          duration: 1.8,
          ease: 'power3.out',
        }, 0)
        .from('.pour-film-scale', {
          scale: 1.08,
          duration: 2,
          ease: 'power3.out',
        }, 0);
    });
  }, section);

  return () => {
    media.revert();
    context.revert();
  };
}