import { READERS } from './data/readers';

export const arabicNumbers = new Intl.NumberFormat(`ar-EG`, {
  useGrouping: !1
});
export const num = e => arabicNumbers.format(e);
export const pad2 = e => num(e).padStart(2, `٠`);
export const formatTime = e => (e = Math.max(0, Math.floor(e)), `${num(Math.floor(e / 60))}:${pad2(e % 60)}`);
export const describeTitle = e => ({
  surah: e.replace(/^.*سورة\s+/, ``),
  kind: e.startsWith(`تلاوة قصيرة`) ? `مقطع قصير` : e.startsWith(`ما تيسر`) ? `ما تيسّر` : e.startsWith(`تلاوة`) ? `تلاوة` : `سورة`
});
export const sideTracks = (e, t) => READERS[e].recitations.slice(t === `أ` ? 0 : 2, t === `أ` ? 2 : 4);
