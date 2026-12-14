import { createElement } from 'react';
import { playReveal, useReveal } from '../reveal';

export function RevealText({
  as = `p`,
  text,
  className,
  id,
  ready = !0
}) {
  let a = useReveal(e => playReveal([...e.querySelectorAll(`.rv-w`)], e => Math.min(e * 0.045, 0.28)), ready),
    o = text.split(` `);
  return createElement(as, {
    ref: a,
    className: className,
    id: id,
    "aria-label": text.replace(/[{}]/g, ``).replace(/ـ/g, ``)
  }, o.map((e, t) => {
    let n = e.startsWith(`{`);
    return <span key={t} aria-hidden="true">
          <span className={`rv-w${n ? ` mursala` : ``}`}>
            {e.replace(/[{}]/g, ``)}
          </span>
          {t < o.length - 1 ? ` ` : ``}
        </span>;
  }));
}
