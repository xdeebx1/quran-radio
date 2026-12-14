import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Logo } from './Logo';
import { num } from '../format';

export const MENU_EASE = [0.22, 1, 0.36, 1];
export const NAV_LINKS = [{
  href: `#about`,
  label: `عن الإذاعة`
}, {
  href: `#reciters`,
  label: `القرّاء`
}, {
  href: `#top`,
  label: `الرفّ`
}, {
  href: `#quiz`,
  label: `الاختبار`
}];
export function Nav({
  live,
  onListen
}) {
  let [n, r] = useState(!1),
    i = useRef(null),
    a = useRef(null);
  return useEffect(() => {
    if (!n) return;
    document.documentElement.style.overflow = `hidden`, i.current?.querySelector(`a`)?.focus();
    let e = e => {
      e.key === `Escape` && (r(!1), a.current?.focus());
    };
    return addEventListener(`keydown`, e), () => {
      document.documentElement.style.overflow = ``, removeEventListener(`keydown`, e);
    };
  }, [n]), <header className="nav" data-open={n}>
        <div className="wrap nav__in">
          <a href="#top" className="brand" aria-label="إذاعة القرآن الكريم">
            <Logo live={live} />
            <span className="brand__text">
              <strong>إذاعة القرآن الكريم</strong>
              <small>
                {"القاهرة · "}
                {num(1964)}
              </small>
            </span>
          </a>
          <nav className="nav__links" aria-label="الأقسام">
            {NAV_LINKS.map(e => <a key={e.href} href={e.href}>
                {e.label}
              </a>)}
          </nav>
          <div className="nav__end">
            <button className="nav__cta" onClick={onListen}>
              <span className="live-dot" data-on={live} aria-hidden={!0} />
              {live ? `على الهواء` : `استمع`}
            </button>
            <button ref={a} className="nav__menu" aria-expanded={n} aria-controls="menu" aria-label={n ? `أغلق القائمة` : `افتح القائمة`} onClick={() => r(e => !e)}>
              <span />
              <span />
            </button>
          </div>
        </div>
        {createPortal(<AnimatePresence>
            {n && <motion.div ref={i} id="menu" className="menu" initial={{
        clipPath: `inset(0 0 100% 0)`
      }} animate={{
        clipPath: `inset(0 0 0% 0)`
      }} exit={{
        clipPath: `inset(0 0 100% 0)`
      }} transition={{
        duration: 0.55,
        ease: MENU_EASE
      }}>
                <nav className="wrap menu__links" aria-label="القائمة">
                  {NAV_LINKS.map((e, t) => <motion.a key={e.href} href={e.href} onClick={() => r(!1)} initial={{
            opacity: 0,
            y: 24,
            filter: `blur(4px)`
          }} animate={{
            opacity: 1,
            y: 0,
            filter: `blur(0px)`
          }} transition={{
            duration: 0.8,
            delay: 0.15 + t * 0.055,
            ease: MENU_EASE
          }}>
                      {e.label}
                    </motion.a>)}
                </nav>
              </motion.div>}
          </AnimatePresence>, document.body)}
      </header>;
}
