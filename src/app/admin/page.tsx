import Link from "next/link";
import { redirect } from "next/navigation";
import SiteNav from "@/app/components/site-nav";
import AdminWorkspace from "@/app/components/admin-workspace";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError && userError.name !== "AuthSessionMissingError") {
    return (
      <main className="page-shell">
        <SiteNav />
        <p className="data-error" role="alert">
          Your account could not be verified. Please sign in again.
        </p>
      </main>
    );
  }

  if (!user) {
    redirect("/login");
  }

  const { data: membership, error: membershipError } = await supabase
    .from("site_admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (membershipError) {
    return (
      <main className="page-shell">
        <SiteNav />
        <p className="data-error" role="alert">
          Admin access could not be verified. Check that the Supabase database
          setup is complete.
        </p>
      </main>
    );
  }

  if (!membership) {
    return (
      <main className="page-shell">
        <SiteNav />
        <section className="page-intro">
          <p className="eyebrow">Private area</p>
          <h1>Access <span>restricted.</span></h1>
          <p className="hero-copy">
            This Google account is not on the site admin list.
          </p>
          <Link className="text-link" href="/">
            Back to the portfolio
          </Link>
        </section>
      </main>
    );
  }

  const [entriesResult, notesResult, messagesResult] = await Promise.all([
    supabase.from("portfolio_entries").select("*").order("created_at", {
      ascending: false,
    }),
    supabase
      .from("guestbook_notes")
      .select("id,display_name,message,is_visible,admin_reply,replied_at,created_at")
      .order("created_at", { ascending: false }),
    supabase.from("chat_messages").select("*").order("created_at"),
  ]);
  const dataError =
    entriesResult.error || notesResult.error || messagesResult.error;

  return (
    <main className="page-shell">
      <SiteNav />
      <section className="page-intro admin-page-intro">
        <p className="eyebrow">Private · Mimi&apos;s studio</p>
        <h1>Admin <span>dashboard.</span></h1>
        <p className="hero-copy">
          Manage portfolio stories, welcome visitors, and keep up with private
          conversations.
        </p>
      </section>
      {dataError ? (
        <p className="data-error" role="alert">
          Dashboard data could not be loaded. Please check the Supabase schema
          and try again.
        </p>
      ) : (
        <AdminWorkspace
          adminUserId={user.id}
          entries={entriesResult.data ?? []}
          messages={messagesResult.data ?? []}
          notes={notesResult.data ?? []}
        />
      )}
    </main>
  );
}
