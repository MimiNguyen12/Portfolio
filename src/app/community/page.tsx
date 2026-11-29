import SiteNav from "@/app/components/site-nav";
import CommunityHub from "@/app/components/community-hub";
import PortfolioGrid from "@/app/components/portfolio-grid";
import DataError from "@/app/components/data-error";
import { createClient } from "@/lib/supabase/server";

export default async function CommunityPage() {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  const [notesResult, socialEntriesResult] = await Promise.all([
    supabase
      .from("guestbook_notes")
      .select("id,display_name,message,is_visible,admin_reply,replied_at,created_at")
      .order("created_at", { ascending: false }),
    supabase
      .from("portfolio_entries")
      .select("*")
      .eq("section", "social")
      .eq("is_published", true)
      .order("created_at", { ascending: false }),
  ]);

  let messages = null;
  let messagesError = null;
  if (user) {
    const result = await supabase
      .from("chat_messages")
      .select("*")
      .eq("conversation_user_id", user.id)
      .order("created_at");
    messages = result.data;
    messagesError = result.error;
  }

  const sessionIsMissing = authError?.name === "AuthSessionMissingError";
  const error =
    (sessionIsMissing ? null : authError) ||
    notesResult.error ||
    messagesError;
  const displayName =
    (typeof user?.user_metadata.full_name === "string" &&
      user.user_metadata.full_name) ||
    (typeof user?.user_metadata.name === "string" && user.user_metadata.name) ||
    user?.email?.split("@")[0] ||
    "Visitor";

  return (
    <main className="page-shell">
      <SiteNav />
      <section className="page-intro">
        <p className="eyebrow">03 / The studio · Community</p>
        <h1>An open table for <span>ideas.</span></h1>
        <p className="hero-copy">
          Follow the latest studio notes, leave a thoughtful hello, or start a
          private conversation about the places and details that inspire you.
        </p>
      </section>
      <section className="social-announcements">
        <div className="section-heading">
          <p className="eyebrow">03 / Studio updates</p>
          <h2>Questions, notes &amp; announcements</h2>
        </div>
        {socialEntriesResult.error ? (
          <DataError section="Studio updates" />
        ) : (
          <PortfolioGrid
            emptyMessage="New studio notes and announcements will show up here."
            entries={socialEntriesResult.data ?? []}
          />
        )}
      </section>
      {error ? (
        <DataError section="Community" />
      ) : (
        <CommunityHub
          displayName={displayName}
          initialMessages={messages ?? []}
          initialNotes={notesResult.data ?? []}
          userId={user?.id ?? null}
        />
      )}
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Phuong Mai Nguyen</p>
      </footer>
    </main>
  );
}
