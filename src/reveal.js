import { useEffect, useRef } from 'react';
import { animate } from 'motion/react';

export const REVEAL_EASE = [0.22, 1, 0.36, 1];
export const REVEAL_FROM = {
  opacity: 0,
  transform: `translateY(24px)`,
  filter: `blur(4px)`
};
export const REVEAL_TO = {
  opacity: 1,
  transform: `translateY(0px)`,
  filter: `blur(0px)`
};
export const revealCallbacks = new WeakMap();
export let revealObserver = null;
export const prefersReducedMotion = () => matchMedia(`(prefers-reduced-motion: reduce)`).matches;
export function getRevealObserver() {
  if (revealObserver) return revealObserver;
  let e = () => new IntersectionObserver(e => {
    for (let t of e) t.isIntersecting && (revealObserver.unobserve(t.target), revealCallbacks.get(t.target)?.(t.target), revealCallbacks.delete(t.target));
  }, {
    threshold: 0,
    rootMargin: `0px 0px -${Math.round(innerHeight * 0.14)}px 0px`
  });
  return revealObserver = e(), addEventListener(`resize`, () => {
    let t = [...document.querySelectorAll(`[data-rv="wait"]`)];
    revealObserver?.disconnect(), revealObserver = e(), t.forEach(e => revealObserver.observe(e));
  }), revealObserver;
}
export function playReveal(e, t) {
  e.forEach((e, n) => {
    Object.assign(e.style, {
      opacity: `0`,
      transform: REVEAL_FROM.transform,
      filter: REVEAL_FROM.filter,
      willChange: `opacity, transform, filter`
    }), animate(e, REVEAL_TO, {
      duration: 0.8,
      delay: t(n),
      ease: REVEAL_EASE
    }).then(() => {
      e.style.removeProperty(`opacity`), e.style.removeProperty(`transform`), e.style.removeProperty(`filter`), e.style.removeProperty(`will-change`);
    });
  });
}
export function useReveal(e, t = !0) {
  let n = useRef(null);
  return useEffect(() => {
    let r = n.current;
    if (r && t && !prefersReducedMotion() && !(r.getBoundingClientRect().bottom < 0)) return r.dataset.rv = `wait`, revealCallbacks.set(r, t => {
      t.dataset.rv = `done`, e(t);
    }), getRevealObserver().observe(r), () => {
      revealObserver?.unobserve(r), revealCallbacks.delete(r), r.dataset.rv === `wait` && (r.dataset.rv = `done`);
    };
  }, [t]), n;
}
