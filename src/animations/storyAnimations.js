import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createStoryAnimations(root) {
  const media = gsap.matchMedia();
  const context = gsap.context(() => {
    media.add({
      desktop: '(min-width: 641px)',
      mobile: '(max-width: 640px)',
      compact: '(max-width: 1024px)',
      reduce: '(prefers-reduced-motion: reduce)',
    }, ({ conditions }) => {
      if (conditions.reduce) return;
      const select = gsap.utils.selector(root);
      const hero = select('.hero')[0];
      const story = select('.our-story')[0];
      const visual = select('.coffee-visual')[0];
      const mobile = conditions.mobile;
      const travelX = () => mobile ? 0 : -Math.min(window.innerWidth * 0.075, 110);
      const travelY = () => mobile
        ? -window.innerHeight * 0.6
        : conditions.compact ? -Math.min(window.innerHeight * 0.18, 185) : -65;

      // Pin the original container only: one video, no duplicate or reparenting.
      // No pin spacing: the Story keeps its natural position directly after Hero.
      const transition = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'hero-story-transition',
          trigger: hero,
          start: mobile ? 'bottom bottom' : 'top top',
          endTrigger: story,
          end: 'top top',
          pin: visual,
          pinSpacing: false,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      transition
        .to('.hero-content', { y: -65, opacity: 0, duration: 0.55 }, 0)
        .to('.hero-bottom', { opacity: 0, duration: 0.3 }, 0)
        .to('.video-scroll', {
          x: travelX,
          y: travelY,
          scale: mobile ? 0.8 : 0.76,
          duration: 1,
        }, 0)
        .to('.coffee-glow', {
          x: travelX,
          y: travelY,
          duration: 1,
        }, 0)
        .to('.coffee-glow', { scale: 1.15, duration: 0.5 }, 0)
        .to('.coffee-glow', { opacity: 0.3, duration: 0.5 }, 0.5)
        .to('.video-scroll', { opacity: mobile ? 0.12 : 0.22, duration: 0.55 }, 0.45);

      // The caption includes the accessible pause control; move it with the video.
      transition.to('.visual-caption', {
        x: travelX,
        y: travelY,
        duration: 1,
      }, 0);
      if (conditions.compact) transition.to('.visual-caption > span', { opacity: 0, duration: 0.3 }, 0.15);

      gsap.timeline({
        defaults: { ease: 'power1.out' },
        scrollTrigger: {
          id: 'story-reveal', trigger: story, start: 'top 80%', end: 'top 5%',
          scrub: 0.8, invalidateOnRefresh: true,
        },
      })
        .from('.story-eyebrow', { y: 30, opacity: 0, duration: 0.3 }, 0)
        .from('.story-rule, .story-glow', { opacity: 0, duration: 0.5 }, 0.1)
        .from('.story-heading-line', { y: 60, opacity: 0, stagger: 0.16, duration: 0.5 }, 0.15)
        .from('.story-copy', { y: 30, opacity: 0, duration: 0.4 }, 0.85)
        .from('.story-statement', { y: 20, opacity: 0, duration: 0.4 }, 1);
    });
  }, root);

  // Metadata can arrive after the pin was measured. Refresh once, never per frame.
  const video = root.querySelector('video');
  const refresh = () => ScrollTrigger.refresh();
  video?.addEventListener('loadedmetadata', refresh);
  return () => {
    video?.removeEventListener('loadedmetadata', refresh);
    media.revert();
    context.revert();
  };
}
