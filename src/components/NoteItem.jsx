import { Clock, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { hueFrom } from "@/lib/utils";

export function formatNoteDate(note) {
  const date = note.createdAt?.toDate?.();
  return date
    ? date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" })
    : "Just now";
}

export function NoteTile({ note, className = "" }) {
  const hue = hueFrom(note.id || note.title);
  return (
    <span
      className={`font-display grid size-11 shrink-0 place-items-center rounded-lg border-2 border-ink text-xl font-bold text-[oklch(0.25_0.04_175)] uppercase ${className}`}
      style={{ background: `oklch(0.86 0.11 ${hue})` }}
      aria-hidden="true"
    >
      {note.title?.[0] ?? "?"}
    </span>
  );
}

export default function NoteItem({ note, index = 0, onEdit, onDelete }) {
  return (
    <Card
      className={`animate-rise lift bg-(--paper) dark:bg-card gap-4 py-5 ${index % 2 ? "rotate-[0.4deg]" : "-rotate-[0.4deg]"} hover:rotate-0`}
      style={{
        animationDelay: `${Math.min(index, 8) * 70}ms`,
        "--paper": `oklch(0.975 0.035 ${hueFrom(note.id || note.title)})`,
      }}
    >
      <CardHeader className="grid-cols-[auto_1fr] items-center gap-x-4">
        <NoteTile note={note} />
        <div className="min-w-0">
          <CardTitle className="text-lg leading-snug wrap-break-word">
            {note.title}
          </CardTitle>
          <CardDescription className="mt-1 flex items-center gap-1.5 text-xs">
            <Clock className="size-3" aria-hidden="true" />
            {formatNoteDate(note)}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-7 wrap-break-word whitespace-pre-wrap">
          {note.content}
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => onEdit(note)}>
            <Pencil /> Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive hover:border-destructive/40"
            onClick={() => onDelete(note)}
          >
            <Trash2 /> Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
