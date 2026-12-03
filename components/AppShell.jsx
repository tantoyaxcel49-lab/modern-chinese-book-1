import { Link } from "@tanstack/react-router";

const LESSON_IDS = Array.from({ length: 15 }, (_, i) => String(i + 1));

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-[#efefef] text-[#4a4a4a]">
      <header className="border-b border-[#d6d6d6] bg-[#f7f7f7]">
        <div className="mx-auto max-w-4xl px-5 py-4">
          <Link to="/" className="inline-block leading-tight">
            <div className="font-kai text-xl text-[#3d3d3d]">時代華語 1</div>
            <div className="font-serif text-xs text-[#7a7a7a]">Modern Chinese · Practice</div>
          </Link>
          <nav className="mt-3 flex gap-1.5 overflow-x-auto pb-1 font-heading text-sm font-bold">
            {LESSON_IDS.map((id) => (
              <Link
                key={id}
                to="/lesson/$id"
                params={{ id }}
                className="shrink-0 rounded-md border border-[#cfcfcf] bg-white px-3 py-1.5 text-[#6a6a6a] transition hover:bg-[#e4e4e4]"
                activeProps={{ className: "shrink-0 rounded-md border border-[#6a6a6a] bg-[#6a6a6a] px-3 py-1.5 text-white" }}
              >
                Lesson {id}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-8">{children}</main>
    </div>
  );
}