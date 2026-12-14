import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { READERS } from '../data/readers';
import { QUESTIONS } from '../data/questions';
import { audio, useAudioState } from '../audio';
import { markWon } from '../quizProgress';
import { num } from '../format';
import { Icon } from './Icon';
import { RevealText } from './RevealText';
import { TapeDownload } from './TapeDownload';

export const QUIZ_EASE = [0.22, 1, 0.36, 1];
export const stepMotion = (e = 0) => ({
  initial: {
    opacity: 0,
    y: 16,
    filter: `blur(4px)`
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: `blur(0px)`
  },
  exit: {
    opacity: 0,
    y: -8,
    filter: `blur(4px)`
  },
  transition: {
    duration: 0.6,
    delay: e,
    ease: QUIZ_EASE
  }
});
export const readerName = e => `${READERS[e].first} ${READERS[e].last.replace(`ـ`, ``)}`;
export function shuffle3(e, t) {
  let n = Array.from({
      length: e
    }, (e, t) => t),
    r = t * 9301 + 49297;
  for (let t = e - 1; t > 0; t--) {
    r = (r * 9301 + 49297) % 233280;
    let e = Math.floor(r / 233280 * (t + 1));
    [n[t], n[e]] = [n[e], n[t]];
  }
  return n;
}
export function Quiz({
  i: e,
  onClose,
  onGo
}) {
  let r = READERS[e],
    i = QUESTIONS[r.id],
    [a, o] = useState(0),
    [s, c] = useState(`page`),
    [l, u] = useState(null),
    [d, f] = useState(0),
    p = useRef(null),
    {
      src,
      playing
    } = useAudioState(),
    g = i[a],
    v = r.recitations.find(e => e.title.includes(g.rec)),
    y = !!v && playing && src === v.src,
    b = useMemo(() => shuffle3(3, e * 7 + a + 1), [e, a]);
  useEffect(() => {
    p.current?.querySelector(`button`)?.focus();
    let e = e => e.key === `Escape` && onClose();
    return addEventListener(`keydown`, e), () => {
      removeEventListener(`keydown`, e), audio.pause();
    };
  }, [onClose]);
  let x = async () => {
      v && (audio.intro.pause(), await audio.unlock(), audio.toggle(v.src));
    },
    S = () => {
      audio.pause(), u(null), c(`q`);
    },
    ee = e => {
      if (l !== null) return;
      u(e);
      let t = e === 0,
        n = d + +!!t;
      t && f(n), window.setTimeout(() => {
        a < i.length - 1 ? (o(a + 1), c(`page`)) : (c(`done`), n >= 2 && markWon(r.id));
      }, 2200);
    },
    te = () => {
      o(0), f(0), u(null), c(`page`);
    },
    C = a * 2 + (s === `page` ? 0 : 1);
  return <motion.div ref={p} className="qz" role="dialog" aria-modal="true" aria-label={`حلقة القارئ ${readerName(e)}`} initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} transition={{
    duration: 0.35
  }}>
      <header className="qz__bar">
        <div className="qz__host">
          <img src={`/cast/${r.id}.webp`} alt="" />
          <div>
            <strong>
              {"حلقة القارئ "}
              {readerName(e)}
            </strong>
            <span>ثلاث سور من شريطه</span>
          </div>
        </div>
        <div className="qz__end">
          <div className="qz__progress" aria-label={`التقدّم ${num(Math.min(C + 1, 6))} من ${num(6)}`}>
            {Array.from({
            length: 6
          }, (e, t) => <span key={t} data-wide={t % 2 == 0} data-on={s === `done` || t <= C} />)}
          </div>
          <button className="qz__close" onClick={onClose} aria-label="أغلق الحلقة">
            <Icon name="close" />
          </button>
        </div>
      </header>
      <div className="qz__grid">
        <div className="qz__text">
          <AnimatePresence mode="wait">
            {s === `page` && <motion.div key={`p${a}`} className="qz__in" {...stepMotion()}>
                <p className="qz__kicker">
                  {"السورة "}
                  {num(a + 1)}
                  {" من "}
                  {num(i.length)}
                  <span aria-hidden={!0} />
                  {v?.title}
                </p>
                <h2 className="qz__h">
                  {"سورة "}
                  {g.surah}
                </h2>
                <p className="qz__page">{g.page}</p>
                <div className="qz__acts">
                  <button className="btn btn--dark" onClick={S}>
                    {"القارئ "}
                    {r.short}
                    {" يسألك"}
                    <Icon name="arrow" />
                  </button>
                  {v && <button className="btn" onClick={x} aria-pressed={y}>
                      <Icon name={y ? `pause` : `play`} />
                      {y ? `إيقاف التلاوة` : `استمع إلى التلاوة`}
                    </button>}
                </div>
              </motion.div>}
            {s === `q` && <motion.div key={`q${a}`} className="qz__in" {...stepMotion()}>
                <div className="qz__asker">
                  <img src={`/cast/${r.id}.webp`} alt="" />
                  <span>
                    {"القارئ "}
                    {r.short}
                    {" يسألك عن «سورة "}
                    {g.surah}»
                  </span>
                </div>
                <RevealText as="p" className="qz__q" text={g.q} />
                <div className="qz__opts" role="group" aria-label="الإجابات">
                  {b.map((e, t) => {
                let n = l === null ? `idle` : e === 0 ? `right` : e === l ? `wrong` : `rest`;
                return <motion.button key={e} className="qz__opt" data-state={n} disabled={l !== null} onClick={() => ee(e)} initial={{
                  opacity: 0,
                  y: 10
                }} animate={{
                  opacity: 1,
                  y: 0
                }} transition={{
                  duration: 0.5,
                  delay: 0.25 + t * 0.06,
                  ease: QUIZ_EASE
                }}>
                        {g.options[e]}
                        {n === `right` && <Icon name="check" />}
                        {n === `wrong` && <Icon name="close" />}
                      </motion.button>;
              })}
                </div>
                <div className="qz__note" aria-live="polite">
                  {l === null ? <>
                      <p>الإجابة في الصفحة التي قرأتها للتو.</p>
                      <button className="qz__back" onClick={() => c(`page`)}>
                        <Icon name="back" />
                        ارجع للصفحة واقرأها
                      </button>
                    </> : <p>{l === 0 ? `أصبت.` : `ليست هذه، والحلقة تكمل.`}</p>}
                </div>
              </motion.div>}
            {s === `done` && <motion.div key={`done`} className="qz__in qz__done" {...stepMotion()}>
                <p className="qz__kicker">انتهت الحلقة</p>
                <p className="qz__score mono">
                  {num(d)}/{num(i.length)}
                </p>
                <p className="qz__page">
                  {d >= 2 ? `كسبت شريط القارئ ${readerName(e)}. حمّله الآن، أو متى شئت من تحت شريطه في الصفحة.` : `تحتاج إجابتين صحيحتين على الأقل لتكسب الشريط. الإجابات كلها في الصفحات.`}
                </p>
                <div className="qz__acts">
                  {d >= 2 && <TapeDownload i={e} className="btn btn--dark" />}
                  <button className="btn" onClick={te}>
                    <Icon name="replay" />
                    أعد الحلقة
                  </button>
                  <button className={d >= 2 ? `btn` : `btn btn--dark`} onClick={() => onGo((e + 1) % READERS.length)}>
                    الحلقة التالية
                    <Icon name="arrow" />
                  </button>
                </div>
              </motion.div>}
          </AnimatePresence>
        </div>
        <div className="qz__visual">
          {s === `done` ? <motion.div className="qz__prize" data-won={d >= 2} initial={{
          opacity: 0,
          scale: 0.94
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.7,
          ease: QUIZ_EASE
        }}>
              {d >= 2 ? <img src={`/covers/${r.id}.webp`} alt={`غلاف شريط القارئ ${readerName(e)}`} /> : <span className="qz__locked" aria-hidden={!0}>
                  <img src="/brand/mark.svg" alt="" />
                </span>}
            </motion.div> : <div className="qz__fig">
              <img src={`/cast/full/${r.id}.webp`} alt="" draggable={!1} />
            </div>}
        </div>
      </div>
    </motion.div>;
}
