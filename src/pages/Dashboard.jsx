import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BadgeCheck,
  CircleAlert,
  FileText,
  NotebookPen,
  Pencil,
  StickyNote,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";
import EmptyState from "@/components/EmptyState";
import ListSkeleton from "@/components/ListSkeleton";
import { NoteTile, formatNoteDate } from "@/components/NoteItem";
import SummaryCard from "@/components/SummaryCard";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function Dashboard() {
  const { user, displayName, saveName } = useAuth();
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [nameError, setNameError] = useState("");
  const { notes, loading, error, reload } = useNotes(user.uid);
  const latest = notes[0];
  const name = displayName || user.email.split("@")[0];
  const today = new Date().toLocaleDateString([], {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  function startEditName() {
    setDraftName(displayName);
    setNameError("");
    setEditingName(true);
  }

  async function handleSaveName(event) {
    event.preventDefault();
    setSavingName(true);
    setNameError("");
    try {
      await saveName(draftName);
      setEditingName(false);
    } catch {
      setNameError("Could not save your name. Please try again.");
    } finally {
      setSavingName(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="animate-rise bg-primary text-primary-foreground printed relative overflow-hidden rounded-xl p-6 sm:p-10">
        <div className="ruled absolute inset-0 opacity-25" aria-hidden="true" />
        <div
          className="animate-bob bg-sun absolute top-5 right-6 hidden size-16 place-items-center rounded-full border-2 border-ink text-2xl sm:grid [--tilt:8deg]"
          aria-hidden="true"
        >
          ✎
        </div>
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-semibold tracking-wider text-primary-foreground/80 uppercase">
              {today}
            </p>
            <h1 className="mt-2 text-4xl leading-tight font-bold tracking-tight wrap-break-word sm:text-5xl">
              {greeting()},{" "}
              <span className="marker text-[oklch(0.25_0.04_175)]">{name}</span>
            </h1>
            <p className="mt-2 max-w-md text-primary-foreground/85">
              Here is a quick look at your workspace.
            </p>
            {editingName ? (
              <form
                onSubmit={handleSaveName}
                className="mt-4 flex flex-wrap items-center gap-2"
              >
                <Input
                  value={draftName}
                  onChange={(event) => setDraftName(event.target.value)}
                  maxLength={60}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="text-foreground h-10 w-56"
                  autoFocus
                />
                <Button type="submit" variant="light" disabled={savingName}>
                  {savingName ? "Saving..." : "Save name"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingName(false)}
                >
                  Cancel
                </Button>
                {nameError && (
                  <p className="w-full text-sm font-semibold">{nameError}</p>
                )}
              </form>
            ) : (
              <button
                type="button"
                onClick={startEditName}
                className="text-primary-foreground/90 mt-3 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
              >
                <Pencil className="size-3.5" aria-hidden="true" />
                {displayName ? "Change name" : "Add your name"}
              </button>
            )}
          </div>
          <Button asChild size="lg" variant="light" className="shrink-0">
            <Link to="/notes">
              <NotebookPen /> Open My Notes
            </Link>
          </Button>
        </div>
      </section>

      {error && (
        <Alert variant="destructive">
          <CircleAlert />
          <AlertDescription>
            <p>{error}</p>
            <Button variant="outline" size="sm" onClick={reload}>
              Try again
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard
          title="Total notes"
          value={loading ? "..." : String(notes.length)}
          description="Saved in your account"
          icon={StickyNote}
          tone="indigo"
        />
        <SummaryCard
          title="Latest note"
          value={loading ? "..." : latest ? latest.title : "None yet"}
          description={
            latest ? formatNoteDate(latest) : "Create your first note"
          }
          icon={FileText}
          tone="violet"
        />
        <SummaryCard
          title="Account"
          value="Verified"
          description="Institutional .ac.bd email"
          icon={BadgeCheck}
          tone="emerald"
        />
      </div>

      <Card className="printed">
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div>
            <CardTitle className="text-2xl font-bold">Recent notes</CardTitle>
            <CardDescription>Your three newest notes.</CardDescription>
          </div>
          {notes.length > 0 && (
            <Button asChild variant="ghost" size="sm">
              <Link to="/notes">View all</Link>
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {loading ? (
            <ListSkeleton count={2} />
          ) : notes.length === 0 ? (
            <EmptyState
              icon={StickyNote}
              title="No notes yet"
              description="You have no notes yet. Write your first one and it will show up here."
            >
              <Button asChild>
                <Link to="/notes">Add your first note</Link>
              </Button>
            </EmptyState>
          ) : (
            <ul className="divide-y">
              {notes.slice(0, 3).map((note) => (
                <li
                  key={note.id}
                  className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <NoteTile note={note} />
                  <div className="min-w-0">
                    <p className="font-semibold wrap-break-word">
                      {note.title}
                    </p>
                    <p className="text-muted-foreground line-clamp-2 text-sm wrap-break-word">
                      {note.content}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
