import { Link } from "@tanstack/react-router";
import { Layers, PenLine, List } from "lucide-react";

const modes = [
  { to: "/flashcards/$id", label: "Flashcards", icon: Layers },
  { to: "/trace/$id", label: "Tracing", icon: PenLine },
  { to: "/lesson/$id", label: "Word list", icon: List },
];

export default function LessonModes({ id }) {
  return (
    <div className="flex flex-wrap gap-2 font-heading text-sm font-bold">
      {modes.map(({ to, label, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          params={{ id }}
          className="flex items-center gap-2 rounded-md border border-[#cfcfcf] bg-white px-4 py-2 text-[#6a6a6a] transition hover:bg-[#e4e4e4]"
          activeProps={{ className: "flex items-center gap-2 rounded-md border border-[#4a4a4a] bg-[#4a4a4a] px-4 py-2 text-white" }}
        >
          <Icon className="h-4 w-4" /> {label}
        </Link>
      ))}
    </div>
  );
}