import { createFileRoute, notFound } from "@tanstack/react-router";
import AppShell from "@/components/AppShell";
import LessonModes from "@/components/LessonModes";
import TracePractice from "@/components/TracePractice";
import { LESSONS } from "@/lib/vocab";

export const Route = createFileRoute("/trace/$id")({
  loader: ({ params }) => {
    if (!LESSONS[params.id]) throw notFound();
  },
  head: ({ params }) => ({ meta: [{ title: `Lesson ${params.id} Tracing` }] }),
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  return (
    <AppShell>
      <div className="mb-6"><LessonModes id={id} /></div>
      <TracePractice key={id} words={LESSONS[id].words} />
    </AppShell>
  );
}