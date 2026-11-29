"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { GuestbookNote } from "@/lib/supabase/types";

export default function GuestbookModeration({
  initialNotes,
}: {
  initialNotes: GuestbookNote[];
}) {
  const [notes, setNotes] = useState(initialNotes);
  const [replies, setReplies] = useState<Record<string, string>>({});
  const [errorMessage, setErrorMessage] = useState("");

  async function updateNote(
    noteId: string,
    values: { is_visible?: boolean; admin_reply?: string | null; replied_at?: string | null },
  ) {
    setErrorMessage("");
    const { data, error } = await createClient()
      .from("guestbook_notes")
      .update(values)
      .eq("id", noteId)
      .select("id,display_name,message,is_visible,admin_reply,replied_at,created_at")
      .single();

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setNotes((current) =>
      current.map((note) => (note.id === noteId ? data : note)),
    );
  }

  async function deleteNote(note: GuestbookNote) {
    if (!window.confirm("Delete this guestbook note permanently?")) {
      return;
    }

    setErrorMessage("");
    const { error } = await createClient()
      .from("guestbook_notes")
      .delete()
      .eq("id", note.id);
    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setNotes((current) => current.filter((item) => item.id !== note.id));
  }

  return (
    <section>
      <div className="admin-section-heading">
        <p className="eyebrow">Community care</p>
        <h2>Guestbook moderation <span className="count-badge">{notes.length}</span></h2>
      </div>
      {errorMessage && (
        <p className="form-error" role="alert">
          {errorMessage}
        </p>
      )}
      {notes.length === 0 ? (
        <p className="empty-state">There are no notes yet.</p>
      ) : (
        <div className="moderation-list">
          {notes.map((note) => (
            <article className="moderation-card" key={note.id}>
              <div className="moderation-meta">
                <div>
                  <p className="cms-entry-meta">
                    {note.display_name} ·{" "}
                    {new Date(note.created_at).toLocaleString()}
                  </p>
                  <p className="moderation-note">{note.message}</p>
                </div>
                <span className={note.is_visible ? "status-pill" : "status-pill status-hidden"}>
                  {note.is_visible ? "Visible" : "Hidden"}
                </span>
              </div>
              <label>
                Reply to note
                <textarea
                  maxLength={1000}
                  onChange={(event) =>
                    setReplies((current) => ({
                      ...current,
                      [note.id]: event.target.value,
                    }))
                  }
                  rows={2}
                  value={replies[note.id] ?? note.admin_reply ?? ""}
                />
              </label>
              <div className="button-row">
                <button
                  className="button button-light"
                  onClick={() =>
                    void updateNote(note.id, { is_visible: !note.is_visible })
                  }
                  type="button"
                >
                  {note.is_visible ? "Hide note" : "Show note"}
                </button>
                <button
                  className="button button-dark"
                  onClick={() => {
                    const reply = (replies[note.id] ?? note.admin_reply ?? "").trim();
                    void updateNote(note.id, {
                      admin_reply: reply || null,
                      replied_at: reply ? new Date().toISOString() : null,
                    });
                  }}
                  type="button"
                >
                  Save reply
                </button>
                <button
                  className="button button-danger"
                  onClick={() => void deleteNote(note)}
                  type="button"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
