import { useMemo, useState } from "react";
import { Check, RotateCcw, Shuffle, ChevronLeft, ChevronRight } from "lucide-react";
import { useKnown } from "@/lib/useKnown";
import SpeakButton from "@/components/SpeakButton";

export default function FlashcardDeck({ words }) {
  const { known, set } = useKnown();
  const [order, setOrder] = useState(() => words.map((w) => w.id));
  const [onlyNew, setOnlyNew] = useState(false);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const byId = useMemo(() => Object.fromEntries(words.map((w) => [w.id, w])), [words]);
  const deck = order.filter((id) => !onlyNew || !known[id]).map((id) => byId[id]);
  const card = deck[Math.min(i, deck.length - 1)];
  const knownCount = words.filter((w) => known[w.id]).length;

  const go = (d) => {
    setFlipped(false);
    setI((p) => (deck.length ? (p + d + deck.length) % deck.length : 0));
  };
  const shuffle = () => {
    setOrder((o) => [...o].sort(() => Math.random() - 0.5));
    setI(0);
    setFlipped(false);
  };
  const mark = (v) => {
    set(card.id, v);
    if (onlyNew && v) setFlipped(false);
    else go(1);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-3 flex items-center justify-between font-heading text-sm text-[#7a7a7a]">
        <span>{knownCount} / {words.length} known</span>
        <span>{deck.length ? `${Math.min(i, deck.length - 1) + 1} / ${deck.length}` : "0 / 0"}</span>
      </div>
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-[#dcdcdc]">
        <div className="h-full bg-[#6a6a6a] transition-all" style={{ width: `${(knownCount / words.length) * 100}%` }} />
      </div>

      {card ? (
        <div
          role="button"
          tabIndex={0}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setFlipped((f) => !f)}
          className="flex min-h-[21rem] w-full cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#cfcfcf] bg-white p-6 text-center shadow-sm transition hover:shadow-md"
        >
          {!flipped ? (
            <>
              <div className="font-kai text-6xl leading-tight text-[#3d3d3d] sm:text-7xl">{card.zh}</div>
              <div className="mt-5 font-serif text-xs text-[#9a9a9a]">Tap to reveal</div>
            </>
          ) : (
            <>
              <div className="font-kai text-3xl text-[#8a8a8a]">{card.zh}</div>
              <div className="mt-3 font-serif text-2xl text-[#3d3d3d]">{card.pinyin}</div>
              <div className="mt-1 font-heading text-xs font-bold uppercase tracking-wider text-[#9a9a9a]">{card.pos}</div>
              <div className="mt-4 font-serif text-xl text-[#555]">{card.en}</div>
              {card.sentence && (
                <div className="mt-5 w-full border-t border-[#e6e6e6] pt-4">
                  <div className="font-serif text-[10px] uppercase tracking-widest text-[#b0b0b0]">
                    Example
                  </div>
                  <div className="mt-2 font-kai text-xl leading-relaxed text-[#3d3d3d]">
                    {card.sentence.zh}
                  </div>
                  <div className="mt-1.5 font-serif text-sm text-[#7a7a7a]">{card.sentence.pinyin}</div>
                  <div className="mt-1 font-serif text-sm text-[#8f8f8f]">{card.sentence.en}</div>
                </div>
              )}
            </>
          )}
        </div>
      ) : (
        <div className="flex min-h-[21rem] items-center justify-center rounded-2xl border border-[#cfcfcf] bg-white font-serif text-lg">
          All words known. Well done!
        </div>
      )}

      {card && (
        <div className="mt-4 flex justify-center gap-2">
          <SpeakButton text={card.trace} label="Hear it" />
          <SpeakButton text={card.trace} label="Slow" slow />
        </div>
      )}

      <div className="mt-3 grid grid-cols-[auto_1fr_1fr_auto] items-center gap-2 font-heading text-sm font-bold">
        <button onClick={() => go(-1)} aria-label="Previous card" className="rounded-md border border-[#cfcfcf] bg-white p-2.5 hover:bg-[#e4e4e4]"><ChevronLeft className="h-4 w-4" /></button>
        <button disabled={!card} onClick={() => mark(false)} className="flex items-center justify-center gap-1.5 rounded-md border border-[#cfcfcf] bg-white px-2 py-2.5 hover:bg-[#e4e4e4] disabled:opacity-40"><RotateCcw className="h-4 w-4 shrink-0" /> Still learning</button>
        <button disabled={!card} onClick={() => mark(true)} className="flex items-center justify-center gap-1.5 rounded-md bg-[#4a4a4a] px-2 py-2.5 text-white hover:bg-[#333] disabled:opacity-40"><Check className="h-4 w-4 shrink-0" /> Got it</button>
        <button onClick={() => go(1)} aria-label="Next card" className="rounded-md border border-[#cfcfcf] bg-white p-2.5 hover:bg-[#e4e4e4]"><ChevronRight className="h-4 w-4" /></button>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 font-heading text-xs text-[#7a7a7a]">
        <button onClick={shuffle} className="flex items-center gap-1 hover:text-[#333]"><Shuffle className="h-3.5 w-3.5" /> Shuffle</button>
        <label className="flex cursor-pointer items-center gap-1.5">
          <input type="checkbox" checked={onlyNew} onChange={(e) => { setOnlyNew(e.target.checked); setI(0); setFlipped(false); }} />
          Only words I don't know
        </label>
      </div>
    </div>
  );
}