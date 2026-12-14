import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, useReducedMotion } from 'motion/react';
import { READERS } from './data/readers';
import { useRadio } from './hooks/useRadio';
import { useAudioState } from './audio';
import { Nav } from './components/Nav';
import { HeroSection } from './components/Hero';
import { About } from './components/About';
import { Timeline } from './components/Timeline';
import { QuizSection } from './components/QuizSection';
import { RevealText } from './components/RevealText';
import { Logo } from './components/Logo';
import { MiniPlayer } from './components/MiniPlayer';
import { ReciterPage } from './components/ReciterPage';
import { Quiz } from './components/Quiz';

export const quizFromHash = () => {
  let e = decodeURIComponent(location.hash).match(/^#quiz\/(\w+)/),
    t = e ? READERS.findIndex(t => t.id === e[1]) : -1;
  return t >= 0 ? t : null;
};
export function App() {
  let e = useRadio(),
    {
      src,
      playing
    } = useAudioState(),
    r = !!useReducedMotion(),
    [i, a] = useState(null),
    [o, s] = useState(quizFromHash),
    c = useRef(null),
    l = typeof e.loaded == `number` ? e.loaded : null,
    u = e.loaded === `station` ? e.introOn : playing && !!e.current && src === e.current.src,
    d = useCallback((t, n) => {
      n && (c.current = n), e.loaded !== t && e.load(t), a(t);
    }, [e]),
    f = useCallback(() => {
      a(null), requestAnimationFrame(() => c.current?.focus());
    }, []),
    p = useCallback((e, t) => {
      t && (c.current = t), s(e), history.replaceState(null, ``, `#quiz/${READERS[e].id}`);
    }, []),
    m = useCallback(() => {
      s(null), history.replaceState(null, ``, location.pathname + location.search), requestAnimationFrame(() => c.current?.focus());
    }, []);
  useEffect(() => {
    let e = () => s(quizFromHash());
    return addEventListener(`hashchange`, e), () => removeEventListener(`hashchange`, e);
  }, []);
  let h = () => e.loaded === `station` && e.introOn ? e.toggle() : e.loadStation(),
    g = i !== null || o !== null;
  return useEffect(() => {
    let e = document.getElementById(`page`);
    e && (e.inert = g), document.documentElement.style.overflow = g ? `hidden` : ``;
  }, [g]), <LayoutGroup>
        <div id="page">
          <a className="skip" href="#top">
            تخطَّ إلى الرفّ
          </a>
          <Nav live={u} onListen={l === null ? h : () => d(l)} />
          <main>
            <HeroSection onOpen={(e, t) => d(e, t)} />
            <div id="about">
              <About />
            </div>
            <Timeline current={l} onOpen={(e, t) => d(e, t)} />
            <QuizSection onStart={p} />
          </main>
          <footer className="foot">
            <div className="wrap">
              <RevealText as="p" className="foot__big" text="من القاهرة، كل يوم منذ ٢٥ مارس ١٩٦٤." />
              <div className="foot__row">
                <span className="brand">
                  <Logo live={!1} />
                  <strong>إذاعة القرآن الكريم</strong>
                </span>
                <div className="foot__note">
                  <p>
                    التسجيلات أصلية بأصوات أصحابها، والرسوم تخيّلٌ فنّي مستوحى من
                    ملامحهم.
                  </p>
                  <p>
                    عمل فنّي مستقل وغير رسمي، لا يتبع إذاعة القرآن الكريم ولا
                    يمثّلها.
                  </p>
                </div>
              </div>
            </div>
          </footer>
          <AnimatePresence>
            {l !== null && i === null && <MiniPlayer key={`player`} P={e} i={l} onOpenPage={e => d(l, e)} />}
          </AnimatePresence>
        </div>
        <AnimatePresence>
          {i !== null && <ReciterPage key={`reciter`} P={e} i={i} onClose={f} onGo={e => d(e)} reduce={r} />}
        </AnimatePresence>
        <AnimatePresence>
          {o !== null && <Quiz key={`quiz-${o}`} i={o} onClose={m} onGo={e => p(e)} />}
        </AnimatePresence>
      </LayoutGroup>;
}
