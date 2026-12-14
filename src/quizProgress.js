import { useEffect, useState } from 'react';

export const QUIZ_KEY = `quiz-won`;
export function getWon() {
  try {
    return JSON.parse(localStorage.getItem(QUIZ_KEY) ?? `[]`);
  } catch {
    return [];
  }
}
export function markWon(e) {
  let t = getWon();
  if (!t.includes(e)) {
    try {
      localStorage.setItem(QUIZ_KEY, JSON.stringify([...t, e]));
    } catch {}
    dispatchEvent(new Event(QUIZ_KEY));
  }
}
export function useWon() {
  let [e, t] = useState(getWon);
  return useEffect(() => {
    let e = () => t(getWon());
    return addEventListener(QUIZ_KEY, e), () => removeEventListener(QUIZ_KEY, e);
  }, []), e;
}
