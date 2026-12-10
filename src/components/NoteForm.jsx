import { useState } from "react";
import { NotebookPen, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const TITLE_MAX = 100;
export const CONTENT_MAX = 5000;

export default function NoteForm({ note, saving, onSubmit, onCancel }) {
  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");
  const editing = Boolean(note);

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle || !cleanContent) return;
    const saved = await onSubmit({ title: cleanTitle, content: cleanContent });
    if (saved && !editing) {
      setTitle("");
      setContent("");
    }
  }

  return (
    <Card className="animate-rise printed">
      <CardHeader className="grid-cols-[auto_1fr] items-center gap-x-4">
        <span className="bg-primary text-primary-foreground grid size-11 place-items-center rounded-lg border-2 border-ink">
          <NotebookPen className="size-5" aria-hidden="true" />
        </span>
        <div>
          <CardTitle className="text-lg">{editing ? "Edit note" : "Add a new note"}</CardTitle>
          <CardDescription>{editing ? "Change the title or content, then update." : "Only you can see your notes."}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="note-title">Title</Label>
              <span className="text-muted-foreground text-xs tabular-nums">
                {title.length}/{TITLE_MAX}
              </span>
            </div>
            <Input
              id="note-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Note title"
              maxLength={TITLE_MAX}
              required
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="note-content">Content</Label>
              <span className="text-muted-foreground text-xs tabular-nums">
                {content.length}/{CONTENT_MAX}
              </span>
            </div>
            <Textarea
              id="note-content"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Write your note..."
              rows={5}
              maxLength={CONTENT_MAX}
              required
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={saving || !title.trim() || !content.trim()}>
              <Save />
              {saving ? "Saving..." : editing ? "Update note" : "Save note"}
            </Button>
            {editing && (
              <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
