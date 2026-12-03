import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TraceCanvas from "@/components/TraceCanvas";
import WordVisual from "@/components/WordVisual";
import SpeakButton from "@/components/SpeakButton";

export default function TracePractice({ words }) {
  const [i, setI] = useState(0);
  const w = words[i];
  const go = (d) => setI((p) => (p + d + words.length) % words.length);

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-4 flex items-center justify-center gap-4">
        <WordVisual word={w} />
        <div className="text-left">
          <div className="font-serif text-2xl text-[#3d3d3d]">{w.pinyin}</div>
          <div className="font-serif text-base text-[#7a7a7a]">{w.en}</div>
          <div className="mt-2 flex gap-2">
            <SpeakButton text={w.trace} label="Hear it" />
            <SpeakButton text={w.trace} label="Slow" slow />
          </div>
        </div>
      </div>
      <TraceCanvas key={w.id} text={w.trace} wordId={w.id} />
      <div className="mt-5 flex items-center justify-between font-heading text-sm font-bold">
        <button onClick={() => go(-1)} className="flex items-center gap-1 rounded-md border border-[#cfcfcf] bg-white px-4 py-2 hover:bg-[#e4e4e4]"><ChevronLeft className="h-4 w-4" /> Prev</button>
        <span className="text-[#7a7a7a]">{i + 1} / {words.length}</span>
        <button onClick={() => go(1)} className="flex items-center gap-1 rounded-md bg-[#4a4a4a] px-4 py-2 text-white hover:bg-[#333]">Next <ChevronRight className="h-4 w-4" /></button>
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-1.5">
        {words.map((x, idx) => (
          <button key={x.id} onClick={() => setI(idx)} className={`h-8 min-w-8 rounded px-1.5 font-kai text-sm ${idx === i ? "bg-[#4a4a4a] text-white" : "border border-[#d0d0d0] bg-white text-[#666] hover:bg-[#e4e4e4]"}`}>
            {x.trace.slice(0, 2)}
          </button>
        ))}
      </div>
    </div>
  );
}