import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { READERS } from '../data/readers';
import { num, pad2 } from '../format';

export const rectStyle = e => ({
  left: `${e.x * 100}%`,
  top: `${e.y * 100}%`,
  width: `${e.w * 100}%`,
  height: `${e.h * 100}%`
});
export function Shelf({
  current,
  onOpen
}) {
  let [n, r] = useState(() => matchMedia(`(max-width: 760px)`).matches),
    [i, a] = useState(null),
    [o, s] = useState(null);
  useEffect(() => {
    let e = matchMedia(`(max-width: 760px)`),
      t = () => r(e.matches);
    return e.addEventListener(`change`, t), () => e.removeEventListener(`change`, t);
  }, []), useEffect(() => {
    fetch(`/shelf3/rects${n ? `-tall` : ``}.json`).then(e => e.json()).then(a).catch(() => a(null));
  }, [n]);
  let c = n ? `-tall` : ``,
    l = o ?? current;
  return <div className="shelf">
      <div className="shelf__frame">
        <div className="shelf__wall" style={i ? {
        aspectRatio: `${i.width} / ${i.height}`
      } : void 0}>
          <img className="shelf__base shelf__shadow" src={`/shelf3/shadow${c}.webp`} alt="" />
          <img className="shelf__base" src={`/shelf3/shelf${c}.webp`} alt="رفوف خشبية فاتحة معلّقة على الجدار، وعليها علب شرائط القرّاء، أغلفتها إلى الأمام." />
          {i?.cases.map((n, r) => {
          let i = READERS[r];
          return <button key={n.id} className="shelf__box" style={rectStyle(n.layer)} data-on={current === r} data-hover={o === r} aria-label={`الشريط ${pad2(r + 1)}: القارئ ${i.first} ${i.last.replace(`ـ`, ``)}، ${i.epithet}`} onPointerEnter={() => s(r)} onPointerLeave={() => s(null)} onFocus={() => s(r)} onBlur={() => s(null)} onClick={e => onOpen(r, e.currentTarget)}>
                <img src={`/shelf3/case${c}-${r}.webp`} alt="" draggable={!1} />
              </button>;
        })}
        </div>
      </div>
      <div className="shelf__caption" aria-live="polite">
        <AnimatePresence mode="wait">
          {l === null ? <motion.p key={`hint`} className="dim" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }}>
              {n ? `اضغط أي شريط لتسمعه.` : `مرّر فوق شريط لتقرأ غلافه، واضغطه لتسمعه.`}
            </motion.p> : <motion.p key={l} initial={{
          opacity: 0,
          y: 8,
          filter: `blur(4px)`
        }} animate={{
          opacity: 1,
          y: 0,
          filter: `blur(0px)`
        }} exit={{
          opacity: 0,
          filter: `blur(4px)`
        }} transition={{
          duration: 0.3
        }}>
              <span className="mono shelf__n">{pad2(l + 1)}</span>
              <strong>
                {"القارئ "}
                {READERS[l].first} {READERS[l].last.replace(`ـ`, ``)}
              </strong>
              <span className="dim">
                {READERS[l].epithet}
                {" · "}
                <span className="mono">
                  {num(READERS[l].born)}–{num(READERS[l].died)}
                </span>
              </span>
            </motion.p>}
        </AnimatePresence>
      </div>
    </div>;
}
