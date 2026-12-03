import { createFileRoute, notFound } from "@tanstack/react-router";
import AppShell from "@/components/AppShell";
import LessonModes from "@/components/LessonModes";
import WordList from "@/components/WordList";
import { LESSONS } from "@/lib/vocab";

export const Route = createFileRoute("/lesson/$id")({
  loader: ({ params }) => {
    if (!LESSONS[params.id]) throw notFound();
  },
  head: ({ params }) => ({ meta: [{ title: `Lesson ${params.id} Vocabulary` }] }),
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  const l = LESSONS[id];
  return (
    <AppShell>
      <div className="mb-5">
        <div className="font-kai text-3xl text-[#3d3d3d]">{l.title}</div>
        <div className="font-heading text-sm font-bold text-[#7a7a7a]">Lesson {id} · {l.words.length} words</div>
      </div>
      <div className="mb-6"><LessonModes id={id} /></div>
      <WordList words={l.words} />
    </AppShell>
  );
}