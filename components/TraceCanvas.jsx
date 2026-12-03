import { useEffect, useRef, useState } from "react";
import { Eraser, Eye, EyeOff, Undo2 } from "lucide-react";
import RadicalBreakdown from "@/components/RadicalBreakdown";

const keyFor = (wordId) => `mc1-trace:${wordId}`;
const GUIDE_KEY = "mc1-trace-guide";
const PARTS_KEY = "mc1-trace-parts";
const DPR = () => window.devicePixelRatio || 1;

export default function TraceCanvas({ text, wordId }) {
  const ref = useRef(null);
  const strokes = useRef([]);
  const drawing = useRef(false);
  const [count, setCount] = useState(0);
  const [guide, setGuide] = useState(true);
  const [parts, setParts] = useState("off");

  useEffect(() => {
    setGuide(localStorage.getItem(GUIDE_KEY) !== "off");
    const saved = localStorage.getItem(PARTS_KEY);
    if (saved === "color" || saved === "split") setParts(saved);
  }, []);

  const setGuidePref = (on) => {
    setGuide(on);
    localStorage.setItem(GUIDE_KEY, on ? "on" : "off");
  };

  const setPartsPref = (mode) => {
    setParts(mode);
    localStorage.setItem(PARTS_KEY, mode);
  };

  const ctx2d = () => ref.current.getContext("2d");
  const size = () => {
    const c = ref.current;
    return { w: c.width / DPR(), h: c.height / DPR() };
  };

  const setup = () => {
    const c = ref.current;
    const r = c.getBoundingClientRect();
    const dpr = DPR();
    c.width = Math.round(r.width * dpr);
    c.height = Math.round(r.height * dpr);
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#3d3d3d";
  };

  const redraw = () => {
    const ctx = ctx2d();
    const { w, h } = size();
    ctx.clearRect(0, 0, w, h);
    strokes.current.forEach((s) => {
      if (!s.length) return;
      ctx.beginPath();
      s.forEach((p, i) => (i ? ctx.lineTo(p.x * w, p.y * h) : ctx.moveTo(p.x * w, p.y * h)));
      if (s.length === 1) ctx.lineTo(s[0].x * w + 0.1, s[0].y * h + 0.1);
      ctx.stroke();
    });
  };

  useEffect(() => {
    try {
      strokes.current = JSON.parse(localStorage.getItem(keyFor(wordId)) || "[]");
    } catch {
      strokes.current = [];
    }
    setup();
    redraw();
    setCount(strokes.current.length);
    const onResize = () => {
      setup();
      redraw();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [wordId]);

  const save = () => localStorage.setItem(keyFor(wordId), JSON.stringify(strokes.current));

  const pt = (e) => {
    const r = ref.current.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  };

  const down = (e) => {
    ref.current.setPointerCapture(e.pointerId);
    drawing.current = true;
    strokes.current.push([pt(e)]);
    redraw();
    setCount(strokes.current.length);
  };

  const move = (e) => {
    if (!drawing.current) return;
    const s = strokes.current[strokes.current.length - 1];
    s.push(pt(e));
    const { w, h } = size();
    const a = s[s.length - 2];
    const b = s[s.length - 1];
    const ctx = ctx2d();
    ctx.beginPath();
    ctx.moveTo(a.x * w, a.y * h);
    ctx.lineTo(b.x * w, b.y * h);
    ctx.stroke();
  };

  const up = () => {
    if (!drawing.current) return;
    drawing.current = false;
    save();
  };

  const undo = () => {
    strokes.current.pop();
    save();
    redraw();
    setCount(strokes.current.length);
  };

  const clear = () => {
    strokes.current = [];
    localStorage.removeItem(keyFor(wordId));
    redraw();
    setCount(0);
  };

  const len = Array.from(text).length;
  const fontSize = `min(${Math.min(190, Math.floor(560 / len))}px, ${Math.floor(78 / len)}vw)`;

  return (
    <div>
      <div className="mb-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-serif text-[11px] uppercase tracking-widest text-[#9a9a9a]">
            Radicals
          </span>
          <button
            onClick={() => setGuidePref(!guide)}
            className={`flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-heading text-xs font-bold ${
              guide
                ? "border-[#cfcfcf] bg-white text-[#6a6a6a] hover:bg-[#e4e4e4]"
                : "border-[#e2e2e2] bg-[#f2f2f2] text-[#a5a5a5]"
            }`}
          >
            {guide ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            Guide {guide ? "on" : "off"}
          </button>
        </div>
        <div className="inline-flex overflow-hidden rounded-md border border-[#cfcfcf] bg-white">
          {[
            { key: "off", label: "Whole" },
            { key: "color", label: "Color" },
            { key: "split", label: "Split" },
          ].map((option) => (
            <button
              key={option.key}
              onClick={() => setPartsPref(option.key)}
              className={`px-3 py-1.5 font-heading text-xs font-bold ${
                parts === option.key
                  ? "bg-[#3d3d3d] text-white"
                  : "text-[#6a6a6a] hover:bg-[#ececec]"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      {parts !== "off" && <RadicalBreakdown text={text} mode={parts} />}
      <div className="relative h-72 overflow-hidden rounded-2xl border border-[#cfcfcf] bg-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-[#e2e2e2]" />
          <div className="absolute bottom-0 left-1/2 top-0 border-l border-dashed border-[#e2e2e2]" />
        </div>
        {guide && (
          <div
            className="pointer-events-none absolute inset-0 flex select-none items-center justify-center font-kai text-[#d4d4d4]"
            style={{ fontSize, lineHeight: 1 }}
          >
            {text}
          </div>
        )}
        <canvas
          ref={ref}
          className="absolute inset-0 h-full w-full cursor-crosshair"
          style={{ touchAction: "none" }}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onPointerLeave={up}
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="font-serif text-xs text-[#9a9a9a]">Your writing is saved</span>
        <div className="flex gap-2">
          <button
            onClick={undo}
            disabled={!count}
            className="flex items-center gap-2 rounded-md border border-[#cfcfcf] bg-white px-4 py-2 font-heading text-sm font-bold text-[#6a6a6a] hover:bg-[#e4e4e4] disabled:opacity-40"
          >
            <Undo2 className="h-4 w-4" /> Undo
          </button>
          <button
            onClick={clear}
            disabled={!count}
            className="flex items-center gap-2 rounded-md border border-[#cfcfcf] bg-white px-4 py-2 font-heading text-sm font-bold text-[#6a6a6a] hover:bg-[#e4e4e4] disabled:opacity-40"
          >
            <Eraser className="h-4 w-4" /> Clear
          </button>
        </div>
      </div>
    </div>
  );
}