import { useEffect, useState } from "react";

// Scores the Mandarin voices a device offers and keeps the most natural one.
const score = (v) => {
  const name = v.name.toLowerCase();
  let s = 0;
  if (/TW|HK/i.test(v.lang)) s += 40;
  if (/enhanced|premium|neural|natural|hd/i.test(v.name)) s += 30;
  if (name.includes("siri")) s += 25;
  if (name.includes("google")) s += 20;
  if (["mei-jia", "ting-ting", "yu-shu", "sin-ji", "hanhan", "hsiaochen", "huihui", "liang"].some((n) => name.includes(n))) s += 15;
  if (v.localService === false) s += 10;
  return s;
};

export default function useChineseVoice() {
  const [state, setState] = useState({ voice: null, ready: false });

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setState({ voice: null, ready: true });
      return;
    }
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;
      const zh = voices.filter((v) => /^(zh|cmn)/i.test(v.lang));
      if (!zh.length) {
        setState({ voice: null, ready: true });
        return;
      }
      const best = zh.reduce((a, b) => (score(b) > score(a) ? b : a));
      setState({ voice: best, ready: true });
    };
    pick();
    window.speechSynthesis.addEventListener("voiceschanged", pick);
    const t = setTimeout(pick, 400);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", pick);
      clearTimeout(t);
    };
  }, []);

  return state;
}