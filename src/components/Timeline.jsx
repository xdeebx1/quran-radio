import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { num } from '../format';
import { RevealText } from './RevealText';
import { READERS } from '../data/readers';
import { LoopFigure } from './LoopFigure';

export function yearGapLabel(e) {
  return e === 0 ? `في العام نفسه` : e === 1 ? `بعد عام` : e === 2 ? `بعد عامين` : e <= 10 ? `بعد ${num(e)} أعوام` : `بعد ${num(e)} عامًا`;
}
export function Timeline({
  current,
  onOpen
}) {
  let n = useRef(null),
    r = useRef(null),
    [i, a] = useState(0),
    [o, s] = useState(null),
    c = useReducedMotion();
  useEffect(() => {
    let e = new ResizeObserver(() => {
      let e = r.current;
      e && a(Math.max(0, e.scrollWidth - e.parentElement.clientWidth));
    });
    return r.current && e.observe(r.current), e.observe(document.documentElement), () => e.disconnect();
  }, []);
  let {
      scrollYProgress
    } = useScroll({
      target: n,
      offset: [`start start`, `end end`]
    }),
    u = useTransform(scrollYProgress, [0, 1], [0, i]),
    d = useTransform(scrollYProgress, [0, 1], [0.04, 1]);
  return <section ref={n} id="reciters" className="tl" aria-labelledby="tl-title" style={{
    height: `calc(100dvh + ${i}px)`
  }}>
      <div className="tl__pin">
        <div className="wrap">
          <header className="head">
            <RevealText as="p" className="eyebrow" text="القرّاء" />
            <RevealText as="h2" id="tl-title" className="h2" text="عشرة أصوات على خط واحد" />
            <RevealText as="p" className="lede" text={`بترتيب الميلاد، من ${num(1882)} إلى ${num(1934)}.`} />
          </header>
        </div>
        <div className="tl__view">
          <motion.div ref={r} className="tl__track" style={{
          x: c ? 0 : u
        }}>
            <span className="tl__line" aria-hidden={!0} />
            <motion.span className="tl__line tl__line--ink" aria-hidden={!0} style={{
            scaleX: d
          }} />
            {READERS.map((n, r) => {
            let i = `القارئ ${n.first} ${n.last.replace(`ـ`, ``)}`;
            return <div key={n.id} className="tl__cell">
                  {r > 0 && <span className="tl__gap" aria-hidden={!0}>
                      <span>{yearGapLabel(n.born - READERS[r - 1].born)}</span>
                    </span>}
                  <button className="tl__item" data-on={current === r} aria-label={`${i}، ${n.epithet}، ولد ${num(n.born)}. افتح صفحته`} onPointerEnter={() => s(r)} onPointerLeave={() => s(null)} onFocus={() => s(r)} onBlur={() => s(null)} onClick={e => onOpen(r, e.currentTarget)}>
                    <span className="tl__fig">
                      {o === r ? <LoopFigure id={n.id} /> : <img src={`/cast/full/${n.id}.webp`} alt="" decoding="async" draggable={!1} />}
                    </span>
                    <span className="tl__dot" aria-hidden={!0} />
                    <span className="tl__year mono">{num(n.born)}</span>
                    <span className="tl__name">{i}</span>
                    <span className="tl__sub">{n.epithet}</span>
                    <span className="tl__go">استمع إليه</span>
                  </button>
                </div>;
          })}
          </motion.div>
        </div>
      </div>
    </section>;
}
