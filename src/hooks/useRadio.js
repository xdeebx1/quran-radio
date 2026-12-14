import { useCallback, useEffect, useRef, useState } from 'react';
import { audio } from '../audio';
import { sideTracks } from '../format';

export function useRadio() {
  let [e, t] = useState(`station`),
    [n, r] = useState(`أ`),
    [i, a] = useState(0),
    [o, s] = useState(!1),
    [c, l] = useState(!1),
    [u, d] = useState(0),
    [f, p] = useState(!1),
    m = useRef(0),
    h = () => {
      clearTimeout(m.current), audio.pause(), audio.intro.pause(), l(!1);
    },
    g = useCallback((e, t, n) => {
      audio.intro.pause(), l(!1), audio.play(sideTracks(e, t)[n].src);
    }, []),
    v = useCallback((e, n = !0) => {
      h(), t(e), r(`أ`), a(0), n && (m.current = window.setTimeout(() => g(e, `أ`, 0), 850));
    }, [g]),
    y = useCallback(async () => {
      await audio.unlock(), audio.pause();
      try {
        return audio.intro.currentTime >= 4.8 && (audio.intro.currentTime = 0), await audio.intro.play(), l(!0), s(!1), !0;
      } catch {
        return s(!0), !1;
      }
    }, []),
    b = useCallback(() => {
      h(), t(`station`), r(`أ`), audio.intro.currentTime = 0, d(0), m.current = window.setTimeout(() => void y(), 850);
    }, [y]);
  useEffect(() => {
    let off = () => {};
    y().then((started) => {
      if (started) return;
      // Autoplay was blocked (a new domain, iOS Safari, in-app browsers): play the intro on the first gesture instead.
      let go = () => {
        off();
        if (audio.current === null && audio.voice.paused && audio.intro.paused && audio.intro.currentTime === 0) y();
      };
      let evts = ['pointerdown', 'keydown', 'touchend'];
      evts.forEach((n) => addEventListener(n, go, { once: true, passive: true }));
      off = () => evts.forEach((n) => removeEventListener(n, go));
    });
    return () => off();
  }, [y]), useEffect(() => {
    if (!c) return;
    let e = 0,
      t = audio.intro,
      n = () => {
        d(t.currentTime), t.currentTime >= 4.8 || t.ended ? (t.pause(), l(!1), p(!0)) : e = requestAnimationFrame(n);
      };
    return e = requestAnimationFrame(n), () => cancelAnimationFrame(e);
  }, [c]);
  let x = (e, t) => t === 0 ? [e, 1] : e === `أ` ? [`ب`, 0] : null,
    S = (e, t) => t === 1 ? [e, 0] : e === `ب` ? [`أ`, 1] : null,
    ee = n === `ب` && i === 1;
  useEffect(() => {
    let t = audio.voice,
      o = () => {
        let t = typeof e == `number` ? x(n, i) : null;
        typeof e == `number` && t && (r(t[0]), a(t[1]), g(e, t[0], t[1]));
      };
    return t.addEventListener(`ended`, o), () => t.removeEventListener(`ended`, o);
  }, [e, n, i, g]);
  let te = typeof e == `number` ? sideTracks(e, n)[i] : null,
    C = useCallback(() => {
      e === `station` ? c ? (audio.intro.pause(), l(!1)) : y() : typeof e == `number` && te && (audio.current === te.src ? audio.toggle(te.src) : g(e, n, i));
    }, [e, c, te, n, i, y, g]),
    w = useCallback((t, n) => {
      typeof e == `number` && (r(t), a(n), g(e, t, n));
    }, [e, g]);
  return {
    loaded: e,
    side: n,
    track: i,
    atEnd: ee,
    current: te,
    blocked: o,
    introOn: c,
    introT: u,
    introDone: f,
    load: v,
    loadStation: b,
    toggle: C,
    choose: w,
    next: useCallback(() => {
      if (e === `station`) return v(0);
      let t = x(n, i);
      typeof e == `number` && t && w(t[0], t[1]);
    }, [e, i, n, w, v]),
    prev: useCallback(() => {
      if (typeof e != `number`) return;
      let t = S(n, i);
      audio.voice.currentTime > 3 || !t ? (audio.voice.currentTime = 0, audio.voice.paused && g(e, n, i)) : w(t[0], t[1]);
    }, [e, i, n, w, g]),
    flip: useCallback(() => {
      if (typeof e != `number`) return;
      let t = n === `أ` ? `ب` : `أ`;
      h(), r(t), a(0), m.current = window.setTimeout(() => g(e, t, 0), 750);
    }, [e, n, g]),
    eject: useCallback(() => {
      h(), t(null);
    }, []),
    playIntro: y
  };
}
