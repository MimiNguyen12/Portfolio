import SiteNav from "@/app/components/site-nav";
import PortfolioGrid from "@/app/components/portfolio-grid";
import DataError from "@/app/components/data-error";
import { createClient } from "@/lib/supabase/server";

export default async function JournalPage() {
  const supabase = await createClient();
  const { data: entries, error } = await supabase
    .from("portfolio_entries")
    .select("*")
    .eq("section", "personal")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  return (
    <main className="page-shell">
      <SiteNav />
      <section className="page-intro">
        <p className="eyebrow">Personal life · Notes &amp; inspirations</p>
        <h1>A little more <span>everyday.</span></h1>
        <p className="hero-copy">
          A journal for creative hobbies, daily discoveries, and the things that
          keep me curious beyond architecture.
        </p>
      </section>
      <section className="journal-about">
        <p className="eyebrow">About Mimi</p>
        <h2>Phuong Mai Nguyen, learning to see the everyday differently.</h2>
        <p>
          Architecture is one part of my story. This page is for the creative
          interests, daily rituals, and small discoveries that shape how I see
          the world. I&apos;ll add more about the things I love as this journal
          grows.
        </p>
      </section>
      <section className="work-section">
        {error ? (
          <DataError section="Journal entries" />
        ) : (
          <PortfolioGrid
            emptyMessage="The journal is taking shape. Check back for new notes soon."
            entries={entries ?? []}
          />
        )}
      </section>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Phuong Mai Nguyen</p>
      </footer>
    </main>
  );
}
