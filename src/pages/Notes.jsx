import { useState } from "react";
import { CircleAlert, CircleCheck, StickyNote } from "lucide-react";
import { friendlyFirestoreError } from "@/lib/auth-utils";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";
import NoteForm from "@/components/NoteForm";
import NoteItem from "@/components/NoteItem";
import PageHeading from "@/components/PageHeading";
import EmptyState from "@/components/EmptyState";
import ListSkeleton from "@/components/ListSkeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function Notes() {
  const { user } = useAuth();
  const { notes, loading, error, reload, addNote, updateNote, removeNote } = useNotes(user.uid);

  const [editingNote, setEditingNote] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState("");
  const [actionError, setActionError] = useState("");

  async function handleSubmit(values) {
    setSaving(true);
    setMessage("");
    setActionError("");
    try {
      if (editingNote) {
        await updateNote(editingNote.id, values);
        setMessage("Note updated.");
        setEditingNote(null);
      } else {
        await addNote(values);
        setMessage("Note saved.");
      }
      return true;
    } catch (err) {
      setActionError(friendlyFirestoreError(err));
      return false;
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(note) {
    setMessage("");
    setActionError("");
    setEditingNote(note);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function confirmDelete() {
    setDeleting(true);
    setMessage("");
    setActionError("");
    try {
      await removeNote(deleteTarget.id);
      if (editingNote?.id === deleteTarget.id) setEditingNote(null);
      setMessage("Note deleted.");
    } catch (err) {
      setActionError(friendlyFirestoreError(err));
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  }

  return (
    <>
      <PageHeading title="My Notes" description="Add, view, edit and delete your personal notes." />

      <div className="space-y-6">
        <NoteForm
          key={editingNote?.id ?? "new"}
          note={editingNote}
          saving={saving}
          onSubmit={handleSubmit}
          onCancel={() => setEditingNote(null)}
        />

        {message && (
          <Alert variant="success" role="status">
            <CircleCheck />
            <AlertDescription>{message}</AlertDescription>
          </Alert>
        )}
        {actionError && (
          <Alert variant="destructive">
            <CircleAlert />
            <AlertDescription>{actionError}</AlertDescription>
          </Alert>
        )}

        <section aria-labelledby="saved-notes">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="saved-notes" className="text-2xl font-bold">
              Saved notes {!loading && !error && `(${notes.length})`}
            </h2>
            <Button variant="outline" size="sm" onClick={reload} disabled={loading}>
              Refresh
            </Button>
          </div>

          {loading ? (
            <ListSkeleton />
          ) : error ? (
            <Alert variant="destructive">
              <CircleAlert />
              <AlertDescription>
                <p>{error}</p>
                <Button variant="outline" size="sm" onClick={reload}>
                  Try again
                </Button>
              </AlertDescription>
            </Alert>
          ) : notes.length === 0 ? (
            <EmptyState icon={StickyNote} title="No notes yet" description="Add your first note using the form above." />
          ) : (
            <div className="space-y-4">
              {notes.map((note, index) => (
                <NoteItem key={note.id} note={note} index={index} onEdit={handleEdit} onDelete={setDeleteTarget} />
              ))}
            </div>
          )}
        </section>
      </div>

      <Dialog open={Boolean(deleteTarget)} onOpenChange={(open) => !open && !deleting && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this note?</DialogTitle>
            <DialogDescription>
              “{deleteTarget?.title}” will be removed permanently. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)} disabled={deleting}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={deleting}>
              {deleting ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
