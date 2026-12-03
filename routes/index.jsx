import { createFileRoute, Link } from "@tanstack/react-router";
import AppShell from "@/components/AppShell";
import { LESSONS } from "@/lib/vocab";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Modern Chinese 1 Practice" }] }),
  component: Home,
});

function Home() {
  return (
    <AppShell>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-[#4a4a4a]">Vocabulary practice</h1>
        <p className="mt-2 font-serif text-[#7a7a7a]">Flashcards and character tracing for Lessons 1 to 15.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {Object.values(LESSONS).map((l) => (
          <div key={l.id} className="rounded-2xl border border-[#cfcfcf] bg-white p-6">
            <div className="font-heading text-sm font-bold text-[#9a9a9a]">Lesson 第{l.id}課</div>
            <div className="mt-2 font-kai text-3xl text-[#3d3d3d]">{l.title}</div>
            <div className="font-heading text-sm font-bold text-[#7a7a7a]">{l.subtitle}</div>
            <div className="mt-3 font-serif text-sm text-[#7a7a7a]">{l.words.length} vocabulary words</div>
            <div className="mt-5 flex gap-2 font-heading text-sm font-bold">
              <Link to="/flashcards/$id" params={{ id: l.id }} className="rounded-md bg-[#4a4a4a] px-4 py-2 text-white hover:bg-[#333]">Flashcards</Link>
              <Link to="/trace/$id" params={{ id: l.id }} className="rounded-md border border-[#cfcfcf] px-4 py-2 text-[#6a6a6a] hover:bg-[#e4e4e4]">Tracing</Link>
              <Link to="/lesson/$id" params={{ id: l.id }} className="rounded-md border border-[#cfcfcf] px-4 py-2 text-[#6a6a6a] hover:bg-[#e4e4e4]">List</Link>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}