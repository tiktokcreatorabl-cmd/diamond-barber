'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export function registerGSAP() {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export function revealSection(container: HTMLElement): () => void {
  registerGSAP();
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-reveal]', container).forEach((el) => {
      const dir = el.dataset.reveal ?? '';
      const from: gsap.TweenVars = { opacity: 0 };
      if (dir === 'left')       from.x = -50;
      else if (dir === 'right') from.x = 50;
      else if (dir !== 'fade')  from.y = 35;
      gsap.from(el, {
        ...from, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
    gsap.utils.toArray<HTMLElement>('[data-reveal-group]', container).forEach((group) => {
      gsap.from(Array.from(group.children) as HTMLElement[], {
        opacity: 0, y: 28, duration: 0.65, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 88%', once: true },
      });
    });
  }, container);
  return () => ctx.revert();
}
