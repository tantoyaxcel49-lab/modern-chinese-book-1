import { Volume2 } from "lucide-react";
import useChineseVoice from "@/lib/useChineseVoice";

export default function SpeakButton({ text, label, slow = false, className = "" }) {
  const { voice, ready } = useChineseVoice();
  const unavailable = ready && !voice;

  const speak = (e) => {
    e.stopPropagation();
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice?.lang || "zh-TW";
    if (voice) u.voice = voice;
    u.rate = slow ? 0.6 : 0.85;
    u.pitch = 1;
    u.volume = 1;
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(u);
  };

  if (!label) {
    return (
      <button
        type="button"
        onClick={speak}
        disabled={unavailable}
        title={unavailable ? "No Chinese voice on this device" : "Play pronunciation"}
        aria-label="Play pronunciation"
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d5d5d5] bg-white text-[#6a6a6a] transition hover:bg-[#e8e8e8] disabled:opacity-40 ${className}`}
      >
        <Volume2 className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={speak}
      disabled={unavailable}
      title={unavailable ? "No Chinese voice on this device" : "Play pronunciation"}
      className={`flex items-center gap-2 rounded-md border border-[#cfcfcf] bg-white px-4 py-2 font-heading text-sm font-bold text-[#5a5a5a] transition hover:bg-[#e4e4e4] disabled:opacity-40 ${className}`}
    >
      <Volume2 className="h-4 w-4" /> {label}
    </button>
  );
}