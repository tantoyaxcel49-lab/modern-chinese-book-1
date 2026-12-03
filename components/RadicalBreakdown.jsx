import { partsOf } from "@/lib/radicals";

const COLORS = [
  "text-[#4c6ef5]",
  "text-[#e8590c]",
  "text-[#0ca678]",
  "text-[#ae3ec9]",
  "text-[#d6336c]",
];

export default function RadicalBreakdown({ text, mode }) {
  const chars = Array.from(text);
  const big = mode === "split";

  return (
    <div className="mb-3 rounded-2xl border border-[#e3e3e3] bg-[#fafafa] px-3 py-2.5">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-serif text-[11px] uppercase tracking-widest text-[#9a9a9a]">
          {big ? "Parts, pulled apart" : "Parts, in color"}
        </span>
        <span className="font-serif text-[11px] text-[#b5b5b5]">
          {chars.length > 1 ? `${chars.length} characters` : "1 character"}
        </span>
      </div>
      <div className="flex flex-wrap items-start gap-x-5 gap-y-2">
        {chars.map((char, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <div className={`flex ${big ? "gap-1.5" : "gap-0.5"}`}>
              {partsOf(char).map((part, j) => (
                <span
                  key={j}
                  className={`font-kai leading-none ${COLORS[j % COLORS.length]} ${
                    big ? "text-4xl" : "text-2xl"
                  }`}
                >
                  {part}
                </span>
              ))}
            </div>
            {chars.length > 1 && (
              <span className="font-serif text-[10px] text-[#b5b5b5]">{i + 1}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}