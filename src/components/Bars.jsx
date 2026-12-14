import { useEffect, useRef } from 'react';
import { audio } from '../audio';

export function Bars({
  live
}) {
  let t = useRef(null);
  return useEffect(() => {
    let n = 0,
      r = new Uint8Array(256),
      i = () => {
        n = requestAnimationFrame(i);
        let a = t.current?.children;
        if (!a) return;
        let o = audio.analyser;
        o && live && o.getByteFrequencyData(r);
        for (let t = 0; t < a.length; t++) {
          let n = live && o ? r[4 + t * 9] / 255 : 0;
          a[t].style.transform = `scaleY(${0.18 + n * 0.82})`;
        }
      };
    return n = requestAnimationFrame(i), () => cancelAnimationFrame(n);
  }, [live]), <span ref={t} className="bars" aria-hidden={!0}>
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>;
}
