import { useEffect, useState } from 'react';

export function LoopFigure({
  id,
  className
}) {
  let [n, r] = useState(!0),
    [i, a] = useState(!1),
    o = typeof matchMedia < `u` && matchMedia(`(prefers-reduced-motion: reduce)`).matches;
  return useEffect(() => {
    r(!0), a(!1);
  }, [id]), <div className={`loop ${className ?? ``}`}>
        <img src={`/cast/full/${id}.webp`} alt="" draggable={!1} data-hide={n && i && !o} />
        {n && !o && <video key={id} src={`/cast/full/${id}.mp4`} autoPlay={!0} loop={!0} muted={!0} playsInline={!0} preload="auto" onPlaying={() => a(!0)} onError={() => r(!1)} />}
      </div>;
}
