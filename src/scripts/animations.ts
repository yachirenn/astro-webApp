import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let ctx: gsap.Context | null = null;

export function cleanupEditorialAnimations(): void {
  if (ctx) {
    ctx.revert();
    ctx = null;
  }
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

export function initEditorialAnimations(): void {
  cleanupEditorialAnimations();

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (prefersReducedMotion) {
    return;
  }

  ctx = gsap.context(() => {
    // 1. Hero staggered text entrance
    const heroLines = gsap.utils.toArray<HTMLElement>('[data-hero-reveal]');
    if (heroLines.length > 0) {
      gsap.from(heroLines, {
        y: 34,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    // 2. Scroll-triggered editorial reveals
    const revealItems = gsap.utils.toArray<HTMLElement>('[data-reveal]');
    revealItems.forEach((el) => {
      const delay = Number(el.dataset.revealDelay ?? 0);
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.9,
        delay,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // 3. Staggered card groups
    const staggerGroups = gsap.utils.toArray<HTMLElement>('[data-stagger-group]');
    staggerGroups.forEach((group) => {
      const children = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
      if (children.length === 0) return;

      gsap.from(children, {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 85%',
          once: true,
        },
      });
    });

    // 4. Image clip-path reveal
    const clipFrames = gsap.utils.toArray<HTMLElement>('[data-clip-reveal]');
    clipFrames.forEach((frame) => {
      gsap.from(frame, {
        clipPath: 'inset(10% 0% 10% 0%)',
        scale: 1.06,
        duration: 1.2,
        ease: 'power3.out',
        clearProps: 'clipPath,transform',
        scrollTrigger: {
          trigger: frame,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // 5. Subtle parallax layers (hero backdrop / floating photos)
    const parallaxEls = gsap.utils.toArray<HTMLElement>('[data-parallax]');
    parallaxEls.forEach((el) => {
      const speed = Number(el.dataset.parallax ?? 40);
      gsap.to(el, {
        y: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    // 6. Gentle floating ephemera / sticky notes
    const floatEls = gsap.utils.toArray<HTMLElement>('[data-float]');
    floatEls.forEach((el, idx) => {
      gsap.to(el, {
        y: idx % 2 === 0 ? -7 : 7,
        rotation: idx % 2 === 0 ? 0.6 : -0.6,
        duration: 3.6 + idx * 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });
  });
}
