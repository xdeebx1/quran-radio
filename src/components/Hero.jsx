import { motion } from 'motion/react';
import { num } from '../format';
import { Shelf } from './Shelf';

export const HERO_EASE = [0.22, 1, 0.36, 1];
export const fadeUp = (e = 0) => ({
  initial: {
    opacity: 0,
    y: 24,
    filter: `blur(4px)`
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: `blur(0px)`
  },
  transition: {
    duration: 0.8,
    delay: e,
    ease: HERO_EASE
  }
});
export function HeroTitle({
  className,
  d = 0
}) {
  return <>
      <motion.p className="eyebrow" {...fadeUp(d)}>
        <span className="eyebrow__dot" aria-hidden={!0} />
        {"من القاهرة، منذ ٢٥ مارس "}
        {num(1964)}
      </motion.p>
      <motion.h1 id="hero-title" className={className} {...fadeUp(d + 0.1)}>
        إذاعة القرآن الكريم
      </motion.h1>
    </>;
}
export function Hero({
  onOpen
}) {
  return <section id="top" className="hero hero--shelf" aria-labelledby="hero-title">
      <div className="sh__text">
        <HeroTitle className="sh__title" />
      </div>
      <motion.div className="sh__shelf" {...fadeUp(0.25)}>
        <Shelf current={null} onOpen={onOpen} />
      </motion.div>
    </section>;
}
export function HeroSection(e) {
  return <Hero {...e} />;
}
