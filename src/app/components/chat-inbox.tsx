"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import type { ChatMessage } from "@/lib/supabase/types";

export default function ChatInbox({
  adminUserId,
  initialMessages,
}: {
  adminUserId: string;
  initialMessages: ChatMessage[];
}) {
  const [messages, setMessages] = useState(initialMessages);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [draft, setDraft] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const conversations = Array.from(
    new Set(messages.map((message) => message.conversation_user_id)),
  );
  const activeUserId = conversations.includes(selectedUserId)
    ? selectedUserId
    : conversations[0] ?? "";
  const conversationMessages = messages.filter(
    (message) => message.conversation_user_id === activeUserId,
  );

  useEffect(() => {
    const supabase = createClient();
    let active = true;
    const reloadMessages = async () => {
      const { data, error } = await supabase
        .from("chat_messages")
        .select("*")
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
      .channel("admin-chat-inbox")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "chat_messages" },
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
  }, []);

  async function sendReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeUserId || !draft.trim()) {
      return;
    }

    setIsSending(true);
    setErrorMessage("");
    const { data, error } = await createClient()
      .from("chat_messages")
      .insert({
        conversation_user_id: activeUserId,
        sender_id: adminUserId,
        sender_role: "admin",
        display_name: "Mimi",
        message: draft.trim(),
      })
      .select("*")
      .single();

    setIsSending(false);
    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setMessages((current) => [...current, data]);
    setDraft("");
  }

  async function deleteMessage(message: ChatMessage) {
    if (!window.confirm("Delete this chat message?")) {
      return;
    }

    setErrorMessage("");
    const { error } = await createClient()
      .from("chat_messages")
      .delete()
      .eq("id", message.id);
    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setMessages((current) => current.filter((item) => item.id !== message.id));
  }

  return (
    <section>
      <div className="admin-section-heading">
        <p className="eyebrow">Visitor conversations</p>
        <h2>Chat inbox <span className="count-badge">{conversations.length}</span></h2>
      </div>
      {errorMessage && (
        <p className="form-error" role="alert">
          {errorMessage}
        </p>
      )}
      {conversations.length === 0 ? (
        <p className="empty-state">New private conversations will appear here.</p>
      ) : (
        <div className="inbox-layout">
          <div aria-label="Conversations" className="conversation-list">
            {conversations.map((userId) => (
              <button
                aria-pressed={activeUserId === userId}
                className={
                  activeUserId === userId
                    ? "conversation-button active"
                    : "conversation-button"
                }
                key={userId}
                onClick={() => setSelectedUserId(userId)}
                type="button"
              >
                {messages.find(
                  (message) =>
                    message.conversation_user_id === userId &&
                    message.sender_role === "visitor",
                )?.display_name ?? "Visitor"}
              </button>
            ))}
          </div>
          <div className="inbox-thread">
            <div aria-live="polite" className="chat-transcript">
              {conversationMessages.map((message) => (
                <article
                  className={`chat-message ${message.sender_role === "admin" ? "chat-message-admin" : ""}`}
                  key={message.id}
                >
                  <p className="chat-message-meta">
                    {message.sender_role === "admin" ? "You" : "Visitor"} ·{" "}
                    {new Date(message.created_at).toLocaleString()}
                  </p>
                  <p>{message.message}</p>
                  <button
                    className="text-button"
                    onClick={() => void deleteMessage(message)}
                    type="button"
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>
            <form className="community-form" onSubmit={sendReply}>
              <label htmlFor="admin-chat-reply">Reply to visitor</label>
              <textarea
                id="admin-chat-reply"
                maxLength={2000}
                onChange={(event) => setDraft(event.target.value)}
                required
                rows={3}
                value={draft}
              />
              <div className="form-footer">
                <span>Only this visitor can see your reply.</span>
                <button
                  className="button button-dark"
                  disabled={isSending || !draft.trim()}
                  type="submit"
                >
                  {isSending ? "Sending..." : "Send reply"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
