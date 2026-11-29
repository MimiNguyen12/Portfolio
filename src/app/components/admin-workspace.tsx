"use client";

import { useState } from "react";
import ContentManager from "@/app/components/content-manager";
import GuestbookModeration from "@/app/components/guestbook-moderation";
import ChatInbox from "@/app/components/chat-inbox";
import type {
  ChatMessage,
  GuestbookNote,
  PortfolioEntry,
} from "@/lib/supabase/types";

type AdminWorkspaceProps = {
  adminUserId: string;
  entries: PortfolioEntry[];
  notes: GuestbookNote[];
  messages: ChatMessage[];
};

const tabs = [
  { id: "content", label: "Portfolio content" },
  { id: "guestbook", label: "Guestbook" },
  { id: "chat", label: "Chat inbox" },
] as const;

type AdminTab = (typeof tabs)[number]["id"];

export default function AdminWorkspace({
  adminUserId,
  entries,
  notes,
  messages,
}: AdminWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("content");

  return (
    <section className="admin-workspace">
      <div aria-label="Admin tools" className="admin-tabs" role="tablist">
        {tabs.map((tab) => (
          <button
            aria-selected={activeTab === tab.id}
            className={activeTab === tab.id ? "admin-tab active" : "admin-tab"}
            id={`tab-${tab.id}`}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            role="tab"
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        aria-labelledby={`tab-${activeTab}`}
        className="admin-tab-panel"
        role="tabpanel"
      >
        {activeTab === "content" && <ContentManager initialEntries={entries} />}
        {activeTab === "guestbook" && (
          <GuestbookModeration initialNotes={notes} />
        )}
        {activeTab === "chat" && (
          <ChatInbox adminUserId={adminUserId} initialMessages={messages} />
        )}
      </div>
    </section>
  );
}
