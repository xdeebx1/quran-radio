
export const ICON_PATHS = {
  play: `M7 4.5v15l12-7.5z`,
  pause: `M7 5h3.5v14H7zM13.5 5H17v14h-3.5z`,
  next: `M5 5v14l9-7zM15 5h3v14h-3z`,
  prev: `M19 5v14l-9-7zM6 5h3v14H6z`,
  flip: `M7 7h10l-3-3M17 17H7l3 3`,
  check: `M5 12.5l4.5 4.5L19 7.5`,
  close: `M6 6l12 12M18 6L6 18`,
  arrow: `M19 12H5M11 6l-6 6 6 6`,
  back: `M5 12h14M13 6l6 6-6 6`,
  replay: `M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5`,
  download: `M12 4v11M7 10.5l5 5 5-5M5 19.5h14`
};
export const STROKE_ICONS = new Set([`flip`, `check`, `close`, `arrow`, `back`, `replay`, `download`]);
export function Icon({
  name
}) {
  let t = STROKE_ICONS.has(name);
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden={!0} focusable="false">
      <path d={ICON_PATHS[name]} fill={t ? `none` : `currentColor`} stroke={t ? `currentColor` : `none`} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>;
}
