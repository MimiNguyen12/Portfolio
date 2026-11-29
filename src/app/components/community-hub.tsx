"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import type { ChatMessage, GuestbookNote } from "@/lib/supabase/types";

type CommunityHubProps = {
  userId: string | null;
  displayName: string;
  initialNotes: GuestbookNote[];
  initialMessages: ChatMessage[];
};

export default function CommunityHub({
  userId,
  displayName,
  initialNotes,
  initialMessages,
}: CommunityHubProps) {
  const [notes, setNotes] = useState(initialNotes);
  const [messages, setMessages] = useState(initialMessages);
  const [noteDraft, setNoteDraft] = useState("");
  const [chatDraft, setChatDraft] = useState("");
  const [isSendingNote, setIsSendingNote] = useState(false);
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!userId) {
      return;
    }

    const supabase = createClient();
    let active = true;
    const reloadMessages = async () => {
      const { data, error } = await supabase
        .from("chat_messages")
        .select("*")
        .eq("conversation_user_id", userId)
        .order("created_at");

      if (!active) {
        return;
      }

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      setMessages(data);
    };

    const channel = supabase
      .channel(`visitor-chat-${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "chat_messages",
          filter: `conversation_user_id=eq.${userId}`,
        },
        () => {
          void reloadMessages();
        },
      )
      .subscribe((_status, error) => {
        if (error) {
          setErrorMessage(error.message);
        }
      });

    return () => {
      active = false;
      void supabase.removeChannel(channel);
    };
  }, [userId]);

  async function submitNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!userId || !noteDraft.trim()) {
      return;
    }

    setIsSendingNote(true);
    setErrorMessage("");
    const { data, error } = await createClient()
      .from("guestbook_notes")
      .insert({
        user_id: userId,
        display_name: displayName,
        message: noteDraft.trim(),
      })
      .select("id,display_name,message,is_visible,admin_reply,replied_at,created_at")
      .single();

    setIsSendingNote(false);
    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setNotes((current) =>
      [data, ...current].filter(
        (note, index, list) => list.findIndex((item) => item.id === note.id) === index,
      ),
    );
    setNoteDraft("");
  }

  async function submitChatMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!userId || !chatDraft.trim()) {
      return;
    }

    setIsSendingMessage(true);
    setErrorMessage("");
    const { data, error } = await createClient()
      .from("chat_messages")
      .insert({
        conversation_user_id: userId,
        sender_id: userId,
        sender_role: "visitor",
        display_name: displayName,
        message: chatDraft.trim(),
      })
      .select("*")
      .single();

    setIsSendingMessage(false);
    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setMessages((current) =>
      [...current, data].filter(
        (message, index, list) =>
          list.findIndex((item) => item.id === message.id) === index,
      ),
    );
    setChatDraft("");
  }

  return (
    <div className="community-grid">
      <section className="community-panel">
        <div className="section-heading">
          <p className="eyebrow">Leave a little hello</p>
          <h2>Guestbook</h2>
        </div>
        {userId ? (
          <form className="community-form" onSubmit={submitNote}>
            <label htmlFor="guestbook-note">Your note</label>
            <textarea
              id="guestbook-note"
              maxLength={1000}
              onChange={(event) => setNoteDraft(event.target.value)}
              placeholder="A thought, a hello, or something you enjoyed..."
              required
              rows={4}
              value={noteDraft}
            />
            <div className="form-footer">
              <span>{noteDraft.length}/1000</span>
              <button
                className="button button-dark"
                disabled={isSendingNote || !noteDraft.trim()}
                type="submit"
              >
                {isSendingNote ? "Sending..." : "Leave a note"}
              </button>
            </div>
          </form>
        ) : (
          <p className="community-sign-in">
            <Link href="/login">Sign in with Google</Link> to leave a note.
          </p>
        )}

        <div className="guestbook-list">
          {notes.length === 0 ? (
            <p className="empty-state">The first note could be yours.</p>
          ) : (
            notes.map((note) => (
              <article className="guestbook-note" key={note.id}>
                <p className="guestbook-note-meta">
                  {note.display_name} ·{" "}
                  {new Date(note.created_at).toLocaleDateString("en", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
                <p>{note.message}</p>
                {note.admin_reply && (
                  <div className="guestbook-reply">
                    <span>Mimi replied</span>
                    <p>{note.admin_reply}</p>
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </section>

      <section className="community-panel">
        <div className="section-heading">
          <p className="eyebrow">A private line to Mimi</p>
          <h2>Say hello</h2>
        </div>
        {!userId ? (
          <p className="community-sign-in">
            <Link href="/login">Sign in with Google</Link> to start a private
            conversation.
          </p>
        ) : (
          <>
            <div aria-live="polite" className="chat-transcript">
              {messages.length === 0 ? (
                <p className="empty-state">
                  Start a conversation. Only you and Mimi can see these messages.
                </p>
              ) : (
                messages.map((message) => (
                  <article
                    className={`chat-message ${message.sender_role === "admin" ? "chat-message-admin" : ""}`}
                    key={message.id}
                  >
                    <p className="chat-message-meta">
                      {message.sender_role === "admin" ? "Mimi" : "You"} ·{" "}
                      {new Date(message.created_at).toLocaleTimeString("en", {
                        hour: "numeric",
                        minute: "2-digit",
                        timeZone: "UTC",
                      })}
                    </p>
                    <p>{message.message}</p>
                  </article>
                ))
              )}
            </div>
            <form className="community-form" onSubmit={submitChatMessage}>
              <label htmlFor="chat-message">Your message</label>
              <textarea
                id="chat-message"
                maxLength={2000}
                onChange={(event) => setChatDraft(event.target.value)}
                placeholder="Write a message..."
                required
                rows={3}
                value={chatDraft}
              />
              <div className="form-footer">
                <span>Private conversation</span>
                <button
                  className="button button-dark"
                  disabled={isSendingMessage || !chatDraft.trim()}
                  type="submit"
                >
                  {isSendingMessage ? "Sending..." : "Send message"}
                </button>
              </div>
            </form>
          </>
        )}
      </section>
      {errorMessage && (
        <p className="data-error community-error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
