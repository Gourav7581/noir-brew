import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createBeanToCupAnimations(section) {
  const media = gsap.matchMedia();
  const context = gsap.context(() => {
    media.add({
      wide: '(min-width: 901px) and (min-height: 741px)',
      compact: '(max-width: 900px), (max-height: 740px)',
      reduce: '(prefers-reduced-motion: reduce)',
    }, ({ conditions }) => {
      if (conditions.reduce) return;
      const select = gsap.utils.selector(section);
      gsap.from('.process-header', {
        y: 25, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 20%', scrub: .6 },
      });
      const steps = select('.process-step');
      if (!conditions.wide) {
        steps.forEach(step => {
          const visual = step.querySelector('.process-visual');
          gsap.timeline({ scrollTrigger: { trigger: step, start: 'top 90%', end: 'bottom 70%', scrub: .6 } })
            .from(step.querySelector('.process-step-text'), { y: 15, opacity: .35, ease: 'none' }, 0)
            .from(visual, { y: 18, opacity: .2, ease: 'none' }, 0)
            .to(visual.querySelectorAll('.process-bean'), { y: -12, rotation: '+=8', ease: 'none' }, 0)
            .from(visual.querySelector('.journey-steam'), { y: 15, opacity: 0, ease: 'none' }, 0);
        });
        return;
      }

      const visual = select('.process-main-visual')[0];
      const beans = visual.querySelectorAll('.process-bean');
      const cup = visual.querySelector('.journey-cup');
      const heat = visual.querySelector('.process-heat');
      const steam = visual.querySelector('.journey-steam');
      const numbers = select('.process-number');
      const lines = select('.process-indicator-line');
      const titles = select('.process-step h3');
      let active = -1;
      const updateStage = progress => {
        const index = Math.min(3, Math.floor(progress * 4));
        if (index === active) return;
        active = index;
        steps.forEach((step, i) => {
          step.classList.toggle('is-active', i === index);
          if (i === index) step.setAttribute('aria-current', 'step');
          else step.removeAttribute('aria-current');
        });
      };
      const gatherX = factor => (i, bean) => (.5 - Number(bean.dataset.x)) * visual.clientWidth * factor;
      const gatherY = factor => (i, bean) => (.48 - Number(bean.dataset.y)) * visual.clientHeight * factor;
      gsap.set(cup, { opacity: 0, scale: .75, y: 35 });
      gsap.set(steam, { opacity: 0, y: 20 });
      gsap.set(numbers, { color: '#93877c' });
      gsap.set(lines, { scaleX: .2, opacity: .35 });
      gsap.set(titles, { color: '#a3978b' });
      const journey = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'bean-to-cup-journey', trigger: section, start: 'top top', end: 'bottom bottom',
          scrub: .7, invalidateOnRefresh: true,
        },
        onUpdate() { updateStage(this.progress()); },
      });
      journey
        .from(beans, { opacity: 0, duration: .16, stagger: .012 }, 0)
        .to(beans, { x: gatherX(.23), y: gatherY(.23), rotation: '+=12', duration: 1 }, 0)
        .to(beans, { x: gatherX(.65), y: gatherY(.65), rotation: '+=18', duration: 1 }, 1)
        .to(heat, { opacity: 1, duration: 1 }, .8)
        .to(beans, { x: gatherX(.94), y: gatherY(.94), opacity: 0, scale: .4, duration: 1 }, 2)
        .to(visual.querySelector('.process-brew-ring'), { opacity: .7, duration: .35 }, 2)
        .to(visual.querySelector('.process-brew-ring'), { opacity: 0, scale: .8, duration: .55 }, 2.4)
        .to(cup, { opacity: 1, scale: 1, y: 0, duration: 1 }, 2.2)
        .to(steam, { opacity: .8, y: -12, duration: .8 }, 2.6)
        .to(heat, { opacity: .5, duration: .8 }, 3.2)
        .to(steam, { y: -25, duration: .6 }, 3.4);
      steps.forEach((step, index) => {
        journey.to(numbers[index], { color: '#d0a37d', duration: .18 }, index)
          .to(lines[index], { scaleX: 1, opacity: 1, duration: .2 }, index)
          .to(titles[index], { color: '#eee9e0', duration: .2 }, index)
          .from(step.querySelector('p'), { y: 5, opacity: .65, duration: .25 }, index);
        if (index < 3) journey.to(numbers[index], { color: '#93877c', duration: .18 }, index + 1)
          .to(lines[index], { scaleX: .2, opacity: .35, duration: .2 }, index + 1)
          .to(titles[index], { color: '#a3978b', duration: .2 }, index + 1);
      });
      updateStage(0);
      // After the sticky scene releases, it exits naturally. This also works when
      // a future section follows; no extra section or artificial exit spacer.
      gsap.to(visual, {
        scale: .94, opacity: .35, ease: 'none',
        scrollTrigger: { trigger: section, start: 'bottom bottom', end: 'bottom top', scrub: .7 },
      });
      return () => steps.forEach(step => { step.classList.remove('is-active'); step.removeAttribute('aria-current'); });
    });
  }, section);
  return () => { media.revert(); context.revert(); };
}
