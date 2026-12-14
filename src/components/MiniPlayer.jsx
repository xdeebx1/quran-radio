import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { READERS, READER_COLORS } from '../data/readers';
import { audio, useAudioState } from '../audio';
import { describeTitle, formatTime } from '../format';
import { Bars } from './Bars';
import { Icon } from './Icon';

export const SPRING = {
  type: `spring`,
  stiffness: 420,
  damping: 36,
  mass: 0.9
};
export function MiniPlayer({
  P,
  i: t,
  onOpenPage
}) {
  let r = READERS[t],
    {
      src,
      playing,
      time,
      duration
    } = useAudioState(),
    [c, l] = useState(!1),
    u = useRef(null),
    d = playing && !!P.current && src === P.current.src,
    f = src === P.current?.src ? time : 0,
    p = src === P.current?.src && duration ? duration : P.current?.duration ?? 0,
    m = `القارئ ${r.first} ${r.last.replace(`ـ`, ``)}`,
    h = P.current ? describeTitle(P.current.title) : null,
    g = useCallback(() => l(!1), []);
  return useEffect(() => {
    if (!c) return;
    let e = e => e.key === `Escape` && g(),
      t = e => !u.current?.contains(e.target) && g();
    return addEventListener(`keydown`, e), addEventListener(`pointerdown`, t), u.current?.querySelector(`button`)?.focus(), () => {
      removeEventListener(`keydown`, e), removeEventListener(`pointerdown`, t);
    };
  }, [c, g]), <motion.div className="island-wrap" initial={{
    y: 120,
    opacity: 0
  }} animate={{
    y: 0,
    opacity: 1
  }} exit={{
    y: 120,
    opacity: 0
  }} transition={{
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1]
  }}>
        <motion.div ref={u} layout={!0} transition={SPRING} className="island" data-open={c} role="region" aria-label="المشغّل" style={{
      borderRadius: c ? 36 : 32
    }}>
          <AnimatePresence mode="popLayout" initial={!1}>
            {c ? <motion.div key={`card`} className="island__card" initial={{
          opacity: 0,
          filter: `blur(8px)`
        }} animate={{
          opacity: 1,
          filter: `blur(0px)`
        }} exit={{
          opacity: 0,
          filter: `blur(8px)`
        }} transition={{
          duration: 0.25,
          delay: 0.05
        }}>
                <div className="island__head">
                  <motion.img layoutId="island-cover" className="island__cover island__cover--l" src={`/cast/${r.id}.webp`} style={{
              background: READER_COLORS[t]
            }} alt="" transition={SPRING} />
                  <div className="island__meta">
                    <strong>{m}</strong>
                    <span>{h ? `سورة ${h.surah} · ${h.kind}` : ``}</span>
                  </div>
                  <Bars live={d} />
                </div>
                <div className="island__scrub">
                  <input type="range" min={0} max={Math.max(1, Math.floor(p))} value={Math.floor(f)} aria-label="موضع التلاوة" aria-valuetext={`${formatTime(f)} من ${formatTime(p)}`} disabled={src !== P.current?.src} onChange={e => audio.voice.currentTime = +e.target.value} style={{
              "--p": `${p ? f / p * 100 : 0}%`
            }} />
                  <div className="island__times mono">
                    <span>{formatTime(f)}</span>
                    <span>-{formatTime(Math.max(0, p - f))}</span>
                  </div>
                </div>
                <div className="island__transport">
                  <button onClick={P.prev} aria-label="من البداية">
                    <Icon name="prev" />
                  </button>
                  <button className="island__big" onClick={P.toggle} aria-label={d ? `إيقاف مؤقت` : `تشغيل`}>
                    <Icon name={d ? `pause` : `play`} />
                  </button>
                  <button onClick={P.next} disabled={P.atEnd} aria-label="التلاوة التالية">
                    <Icon name="next" />
                  </button>
                </div>
                <div className="island__foot">
                  <button className="island__link" onClick={e => {
              l(!1), onOpenPage(e.currentTarget);
            }}>
                    صفحة القارئ
                  </button>
                  <button className="island__link" onClick={g} aria-label="تصغير المشغّل">
                    تصغير
                  </button>
                </div>
              </motion.div> : <motion.div key={`pill`} className="island__pill" initial={{
          opacity: 0,
          filter: `blur(6px)`
        }} animate={{
          opacity: 1,
          filter: `blur(0px)`
        }} exit={{
          opacity: 0,
          filter: `blur(6px)`
        }} transition={{
          duration: 0.2
        }}>
                <button className="island__expand" onClick={() => l(!0)} aria-expanded={!1} aria-label={`افتح المشغّل: ${m}`}>
                  <motion.img layoutId="island-cover" className="island__cover" src={`/cast/${r.id}.webp`} style={{
              background: READER_COLORS[t]
            }} alt="" transition={SPRING} />
                  <span className="island__text">
                    <strong>{m}</strong>
                    <span>{h ? `سورة ${h.surah}` : ``}</span>
                  </span>
                </button>
                <Bars live={d} />
                <button className="island__play" onClick={P.toggle} aria-label={d ? `إيقاف مؤقت` : `تشغيل`}>
                  <Icon name={d ? `pause` : `play`} />
                </button>
              </motion.div>}
          </AnimatePresence>
        </motion.div>
      </motion.div>;
}
