import { createFileRoute, notFound } from "@tanstack/react-router";
import AppShell from "@/components/AppShell";
import LessonModes from "@/components/LessonModes";
import FlashcardDeck from "@/components/FlashcardDeck";
import { LESSONS } from "@/lib/vocab";

export const Route = createFileRoute("/flashcards/$id")({
  loader: ({ params }) => {
    if (!LESSONS[params.id]) throw notFound();
  },
  head: ({ params }) => ({ meta: [{ title: `Lesson ${params.id} Flashcards` }] }),
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  return (
    <AppShell>
      <div className="mb-6"><LessonModes id={id} /></div>
      <FlashcardDeck key={id} words={LESSONS[id].words} />
    </AppShell>
  );
}