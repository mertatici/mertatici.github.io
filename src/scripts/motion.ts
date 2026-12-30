import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      const target = id === '#main' ? 0 : document.querySelector<HTMLElement>(id);
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -60 });
    });
  });

  // Hero entrance
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('[data-hero-title] span', { yPercent: 60, opacity: 0, duration: 1, stagger: 0.1 })
    .from('[data-hero-in]', { y: 20, opacity: 0, duration: 0.8, stagger: 0.08 }, '-=0.6');

  // Generic reveal
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Parallax images
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const amount = Number(el.dataset.parallax) || 8;
    gsap.fromTo(el, { yPercent: -amount }, {
      yPercent: amount, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // Stickers drop in
  gsap.utils.toArray<HTMLElement>('[data-sticker]').forEach((el, i) => {
    gsap.from(el, {
      scale: 0.4, opacity: 0, rotate: i % 2 ? 40 : -40, duration: 0.9, ease: 'back.out(1.8)',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  // Count up the big number
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end, duration: 1.6, ease: 'power2.out',
      onUpdate: () => { el.textContent = String(Math.round(obj.v)); },
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });

  // Orbs: core scales in
  gsap.utils.toArray<HTMLElement>('[data-orb]').forEach((el, i) => {
    gsap.from(el.querySelector('[data-orb-core]'), {
      scale: 0.5, opacity: 0, duration: 1.2, delay: i * 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });

  // Tags pop
  ScrollTrigger.batch('[data-tag]', {
    start: 'top 92%', once: true,
    onEnter: (els) => gsap.from(els, { y: 24, opacity: 0, duration: 0.6, stagger: 0.04, ease: 'power2.out' }),
  });

  // Route line draws as you scroll
  const line = document.querySelector<HTMLElement>('[data-route-line]');
  if (line) {
    gsap.to(line, {
      height: '100%', ease: 'none',
      scrollTrigger: { trigger: line.parentElement!, start: 'top 70%', end: 'bottom 60%', scrub: true },
    });
  }
}
