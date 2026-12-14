import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { READERS } from '../data/readers';
import { audio, useAudioState } from '../audio';
import { describeTitle, formatTime, num, pad2, sideTracks } from '../format';
import { LoopFigure } from './LoopFigure';
import { Icon } from './Icon';

export const PAGE_EASE = [0.22, 1, 0.36, 1];
export const READER_COUNT = READERS.length;
export const blurIn = e => ({
  initial: {
    opacity: 0,
    y: 18,
    filter: `blur(10px)`
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: `blur(0px)`
  },
  transition: {
    duration: 0.9,
    delay: e,
    ease: PAGE_EASE
  }
});
export function ReciterPage({
  P,
  i: t,
  onClose,
  onGo,
  reduce
}) {
  let a = READERS[t],
    {
      src,
      playing,
      time,
      duration
    } = useAudioState(),
    u = useRef(null),
    d = playing && !!P.current && src === P.current.src,
    f = src === P.current?.src ? time : 0,
    p = src === P.current?.src && duration ? duration : P.current?.duration ?? 0,
    m = `${a.first} ${a.last.replace(`ـ`, ``)}`,
    h = READERS[(t + READER_COUNT - 1) % READER_COUNT],
    g = READERS[(t + 1) % READER_COUNT],
    v = [`أ`, `ب`].flatMap(e => sideTracks(t, e).map((t, n) => ({
      rec: t,
      s: e,
      ti: n
    }))),
    y = e => reduce ? {} : blurIn(e);
  return useEffect(() => {
    let e = u.current;
    e.querySelector(`[data-autofocus]`)?.focus();
    let t = t => {
      if (t.key === `Escape`) return onClose();
      if (t.key !== `Tab`) return;
      let r = [...e.querySelectorAll(`button:not(:disabled), input:not(:disabled)`)];
      t.shiftKey && document.activeElement === r[0] ? (r[r.length - 1].focus(), t.preventDefault()) : !t.shiftKey && document.activeElement === r[r.length - 1] && (r[0].focus(), t.preventDefault());
    };
    return addEventListener(`keydown`, t), () => removeEventListener(`keydown`, t);
  }, [onClose]), <motion.div ref={u} className="reciter" role="dialog" aria-modal="true" aria-labelledby="reciter-name" initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0,
    transition: {
      duration: 0.35
    }
  }} transition={{
    duration: 0.4
  }}>
        <header className="reciter__bar wrap">
          <button className="link" onClick={onClose} data-autofocus={!0}>
            <span aria-hidden={!0}>→</span>
            {" العودة"}
          </button>
          <span className="mono dim">
            {pad2(t + 1)}
            {" / "}
            {pad2(READER_COUNT)}
          </span>
        </header>
        <AnimatePresence mode="wait">
          <motion.div key={a.id} className="reciter__grid wrap" exit={{
        opacity: 0,
        filter: `blur(8px)`,
        transition: {
          duration: 0.25
        }
      }}>
            <div className="reciter__who">
              <motion.p className="reciter__n mono" {...y(0.1)}>
                {"القارئ · "}
                {pad2(t + 1)}
              </motion.p>
              <motion.h2 id="reciter-name" className="reciter__name" aria-label={`القارئ ${m}`} {...y(0.18)}>
                <span>{a.first}</span>
                <span className="mursala">{a.last}</span>
              </motion.h2>
              <motion.p className="reciter__epithet" {...y(0.28)}>
                {a.epithet}
              </motion.p>
              <motion.p className="reciter__years mono" {...y(0.34)}>
                {num(a.born)}
                {" — "}
                {num(a.died)}
              </motion.p>
              <motion.p className="reciter__bio" {...y(0.42)}>
                {a.bio}
              </motion.p>
            </div>
            <motion.div className="reciter__figure" aria-hidden={!0} initial={!reduce && {
          opacity: 0,
          y: 40,
          filter: `blur(16px)`
        }} animate={{
          opacity: 1,
          y: 0,
          filter: `blur(0px)`
        }} transition={{
          duration: 1.2,
          delay: 0.05,
          ease: PAGE_EASE
        }}>
              <LoopFigure id={a.id} />
            </motion.div>
            <div className="reciter__tape">
              <motion.div className="reciter__tapehead" {...y(0.2)}>
                <img src={`/shelf3/case-${t}.webp`} alt="" />
                <p className="eyebrow-s">على الشريط</p>
              </motion.div>
              <ol className="tracks">
                {v.map(({
              rec,
              s: n,
              ti
            }, i) => {
              let a = P.side === n && P.track === ti,
                s = describeTitle(rec.title);
              return <motion.li key={rec.src} {...y(0.3 + i * 0.06)}>
                      <button className="track" aria-current={a || void 0} onClick={() => a ? P.toggle() : P.choose(n, ti)} aria-label={`${a && d ? `إيقاف` : `تشغيل`} ${rec.title}`}>
                        <span className="track__icon" aria-hidden={!0}>
                          {a && d ? <span className="eq">
                              <i />
                              <i />
                              <i />
                            </span> : <Icon name="play" />}
                        </span>
                        <span className="track__title">
                          <strong>{s.surah}</strong>
                          <span>{s.kind}</span>
                        </span>
                        <span className="track__time mono">
                          {formatTime(rec.duration)}
                        </span>
                      </button>
                      {a && <div className="track__progress">
                          <input type="range" min={0} max={Math.max(1, Math.floor(p))} value={Math.floor(f)} aria-label="موضع التلاوة" aria-valuetext={`${formatTime(f)} من ${formatTime(p)}`} disabled={src !== rec.src} onChange={e => audio.voice.currentTime = +e.target.value} style={{
                    "--p": `${p ? f / p * 100 : 0}%`
                  }} />
                          <span className="mono">{formatTime(f)}</span>
                        </div>}
                    </motion.li>;
            })}
              </ol>
              <motion.div className="transport" role="group" aria-label="التحكّم في التشغيل" {...y(0.6)}>
                <button className="round" onClick={P.prev} aria-label="من البداية">
                  <Icon name="prev" />
                </button>
                <button className="round round--main" onClick={P.toggle} aria-label={d ? `إيقاف مؤقت` : `تشغيل`}>
                  <Icon name={d ? `pause` : `play`} />
                </button>
                <button className="round" onClick={P.next} disabled={P.atEnd} aria-label="التلاوة التالية">
                  <Icon name="next" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
        <nav className="reciter__nav wrap" aria-label="القرّاء المجاورون">
          <button className="link" onClick={() => onGo((t + READER_COUNT - 1) % READER_COUNT)}>
            <span aria-hidden={!0}>→</span> {h.first} {h.last.replace(`ـ`, ``)}
          </button>
          <button className="link" onClick={() => onGo((t + 1) % READER_COUNT)}>
            {g.first} {g.last.replace(`ـ`, ``)} <span aria-hidden={!0}>←</span>
          </button>
        </nav>
        <p className="sr-only" aria-live="polite">
          {d && P.current ? `يُذاع الآن: ${m}، ${P.current.title}` : ``}
        </p>
      </motion.div>;
}
